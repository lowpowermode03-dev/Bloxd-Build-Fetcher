export const id = 229;
export const ids = [229];
export const modules = {
  13578: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => um,
      f: () => Vm,
      g: () => Dm,
      k: () => bm,
      o: () => Fm,
      s: () => em
    });
    Qm(54);
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(729),
      nm = Qm(3771),
      gm = Qm(1469),
      Ym = Qm(5862),
      cm = Qm(13581),
      Km = Qm(1375);

    function ym(mm) {
      return (0, cm.y)(mm, Om.j, cm.h, cm.k, cm.n)
    }

    function em(mm) {
      const xm = [];
      for (let am = 0; am < Om.j; am++) {
        var Qm;
        xm.push(null !== (Qm = mm[am]) && void 0 !== Qm ? Qm : null)
      }
      return xm
    }

    function Fm(mm) {
      return mm.findIndex((mm => null !== mm))
    }

    function bm(mm) {
      let {
        closed: xm,
        closedDrawing: Qm,
        closedHighlight: am,
        pad: Om = !1
      } = mm;
      return Xm()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: Om,
        EmoteWheelOverlayClosed: xm,
        EmoteWheelOverlayClosedDrawing: xm && Qm,
        EmoteWheelOverlayClosedHighlight: xm && am
      })
    }

    function Vm(mm) {
      return mm.flatMap((mm => {
        const xm = null !== mm ? (0, Ym.e)("emote", mm) : null;
        return null !== xm ? [xm] : []
      }))
    }

    function Dm(mm, xm, Qm) {
      const am = null !== xm ? mm[xm] : null;
      return null !== am ? (0, nm.h)(am).displayName : Qm("emotes:pickEmote")
    }

    function um(mm) {
      let {
        slots: xm,
        highlightedSlotIdx: Qm,
        centreLabel: am,
        onSelect: em
      } = mm;
      const {
        t: Fm
      } = (0, gm.A)();
      return (0, Km.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * cm.x + "rem",
          height: 2 * cm.x + "rem"
        },
        children: [(0, Km.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${cm.p} ${cm.p}`,
          children: [xm.map(((mm, xm) => (0, Km.jsx)("path", {
            d: ym(xm),
            "data-click-sound": em && null !== mm ? "on" : void 0,
            className: Xm()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: xm === Qm,
              EmoteWheelWedgeDisabled: null === mm
            }),
            onClick: xm => {
              xm.stopPropagation(), null !== mm && (null === em || void 0 === em || em(mm))
            },
            "aria-label": null !== mm ? (0, nm.h)(mm).displayName : Fm("emotes:emptySlot")
          }, xm))), (0, Km.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: cm.h,
            cy: cm.h,
            r: cm.n
          }), (0, Km.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: cm.h,
            cy: cm.h,
            r: cm.k
          }), null !== Qm && (0, Km.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: ym(Qm)
          })]
        }), xm.map(((mm, xm) => {
          const am = (0, cm.A)(xm, Om.j),
            nm = cm.e * Math.cos(am),
            gm = cm.e * Math.sin(am);
          return (0, Km.jsx)("div", {
            className: Xm()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: xm === Qm,
              EmoteWheelSlotIconDisabled: null === mm
            }),
            style: {
              left: `calc(50% + ${nm}rem)`,
              top: `calc(50% + ${gm}rem)`,
              backgroundImage: null !== mm ? `url(${(0,Ym.e)("emote",mm)})` : void 0
            },
            "aria-hidden": !0
          }, xm)
        })), (0, Km.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: am
        })]
      })
    }
  },
  13570: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => sm,
      d: () => Tm,
      f: () => rm
    });
    var am = Qm(54),
      Xm = Qm(7656),
      Om = Qm(1394),
      nm = Qm(1920),
      gm = Qm(23),
      Ym = Qm(7078),
      cm = Qm(3771),
      Km = Qm(729),
      ym = Qm(2695),
      em = Qm(2762),
      Fm = Qm(1469),
      bm = Qm(16),
      Vm = Qm(2162),
      Dm = Qm(13578),
      um = Qm(13583),
      Pm = Qm(13581),
      tm = Qm(13587),
      Jm = Qm(13477),
      Am = Qm(13593),
      Zm = Qm(5440),
      km = Qm(13598),
      om = (Qm(13631), Qm(1375));
    let Sm = null;

    function Tm() {
      return null !== Sm
    }

    function rm() {
      return "pad" === Sm
    }

    function dm() {
      return "inGame" === bm.e.get("gameState") && !(0, Vm.s)()
    }
    const sm = (0, am.memo)((function() {
      const {
        t: mm
      } = (0, Fm.A)(), {
        userContext: xm
      } = (0, Om.d)(), [Qm, bm] = (0, am.useState)(null), [rm, sm] = (0, am.useState)(null), Gm = (0, am.useRef)(null), fm = (0, am.useCallback)((mm => {
        Gm.current = mm, sm(mm)
      }), []), hm = (0, am.useRef)(0), Um = (0, am.useRef)(null), Nm = (0, am.useRef)({
        x: 0,
        y: 0
      }), wm = (0, am.useRef)(null), [Im, Em] = (0, am.useState)(0), Bm = (0, am.useMemo)((() => {
        const mm = (0, Zm.v)(xm);
        return (0, Dm.s)(mm)
      }), [xm, Im, xm.getOwnedCosmeticPacks(), xm.dailyDrop]), {
        keptInPlace: pm,
        closedDrawing: lm,
        closedHighlightSlotIdx: Mm,
        faceKey: im,
        noteOpen: Wm,
        noteClose: jm
      } = (0, km.j)(Bm, Tm);
      (0, em.c)("cosmeticsUpdated", (mm => {
        mm.some((mm => mm.local && "emote" === mm.CQ)) && Em((mm => mm + 1))
      }));
      const qm = (0, am.useRef)(!1),
        zm = (0, am.useCallback)((function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === mm && (0, tm.h)(), qm.current = xm, Wm(mm), Nm.current = {
            x: 0,
            y: 0
          }, fm(null), bm(mm)
        }), [fm, Wm]),
        Lm = (0, am.useCallback)((() => {
          jm(), bm(null), fm(null), Nm.current = {
            x: 0,
            y: 0
          }
        }), [fm, jm]),
        Cm = (0, am.useCallback)((mm => {
          if (Date.now() < hm.current) return;
          const xm = (0, cm.h)(mm),
            Qm = !!xm.holdUntilMove,
            am = Qm ? 600 : Math.ceil(1e3 * xm.animation.animation_length / cm.b) + 200;
          hm.current = Date.now() + am, Um.current = mm, ym.gameBridge.send("playEmote", mm), ym.gameBridge.send("applyTemporaryThirdPerson", Qm ? {} : {
            durationMs: am
          })
        }), []);
      (0, nm.d)("requestToggleEmoteWheel", (() => {
        null === Qm ? dm() && zm("click") : Lm()
      })), (0, nm.d)("requestEmoteWheelHoldOpen", (() => {
        null === Qm && dm() && zm((0, um.e)() ? "hold" : "click")
      })), (0, nm.d)("requestEmoteWheelPadOpen", (mm => {
        null !== Qm || !dm() || (0, Jm.c)() || (0, Am.t)() || zm("pad", mm)
      })), (0, nm.d)("requestEmoteRepeatLast", (() => {
        if (null !== Qm || !dm() || (0, Jm.c)() || (0, Am.t)()) return;
        const mm = Um.current;
        null !== mm && Bm.includes(mm) ? Cm(mm) : zm("pad", !0)
      }));
      const Rm = () => {
        const mm = Gm.current,
          xm = null !== mm ? Bm[mm] : null;
        null !== xm && "pad" === Qm && Date.now() < hm.current || (Lm(), null !== xm && Cm(xm))
      };
      (0, nm.d)("emoteWheelPadAim", (mm => {
        if ("pad" !== Qm) return;
        const xm = (0, Pm.G)(mm, Km.j, Gm.current);
        fm(null !== xm && null !== Bm[xm] ? xm : null)
      })), (0, nm.d)("requestEmoteWheelPadCommit", (mm => {
        "pad" !== Qm || mm && qm.current || Rm()
      })), (0, nm.d)("appManagerUpdated|activeInputDevice", (mm => {
        null !== Qm && "pad" === Qm !== ("gamepad" === mm) && Lm()
      })), (0, am.useLayoutEffect)((() => (Sm = Qm, (0, Ym.w)("emoteWheel", "pad" === Qm), gm.k.LK(Ym.m), () => {
        Sm = null, (0, Ym.w)("emoteWheel", !1), gm.k.LK(Ym.m)
      })), [Qm]), (0, nm.d)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Qm && Rm()
      })), (0, nm.d)("requestEmoteWheelClose", (() => {
        null !== Qm && Lm()
      })), (0, nm.d)("appManagerUpdated|gameState", (mm => {
        "inGame" !== mm && Lm()
      })), (0, nm.d)("appManagerUpdated|menuStack", (() => {
        (0, Vm.s)() && Lm()
      })), (0, nm.d)("pointerLockUpdate", (mm => {
        mm || "hold" !== Qm || Lm()
      })), (0, am.useEffect)((() => {
        if (null === Qm) return;
        const mm = mm => {
          "Escape" === mm.key && (mm.stopImmediatePropagation(), mm.preventDefault(), Lm())
        };
        return document.addEventListener("keydown", mm, !0), () => {
          document.removeEventListener("keydown", mm, !0)
        }
      }), [Qm, Lm]), (0, Xm.e)(!0, "click" === Qm, "EmoteWheelOverlay"), (0, am.useEffect)((() => {
        if ("hold" === Qm) return ym.gameBridge.send("holdEmoteWheel", !0), () => {
          ym.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [Qm]), (0, am.useEffect)((() => {
        if ("hold" !== Qm) return;
        const mm = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          xm = Pm.x * mm,
          am = Pm.t * mm,
          Xm = mm => {
            let Qm = Nm.current.x + mm.movementX,
              Xm = Nm.current.y + mm.movementY;
            const Om = Math.hypot(Qm, Xm);
            if (Om > xm) {
              const mm = xm / Om;
              Qm *= mm, Xm *= mm
            }
            Nm.current = {
              x: Qm,
              y: Xm
            }, fm(function(mm, xm, Qm, am) {
              if (Math.hypot(mm, xm) < Qm) return null;
              const Xm = (0, Pm.z)(mm, xm, Km.j);
              return null === am[Xm] ? null : Xm
            }(Qm, Xm, am, Bm))
          };
        return document.addEventListener("mousemove", Xm), () => {
          document.removeEventListener("mousemove", Xm)
        }
      }), [Qm, Bm, fm]);
      const Hm = null === Qm,
        mx = !Hm || pm;
      if ((0, am.useLayoutEffect)((() => {
          var mm;
          null === (mm = wm.current) || void 0 === mm || mm.toggleAttribute("inert", Hm)
        }), [Hm, mx]), !mx) return null;
      const xx = Hm ? Mm : "hold" === Qm || "pad" === Qm ? rm : null,
        Qx = (0, Dm.g)(Bm, Hm ? Mm : rm, mm);
      return (0, om.jsx)("div", {
        ref: wm,
        className: (0, Dm.k)({
          closed: Hm,
          closedDrawing: lm,
          closedHighlight: null !== Mm,
          pad: "pad" === Qm
        }),
        "aria-hidden": !!Hm || void 0,
        onMouseDown: Hm ? void 0 : mm => {
          mm.target === mm.currentTarget && Lm()
        },
        children: (0, om.jsx)(Dm.c, {
          slots: Bm,
          highlightedSlotIdx: xx,
          centreLabel: Qx,
          onSelect: Hm ? void 0 : mm => {
            Lm(), Cm(mm)
          }
        }, im)
      })
    }))
  },
  13519: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      f: () => Om
    });
    var am = Qm(2670);
    const Xm = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Om = mm => "string" === typeof mm.icon && "" !== mm.icon && "string" === typeof mm.keycode && Xm.test(mm.keycode),
      nm = mm => "Space" === mm ? "_" : am.l[mm]
  },
  13583: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    var am = Qm(16);

    function Xm() {
      return !am.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13607: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => ym,
      e: () => Vm,
      g: () => bm,
      k: () => tm,
      n: () => Dm,
      o: () => Pm,
      p: () => um
    });
    var am = Qm(54),
      Xm = Qm(5072),
      Om = Qm(23),
      nm = Qm(16),
      gm = Qm(13611),
      Ym = Qm(13601),
      cm = Qm(922),
      Km = Qm(5820);
    const ym = 2e3,
      em = 2,
      Fm = 8;

    function bm(mm, xm) {
      let {
        lowPriority: Qm = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const am = mm.map((mm => {
        const xm = new Image;
        return Qm && (xm.fetchPriority = "low"), xm.src = mm, xm.decode().catch((() => {}))
      }));
      return new Promise((mm => {
        const Qm = setTimeout((() => {
          mm("timed out")
        }), xm);
        Promise.all(am).then((() => {
          clearTimeout(Qm), mm("decoded")
        }))
      }))
    }

    function Vm(mm) {
      let xm = 0,
        Qm = 0;
      const am = () => {
        xm++, xm > em ? mm() : Qm = requestAnimationFrame(am)
      };
      return Qm = requestAnimationFrame(am), () => {
        cancelAnimationFrame(Qm)
      }
    }

    function Dm(mm) {
      let xm = () => {};
      const Qm = () => {
        xm = (0, cm.d)((xm => {
          xm.timeRemaining() < Fm ? Qm() : mm()
        }))
      };
      return Qm(), () => {
        xm()
      }
    }

    function um(mm, xm) {
      let Qm = () => {},
        am = null;
      const Xm = () => {
        Qm = mm((() => {
          const mm = (0, Km.e)();
          null !== mm ? (am = mm, xm(mm)) : Qm = (0, Km.u)(Xm)
        }))
      };
      return Xm(), () => {
        var mm;
        Qm(), null === (mm = am) || void 0 === mm || mm()
      }
    }

    function Pm(mm, xm) {
      return um((xm => function(mm, xm) {
        let Qm, am = !1,
          Xm = () => {};
        const Om = () => {
          if (am) return;
          const nm = mm.pollMsUntilIdle();
          nm > 0 ? Qm = setTimeout(Om, nm) : Xm = (0, cm.d)((Qm => {
            am || (Qm.timeRemaining() < Fm || mm.pollMsUntilIdle() > 0 ? Om() : xm())
          }))
        };
        return Om(), () => {
          am = !0, clearTimeout(Qm), Xm()
        }
      }(mm, xm)), xm)
    }

    function tm(mm, xm) {
      let {
        drawsOnShow: Qm = !1,
        keepsWatching: cm = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Km = Qm || cm,
        ym = (0, Xm.h)(),
        [em, Fm] = (0, am.useState)((() => ym.shown || !Km && nm.e.get("isAppSkipped"))),
        [bm, Dm] = (0, am.useState)(!1);
      return (0, am.useEffect)((() => {
        if (em) return;
        let Qm, am = !1,
          Xm = () => {},
          bm = performance.now(),
          um = () => {},
          tm = !Km,
          Jm = null,
          Am = null,
          Zm = !1,
          km = null,
          om = () => {};
        const Sm = () => {
            var mm;
            om(), null === (mm = km) || void 0 === mm || mm.stop(), km = null
          },
          Tm = xm => {
            am || (am = !0, Sm(), Fm(!0), (0, gm.F)(mm, xm, performance.now() - bm))
          },
          rm = Km ? () => {} : ym.whenShown((() => {
            Tm("cut short as the in-game UI showed")
          })),
          dm = Om.k.subscribe("appManagerUpdated|isAppSkipped", (xm => {
            if (xm && tm && cm && null !== Am) Qm = Am, tm = !1, Zm = !0, Xm(), Xm = () => {}, Sm(), om = () => {}, Dm(!0), Jm = Qm, (0, gm.F)(mm, "paused by a full-screen prompt", performance.now() - bm);
            else if (xm && tm) Tm("cut short by a full-screen prompt");
            else if (!xm && null !== Jm) {
              const mm = Jm;
              Jm = null, mm()
            }
            var Qm
          }));
        return tm && nm.e.get("isAppSkipped") && Tm("cut short by a full-screen prompt"), am || xm({
          over: () => am,
          paused: () => Zm,
          afterFrames: mm => {
            Zm || (Xm = Vm((() => {
              am || Zm || mm()
            })))
          },
          whenShown: mm => {
            const xm = () => {
              am || (tm = !0, Zm ? (Zm = !1, mm(), Dm(!1)) : (bm = performance.now(), mm()))
            };
            cm && (Am = xm), um = ym.whenShown((() => {
              nm.e.get("isAppSkipped") ? Jm = xm : xm()
            }))
          },
          whenIdle: mm => {
            Zm || (om = Pm(km ??= (0, Ym.e)(), (xm => {
              am || Zm ? xm() : mm(xm)
            })))
          },
          after: (mm, xm) => {
            Qm = setTimeout((() => {
              am || xm()
            }), mm)
          },
          finish: Tm
        }), () => {
          am = !0, clearTimeout(Qm), Xm(), Sm(), rm(), um(), Om.k.unsubscribe(dm)
        }
      }), []), !em && !bm
    }
  },
  13581: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => Km,
      E: () => em,
      G: () => Fm,
      e: () => Om,
      h: () => gm,
      k: () => cm,
      n: () => Ym,
      p: () => nm,
      t: () => Xm,
      x: () => am,
      y: () => bm,
      z: () => ym
    });
    const am = 14,
      Xm = 6,
      Om = (am + Xm) / 2,
      nm = 200,
      gm = nm / 2,
      Ym = nm / 2 - 1,
      cm = Xm / am * (nm / 2),
      Km = (mm, xm) => -Math.PI / 2 + 2 * mm * Math.PI / xm,
      ym = (mm, xm, Qm) => {
        const am = 2 * Math.PI / Qm;
        return (Math.round((Math.atan2(xm, mm) + Math.PI / 2) / am) % Qm + Qm) % Qm
      },
      em = .5,
      Fm = (mm, xm, Qm) => Math.hypot(mm.x, mm.y) < em ? Qm : ym(mm.x, mm.y, xm),
      bm = (mm, xm, Qm, am, Xm) => {
        const Om = Math.PI / xm,
          nm = Km(mm, xm),
          gm = nm - Om,
          Ym = nm + Om,
          cm = (mm, xm) => `${Qm+mm*Math.cos(xm)} ${Qm+mm*Math.sin(xm)}`;
        return [`M ${cm(am,gm)}`, `L ${cm(Xm,gm)}`, `A ${Xm} ${Xm} 0 0 1 ${cm(Xm,Ym)}`, `L ${cm(am,Ym)}`, `A ${am} ${am} 0 0 0 ${cm(am,gm)}`, "Z"].join(" ")
      }
  },
  13598: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => ym,
      f: () => Fm,
      j: () => bm
    });
    var am = Qm(54),
      Xm = Qm(16),
      Om = Qm(13601),
      nm = Qm(13607),
      gm = Qm(5820),
      Ym = Qm(13578),
      cm = Qm(13611),
      Km = Qm(2338);
    const ym = 150,
      em = 1e3;

    function Fm() {
      const mm = (0, Km.k)("wheelClosedDraw");
      return "zero" === mm || "off" === mm ? mm : "nearZero"
    }

    function bm(mm, xm) {
      const [Qm, Km] = (0, am.useState)(!1), [bm, Vm] = (0, am.useState)(!1), [Dm, um] = (0, am.useState)(null), [Pm, tm] = (0, am.useState)(0), Jm = (0, am.useRef)(null), Am = (0, am.useRef)(mm);
      Am.current = mm;
      const Zm = (0, am.useRef)(xm);
      Zm.current = xm;
      const km = (0, am.useRef)(!1),
        om = (0, am.useCallback)((() => {
          km.current && (km.current = !1, (0, cm.o)(Am.current))
        }), []);
      (0, am.useEffect)((() => om), [om]);
      const Sm = (0, am.useCallback)((mm => {
        const xm = Jm.current;
        km.current = !0, (0, cm.z)(mm, Am.current, null !== xm), null !== xm && (xm(), tm((mm => mm + 1))), Km(!0)
      }), []);
      return (0, am.useEffect)((() => {
        const mm = Fm();
        if ("off" === mm) return void(0, cm.k)();
        const xm = "nearZero" === mm,
          Qm = xm ? "closed draw" : "closed raster at opacity 0",
          am = (0, Om.e)(),
          bm = performance.now();
        let Dm, Pm = !1,
          tm = () => {},
          km = () => {};
        const om = () => {
            tm(), km(), clearTimeout(Dm)
          },
          Sm = mm => {
            Pm = !0, am.stop(), (0, cm.r)(mm, performance.now() - bm, xm ? .004 : 0)
          },
          Tm = mm => {
            tm = (0, nm.o)(am, (xm => {
              if (Zm.current() || Xm.e.get("isAppSkipped")) return xm(), void(Dm = setTimeout((() => {
                Tm(mm)
              }), em));
              mm(xm)
            }))
          },
          rm = () => {
            Tm((mm => {
              if ((0, gm.p)("emote wheel highlight")) return mm(), void Sm("its highlight drawn in the join's waits");
              const am = (0, Ym.o)(Am.current);
              if (am < 0) return mm(), void Sm("with no emote to highlight");
              const Xm = () => {
                Jm.current = null, um(null), Vm(!1)
              };
              Jm.current = () => {
                om(), Xm(), rm()
              }, Vm(xm), um(am);
              const Om = (0, gm.r)("emote wheel highlight");
              km = (0, nm.e)((() => {
                Dm = setTimeout((() => {
                  Xm(), (0, cm.v)(Qm, Am.current), xm && Om(), mm(), Sm("with its highlight")
                }), ym)
              }))
            }))
          };
        return Tm((mm => {
          Km(!0), Vm(xm);
          const am = (0, gm.r)("emote wheel closed");
          km = (0, nm.e)((() => {
            Vm(!1), (0, cm.v)(Qm, Am.current), xm && am(), mm(), (0, gm.p)("emote wheel highlight") ? Sm("its highlight drawn in the join's waits") : (0, nm.g)((0, Ym.f)(Am.current), nm.d).then((() => {
              Pm || rm()
            }))
          }))
        })), () => {
          Pm = !0, om(), am.stop(), Jm.current = null
        }
      }), []), {
        keptInPlace: Qm,
        closedDrawing: bm,
        closedHighlightSlotIdx: Dm,
        faceKey: Pm,
        noteOpen: Sm,
        noteClose: om
      }
    }
  },
  13651: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(54),
      Xm = Qm(13546),
      Om = Qm(5067);

    function nm() {
      const mm = (0, Om.j)("shopInfo"),
        [, xm] = (0, am.useState)((() => (0, Xm.c)(mm)));
      return (0, Om.h)("shopInfo", (mm => {
        xm((0, Xm.c)(mm))
      })), !(0, Xm.c)(mm)
    }
  },
  13514: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => nm,
      k: () => gm,
      m: () => Xm
    });
    var am = Qm(13519);
    const Xm = mm => {
        const xm = [];
        mm.holdingGun && xm.push({
          kind: "reload"
        }), mm.touchscreenActionButton && xm.push({
          kind: "touchButton",
          label: mm.touchscreenActionButton
        });
        for (const Om of null !== (Qm = null === (Xm = mm.customButtons) || void 0 === Xm ? void 0 : Xm.filter(am.f)) && void 0 !== Qm ? Qm : []) {
          var Qm, Xm;
          xm.push({
            kind: "customButton",
            id: Om.id,
            icon: Om.icon,
            description: Om.description
          })
        }
        return xm
      },
      Om = mm => mm.length >= 2,
      nm = mm => "specialAction" !== mm.kind,
      gm = (mm, xm) => {
        if (null === mm || null === xm) return mm === xm;
        if (mm.kind !== xm.kind) return !1;
        switch (mm.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return mm.action === xm.action;
          case "customButton":
            return mm.id === xm.id && mm.icon === xm.icon;
          case "touchButton":
            return mm.label === xm.label
        }
      }
  },
  13507: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      f: () => Fm,
      h: () => ym,
      i: () => bm
    });
    var am = Qm(54),
      Xm = Qm(23),
      Om = Qm(1920),
      nm = Qm(13514),
      gm = Qm(13523);
    let Ym = null;
    const cm = () => Ym,
      Km = mm => {
        (0, nm.k)(Ym, mm) || (Ym = mm, Xm.k.LK(gm.g, Ym))
      },
      ym = () => {
        const [mm, xm] = (0, am.useState)(cm);
        return (0, Om.d)(gm.g, xm), mm
      };
    let em = !1;
    const Fm = mm => {
        mm !== em && (em = mm, Xm.k.LK(gm.h, mm))
      },
      bm = () => {
        const [mm, xm] = (0, am.useState)(em);
        return (0, Om.d)(gm.h, xm), mm
      }
  },
  13523: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      g: () => am,
      h: () => Xm,
      k: () => gm,
      m: () => Ym,
      p: () => cm,
      s: () => nm
    });
    const am = "controllerActionHintChanged",
      Xm = "controllerActionWheelHintChanged",
      Om = "controllerOpenChat",
      nm = "controllerSneakToggledChanged",
      gm = "controllerAttackLatchedChanged",
      Ym = "controllerDropStackHoldChanged",
      cm = "controllerPickBlockHintChanged"
  },
  13448: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      g: () => Om,
      k: () => Ym,
      o: () => gm
    });
    var am = Qm(1920),
      Xm = Qm(1872);
    const Om = "controllerInventoryCursorChanged",
      nm = {
        showing: !1,
        kind: null,
        holding: !1,
        slotHasItem: !1,
        pressHints: null,
        hasCategories: !1,
        hasList: !1,
        openButtonCloses: !1,
        steppingSlots: !1,
        quickMoveToHotbar: !1,
        dropStackHold: null,
        hotbarPicking: !1
      },
      gm = () => {
        var mm, xm;
        return (0, am.h)(Om, null !== (mm = null === (xm = (0, Xm.d)()) || void 0 === xm ? void 0 : xm.getInventoryCursorState()) && void 0 !== mm ? mm : nm)
      },
      Ym = () => {
        var mm, xm;
        return null !== (mm = null === (xm = (0, Xm.d)()) || void 0 === xm ? void 0 : xm.isPadSteppingSlots()) && void 0 !== mm && mm
      }
  },
  13442: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      e: () => gm,
      f: () => Ym,
      g: () => nm,
      h: () => Om,
      i: () => Km,
      j: () => ym
    });
    let am = null;
    const Xm = new Set,
      Om = mm => (am = mm, () => {
        if (am === mm) {
          am = null;
          for (const mm of Xm) mm()
        }
      }),
      nm = mm => (Xm.add(mm), () => {
        Xm.delete(mm)
      }),
      gm = () => am,
      Ym = () => null !== am;
    let cm = null;
    const Km = mm => {
        cm = mm
      },
      ym = () => {
        const mm = cm;
        return cm = null, mm
      },
      em = (mm, xm) => {
        var Qm, am;
        return null !== (Qm = null !== (am = mm.find((mm => mm.element === xm))) && void 0 !== am ? am : mm.find((mm => mm.element.contains(xm)))) && void 0 !== Qm ? Qm : null
      }
  },
  13452: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      g: () => nm
    });
    var am = Qm(54);
    const Xm = new WeakMap,
      Om = mm => {
        var xm, Qm;
        return null !== (xm = null === (Qm = Xm.get(mm)) || void 0 === Qm ? void 0 : Qm.current) && void 0 !== xm ? xm : null
      },
      nm = (mm, xm) => {
        const Qm = (0, am.useRef)(xm);
        Qm.current = xm;
        const Om = (0, am.useRef)(null);
        (0, am.useEffect)((() => {
          const xm = mm.current,
            am = Om.current;
          xm !== am && (am && Xm.get(am) === Qm && Xm.delete(am), Om.current = xm, xm && Xm.set(xm, Qm))
        })), (0, am.useEffect)((() => () => {
          const mm = Om.current;
          mm && Xm.get(mm) === Qm && Xm.delete(mm), Om.current = null
        }), [])
      }
  },
  13638: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      e: () => Ym,
      i: () => gm
    });
    Qm(23);
    var am = Qm(2686),
      Xm = Qm(1872),
      Om = Qm(1851);
    const nm = mm => {
        var xm, Qm;
        return (0, Om.k)() && null !== (xm = null === (Qm = (0, Xm.d)()) || void 0 === Qm ? void 0 : Qm.getGlyphForNoaAction(mm)) && void 0 !== xm ? xm : null
      },
      gm = "controllerGlyph:",
      Ym = mm => mm.startsWith(gm);
    Om.d, am.f, am.d
  },
  12922: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      g: () => Ym,
      j: () => Om
    });
    const am = (mm, xm) => {
        var Qm, am;
        return null !== (Qm = mm && (null === (am = Object.getOwnPropertyDescriptor(mm, xm)) || void 0 === am ? void 0 : am.get)) && void 0 !== Qm ? Qm : null
      },
      Xm = mm => {
        const xm = mm.vendorName;
        return "string" === typeof xm ? xm : void 0
      },
      Om = mm => {
        const xm = mm;
        return {
          index: xm.index,
          id: xm.id,
          connected: xm.connected,
          mapping: xm.mapping,
          buttons: Array.from(xm.buttons, (mm => ({
            pressed: mm.pressed,
            value: mm.value
          }))),
          axes: Array.from(xm.axes),
          vendorName: Xm(mm)
        }
      },
      nm = ((mm, xm) => {
        const Qm = am(mm, "index"),
          Om = am(mm, "id"),
          nm = am(mm, "connected"),
          gm = am(mm, "mapping"),
          Ym = am(mm, "buttons"),
          cm = am(mm, "axes"),
          Km = am(xm, "pressed"),
          ym = am(xm, "value");
        return Qm && Om && nm && gm && Ym && cm && Km && ym ? mm => {
          const xm = Ym.call(mm),
            am = cm.call(mm),
            em = {
              index: Number(Qm.call(mm)),
              id: String(Om.call(mm)),
              connected: !0 === nm.call(mm),
              mapping: String(gm.call(mm)),
              buttons: [],
              axes: [],
              vendorName: Xm(mm)
            };
          for (let Qm = 0; Qm < xm.length; Qm++) em.buttons.push({
            pressed: !0 === Km.call(xm[Qm]),
            value: Number(ym.call(xm[Qm]))
          });
          for (let Qm = 0; Qm < am.length; Qm++) em.axes.push(Number(am[Qm]));
          return em
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      gm = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      Ym = () => gm ? gm.call(navigator) : []
  },
  12920: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => am,
      i: () => Om,
      l: () => Xm
    });
    const am = {
        min: .1,
        max: .3
      },
      Xm = 1e3,
      Om = 100;
    class nm {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(mm, xm) {
        const Qm = null === this.lastMs ? 0 : Math.min(Math.max(0, xm - this.lastMs), Om);
        this.lastMs = xm;
        const nm = Math.hypot(mm.x, mm.y);
        if (nm >= am.max) return this.anchor = null, void(this.returning = !0);
        nm >= am.min || (this.returning = !1);
        const gm = this.anchor;
        if (!gm || Math.hypot(mm.x - gm.x, mm.y - gm.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: mm.x,
          y: mm.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Qm, this.steadyMs < Xm) return;
        const Ym = Math.max(nm, Math.hypot(gm.x, gm.y));
        Ym < am.min ? this.deadzone = 0 : this.returning && (this.deadzone = Ym + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(mm) {
        return Math.hypot(mm.x, mm.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : mm
      }
    }
  },
  12928: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm
    });
    const am = mm => ({
        pressed: mm,
        value: mm ? 1 : 0
      }),
      Xm = mm => {
        const xm = xm => {
            var Qm;
            return null !== (Qm = mm.buttons[xm]) && void 0 !== Qm ? Qm : am(!1)
          },
          Qm = xm => {
            var Qm;
            return null !== (Qm = mm.axes[xm]) && void 0 !== Qm ? Qm : 0
          },
          Xm = mm.axes.length > 9,
          Om = Xm ? (mm => {
            const xm = 0 !== mm;
            return {
              up: xm && (mm >= -1 && mm < -.7 || mm >= .95 && mm <= 1),
              right: xm && mm >= -.75 && mm < -.1,
              down: xm && mm >= -.2 && mm < .45,
              left: xm && mm >= .4 && mm <= 1
            }
          })(Qm(9)) : {
            up: Qm(5) < -.5,
            down: Qm(5) > .5,
            left: Qm(4) < -.5,
            right: Qm(4) > .5
          };
        return {
          ...mm,
          mapping: "standard",
          buttons: [xm(1), xm(2), xm(0), xm(3), xm(4), xm(5), xm(6), xm(7), xm(8), xm(9), xm(10), xm(11), am(Om.up), am(Om.down), am(Om.left), am(Om.right), xm(12)],
          axes: [Qm(0), Qm(1), Qm(2), Qm(Xm ? 5 : 3)]
        }
      }
  },
  13482: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => Xm
    });
    let am = null;
    const Xm = function(mm) {
        const xm = {
          cycle: mm,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return am = xm, () => {
          am === xm && (am = null)
        }
      },
      Om = () => {
        var mm;
        return null !== (mm = am) && void 0 !== mm && mm.canCycle() ? am.cycle : null
      }
  },
  13593: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm,
      h: () => nm,
      k: () => Om,
      m: () => am,
      q: () => gm,
      t: () => cm,
      w: () => Km
    });
    const am = "controllerActionWheelOpen",
      Xm = "controllerActionWheelAim",
      Om = "controllerActionWheelCommit",
      nm = "controllerActionWheelClose",
      gm = "controllerActionWheelPick";
    let Ym = !1;
    const cm = () => Ym,
      Km = mm => {
        Ym = mm
      }
  },
  13587: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      h: () => Xm
    });
    let am = 0;
    const Xm = () => {
        am++
      },
      Om = () => am
  },
  13477: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      f: () => Xm,
      g: () => nm,
      h: () => Om,
      l: () => am,
      m: () => cm
    });
    const am = "controllerQuickChatWheelOpen",
      Xm = "controllerQuickChatWheelAim",
      Om = "controllerQuickChatWheelCommit",
      nm = "controllerQuickChatWheelClose";
    let gm = !1;
    const Ym = () => gm,
      cm = mm => {
        gm = mm
      }
  },
  13601: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Dm
    });
    var am = Qm(1582),
      Xm = Qm(1557),
      Om = Qm(12922),
      nm = Qm(1878),
      gm = Qm(12920),
      Ym = Qm(1885),
      cm = Qm(12928),
      Km = Qm(1203);
    const ym = 2e3,
      em = 300,
      Fm = .25,
      bm = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      Vm = ["pointermove", "touchmove"];

    function Dm() {
      let mm = performance.now();
      const xm = function(mm) {
          const xm = new Map,
            Qm = (Qm, am, Xm) => {
              var Om;
              if ("standard" === Qm.mapping) return Qm.axes.slice(0, 4);
              if (!(0, nm.e)(Qm, mm)) return [];
              const Ym = `${am}:${Qm.id}`,
                cm = null !== (Om = xm.get(Ym)) && void 0 !== Om ? Om : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return xm.set(Ym, cm), Qm.axes.slice(0, 4).map(((mm, xm) => {
                if (!cm.counts[xm]) {
                  var Qm;
                  const am = Math.abs(mm) <= Fm ? null !== (Qm = cm.sinceMs[xm]) && void 0 !== Qm ? Qm : Xm : null;
                  cm.sinceMs[xm] = am, cm.counts[xm] = null !== am && Xm - am >= gm.l
                }
                return cm.counts[xm] ? mm : 0
              }))
            };
          return () => function(mm) {
            let xm = [];
            try {
              xm = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const Qm = performance.now();
            for (const [am, Xm] of Array.from(xm).entries()) {
              if (!Xm) continue;
              const xm = (0, Om.j)(Xm),
                nm = (0, Ym.h)(xm) ? (0, cm.c)(xm) : xm,
                gm = mm(nm, am, Qm);
              if (nm.buttons.some((mm => mm.pressed)) || gm.some((mm => Math.abs(mm) > Fm))) return !0
            }
            return !1
          }(Qm)
        }((0, nm.g)()),
        Qm = new Set,
        Dm = new Set,
        um = xm => {
          mm = performance.now(), xm instanceof KeyboardEvent ? "keyup" === xm.type ? ("Meta" === xm.key && Qm.clear(), Qm.delete(xm.code)) : xm.metaKey || Qm.add(xm.code) : "pointerdown" === xm.type ? Dm.add(xm.pointerId) : "pointerup" !== xm.type && "pointercancel" !== xm.type || Dm.delete(xm.pointerId)
        },
        Pm = () => {
          Qm.clear(), Dm.clear()
        };
      for (const am of bm) window.addEventListener(am, um, {
        capture: !0,
        passive: !0
      });
      const tm = Vm.map((mm => (0, Km.e)(mm, um)));
      return window.addEventListener("blur", Pm), {
        pollMsUntilIdle: () => {
          const Om = performance.now();
          return (Qm.size > 0 || Dm.size > 0 || "visible" !== document.visibilityState || (0, Xm.f)(document.activeElement) || xm()) && (mm = Om), Math.max(0, mm + ((0, am.m)() ? em : ym) - Om)
        },
        stop: () => {
          for (const mm of bm) window.removeEventListener(mm, um, {
            capture: !0
          });
          for (const mm of tm) mm();
          window.removeEventListener("blur", Pm)
        }
      }
    }
  },
  13546: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(13551),
      Xm = Qm(447),
      Om = Qm(822);

    function nm(mm) {
      var xm, Qm;
      if ((0, Xm.F)(mm)) return !0;
      const nm = null !== (xm = null === (Qm = Om.siteUsedData[Om.siteUsed]) || void 0 === Qm ? void 0 : Qm.adConfig.showRewardedAds) && void 0 !== xm && xm;
      for (const Xm in mm) {
        const xm = mm[Xm];
        if (null !== xm && void 0 !== xm && xm.items)
          for (const mm in xm.items)
            if ((0, am.n)(xm.items[mm], nm)) return !1
      }
      return !0
    }
  },
  13631: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
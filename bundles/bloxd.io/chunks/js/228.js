export const id = 228;
export const ids = [228];
export const modules = {
  13658: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Im,
      h: () => Rm,
      i: () => lm,
      m: () => km,
      o: () => am,
      q: () => bm
    });
    Um(50);
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(793),
      Dm = Um(3750),
      Bm = Um(1471),
      Pm = Um(5682),
      Lm = Um(13666),
      Fm = Um(1361);

    function hm(mm) {
      return (0, Lm.w)(mm, Am.j, Lm.e, Lm.g, Lm.h)
    }

    function bm(mm) {
      const Hm = [];
      for (let dm = 0; dm < Am.j; dm++) {
        var Um;
        Hm.push(null !== (Um = mm[dm]) && void 0 !== Um ? Um : null)
      }
      return Hm
    }

    function am(mm) {
      return mm.findIndex((mm => null !== mm))
    }

    function km(mm) {
      let {
        closed: Hm,
        closedDrawing: Um,
        closedHighlight: dm,
        pad: Am = !1
      } = mm;
      return xm()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: Am,
        EmoteWheelOverlayClosed: Hm,
        EmoteWheelOverlayClosedDrawing: Hm && Um,
        EmoteWheelOverlayClosedHighlight: Hm && dm
      })
    }

    function Rm(mm) {
      return mm.flatMap((mm => {
        const Hm = null !== mm ? (0, Pm.f)("emote", mm) : null;
        return null !== Hm ? [Hm] : []
      }))
    }

    function lm(mm, Hm, Um) {
      const dm = null !== Hm ? mm[Hm] : null;
      return null !== dm ? (0, Dm.h)(dm).displayName : Um("emotes:pickEmote")
    }

    function Im(mm) {
      let {
        slots: Hm,
        highlightedSlotIdx: Um,
        centreLabel: dm,
        onSelect: bm
      } = mm;
      const {
        t: am
      } = (0, Bm.I)();
      return (0, Fm.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * Lm.s + "rem",
          height: 2 * Lm.s + "rem"
        },
        children: [(0, Fm.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${Lm.l} ${Lm.l}`,
          children: [Hm.map(((mm, Hm) => (0, Fm.jsx)("path", {
            d: hm(Hm),
            "data-click-sound": bm && null !== mm ? "on" : void 0,
            className: xm()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: Hm === Um,
              EmoteWheelWedgeDisabled: null === mm
            }),
            onClick: Hm => {
              Hm.stopPropagation(), null !== mm && (null === bm || void 0 === bm || bm(mm))
            },
            "aria-label": null !== mm ? (0, Dm.h)(mm).displayName : am("emotes:emptySlot")
          }, Hm))), (0, Fm.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: Lm.e,
            cy: Lm.e,
            r: Lm.h
          }), (0, Fm.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: Lm.e,
            cy: Lm.e,
            r: Lm.g
          }), null !== Um && (0, Fm.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: hm(Um)
          })]
        }), Hm.map(((mm, Hm) => {
          const dm = (0, Lm.C)(Hm, Am.j),
            Dm = Lm.d * Math.cos(dm),
            Bm = Lm.d * Math.sin(dm);
          return (0, Fm.jsx)("div", {
            className: xm()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: Hm === Um,
              EmoteWheelSlotIconDisabled: null === mm
            }),
            style: {
              left: `calc(50% + ${Dm}rem)`,
              top: `calc(50% + ${Bm}rem)`,
              backgroundImage: null !== mm ? `url(${(0,Pm.f)("emote",mm)})` : void 0
            },
            "aria-hidden": !0
          }, Hm)
        })), (0, Fm.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: dm
        })]
      })
    }
  },
  13655: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Zm,
      e: () => Xm,
      g: () => tm
    });
    var dm = Um(50),
      xm = Um(7636),
      Am = Um(1376),
      Dm = Um(1934),
      Bm = Um(17),
      Pm = Um(7053),
      Lm = Um(3750),
      Fm = Um(793),
      hm = Um(2704),
      bm = Um(2755),
      am = Um(1471),
      km = Um(14),
      Rm = Um(2179),
      lm = Um(13658),
      Im = Um(13670),
      Nm = Um(13666),
      sm = Um(13677),
      pm = Um(13582),
      Mm = Um(13686),
      Km = Um(5273),
      Qm = Um(13690),
      qm = (Um(13729), Um(1361));
    let cm = null;

    function Xm() {
      return null !== cm
    }

    function tm() {
      return "pad" === cm
    }

    function jm() {
      return "inGame" === km.d.get("gameState") && !(0, Rm.o)()
    }
    const Zm = (0, dm.memo)((function() {
      const {
        t: mm
      } = (0, am.I)(), {
        userContext: Hm
      } = (0, Am.e)(), [Um, km] = (0, dm.useState)(null), [tm, Zm] = (0, dm.useState)(null), Cm = (0, dm.useRef)(null), nm = (0, dm.useCallback)((mm => {
        Cm.current = mm, Zm(mm)
      }), []), om = (0, dm.useRef)(0), zm = (0, dm.useRef)(null), Jm = (0, dm.useRef)({
        x: 0,
        y: 0
      }), um = (0, dm.useRef)(null), [Tm, em] = (0, dm.useState)(0), Sm = (0, dm.useMemo)((() => {
        const mm = (0, Km.A)(Hm);
        return (0, lm.q)(mm)
      }), [Hm, Tm, Hm.getOwnedCosmeticPacks(), Hm.dailyDrop]), {
        keptInPlace: rm,
        closedDrawing: gm,
        closedHighlightSlotIdx: ym,
        faceKey: Em,
        noteOpen: Vm,
        noteClose: Wm
      } = (0, Qm.f)(Sm, Xm);
      (0, bm.b)("cosmeticsUpdated", (mm => {
        mm.some((mm => mm.local && "emote" === mm.Hx)) && em((mm => mm + 1))
      }));
      const Om = (0, dm.useRef)(!1),
        fm = (0, dm.useCallback)((function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === mm && (0, sm.i)(), Om.current = Hm, Vm(mm), Jm.current = {
            x: 0,
            y: 0
          }, nm(null), km(mm)
        }), [nm, Vm]),
        Gm = (0, dm.useCallback)((() => {
          Wm(), km(null), nm(null), Jm.current = {
            x: 0,
            y: 0
          }
        }), [nm, Wm]),
        wm = (0, dm.useCallback)((mm => {
          if (Date.now() < om.current) return;
          const Hm = (0, Lm.h)(mm),
            Um = !!Hm.holdUntilMove,
            dm = Um ? 600 : Math.ceil(1e3 * Hm.animation.animation_length / Lm.d) + 200;
          om.current = Date.now() + dm, zm.current = mm, hm.gameBridge.send("playEmote", mm), hm.gameBridge.send("applyTemporaryThirdPerson", Um ? {} : {
            durationMs: dm
          })
        }), []);
      (0, Dm.e)("requestToggleEmoteWheel", (() => {
        null === Um ? jm() && fm("click") : Gm()
      })), (0, Dm.e)("requestEmoteWheelHoldOpen", (() => {
        null === Um && jm() && fm((0, Im.d)() ? "hold" : "click")
      })), (0, Dm.e)("requestEmoteWheelPadOpen", (mm => {
        null !== Um || !jm() || (0, pm.b)() || (0, Mm.p)() || fm("pad", mm)
      })), (0, Dm.e)("requestEmoteRepeatLast", (() => {
        if (null !== Um || !jm() || (0, pm.b)() || (0, Mm.p)()) return;
        const mm = zm.current;
        null !== mm && Sm.includes(mm) ? wm(mm) : fm("pad", !0)
      }));
      const Ym = () => {
        const mm = Cm.current,
          Hm = null !== mm ? Sm[mm] : null;
        null !== Hm && "pad" === Um && Date.now() < om.current || (Gm(), null !== Hm && wm(Hm))
      };
      (0, Dm.e)("emoteWheelPadAim", (mm => {
        if ("pad" !== Um) return;
        const Hm = (0, Nm.H)(mm, Fm.j, Cm.current);
        nm(null !== Hm && null !== Sm[Hm] ? Hm : null)
      })), (0, Dm.e)("requestEmoteWheelPadCommit", (mm => {
        "pad" !== Um || mm && Om.current || Ym()
      })), (0, Dm.e)("appManagerUpdated|activeInputDevice", (mm => {
        null !== Um && "pad" === Um !== ("gamepad" === mm) && Gm()
      })), (0, dm.useLayoutEffect)((() => (cm = Um, (0, Pm.q)("emoteWheel", "pad" === Um), Bm.l.Oh(Pm.m), () => {
        cm = null, (0, Pm.q)("emoteWheel", !1), Bm.l.Oh(Pm.m)
      })), [Um]), (0, Dm.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Um && Ym()
      })), (0, Dm.e)("requestEmoteWheelClose", (() => {
        null !== Um && Gm()
      })), (0, Dm.e)("appManagerUpdated|gameState", (mm => {
        "inGame" !== mm && Gm()
      })), (0, Dm.e)("appManagerUpdated|menuStack", (() => {
        (0, Rm.o)() && Gm()
      })), (0, Dm.e)("pointerLockUpdate", (mm => {
        mm || "hold" !== Um || Gm()
      })), (0, dm.useEffect)((() => {
        if (null === Um) return;
        const mm = mm => {
          "Escape" === mm.key && (mm.stopImmediatePropagation(), mm.preventDefault(), Gm())
        };
        return document.addEventListener("keydown", mm, !0), () => {
          document.removeEventListener("keydown", mm, !0)
        }
      }), [Um, Gm]), (0, xm.c)(!0, "click" === Um, "EmoteWheelOverlay"), (0, dm.useEffect)((() => {
        if ("hold" === Um) return hm.gameBridge.send("holdEmoteWheel", !0), () => {
          hm.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [Um]), (0, dm.useEffect)((() => {
        if ("hold" !== Um) return;
        const mm = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          Hm = Nm.s * mm,
          dm = Nm.p * mm,
          xm = mm => {
            let Um = Jm.current.x + mm.movementX,
              xm = Jm.current.y + mm.movementY;
            const Am = Math.hypot(Um, xm);
            if (Am > Hm) {
              const mm = Hm / Am;
              Um *= mm, xm *= mm
            }
            Jm.current = {
              x: Um,
              y: xm
            }, nm(function(mm, Hm, Um, dm) {
              if (Math.hypot(mm, Hm) < Um) return null;
              const xm = (0, Nm.y)(mm, Hm, Fm.j);
              return null === dm[xm] ? null : xm
            }(Um, xm, dm, Sm))
          };
        return document.addEventListener("mousemove", xm), () => {
          document.removeEventListener("mousemove", xm)
        }
      }), [Um, Sm, nm]);
      const im = null === Um,
        mH = !im || rm;
      if ((0, dm.useLayoutEffect)((() => {
          var mm;
          null === (mm = um.current) || void 0 === mm || mm.toggleAttribute("inert", im)
        }), [im, mH]), !mH) return null;
      const HH = im ? ym : "hold" === Um || "pad" === Um ? tm : null,
        UH = (0, lm.i)(Sm, im ? ym : tm, mm);
      return (0, qm.jsx)("div", {
        ref: um,
        className: (0, lm.m)({
          closed: im,
          closedDrawing: gm,
          closedHighlight: null !== ym,
          pad: "pad" === Um
        }),
        "aria-hidden": !!im || void 0,
        onMouseDown: im ? void 0 : mm => {
          mm.target === mm.currentTarget && Gm()
        },
        children: (0, qm.jsx)(lm.e, {
          slots: Sm,
          highlightedSlotIdx: HH,
          centreLabel: UH,
          onSelect: im ? void 0 : mm => {
            Gm(), wm(mm)
          }
        }, Em)
      })
    }))
  },
  13613: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      h: () => Am
    });
    var dm = Um(2678);
    const xm = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Am = mm => "string" === typeof mm.icon && "" !== mm.icon && "string" === typeof mm.keycode && xm.test(mm.keycode),
      Dm = mm => "Space" === mm ? "_" : dm.e[mm]
  },
  13670: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(14);

    function xm() {
      return !dm.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13705: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm,
      f: () => Rm,
      j: () => km,
      m: () => sm,
      n: () => lm,
      r: () => Nm,
      t: () => Im
    });
    var dm = Um(50),
      xm = Um(4972),
      Am = Um(17),
      Dm = Um(14),
      Bm = Um(13708),
      Pm = Um(13697),
      Lm = Um(930),
      Fm = Um(5640);
    const hm = 2e3,
      bm = 2,
      am = 8;

    function km(mm, Hm) {
      let {
        lowPriority: Um = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dm = mm.map((mm => {
        const Hm = new Image;
        return Um && (Hm.fetchPriority = "low"), Hm.src = mm, Hm.decode().catch((() => {}))
      }));
      return new Promise((mm => {
        const Um = setTimeout((() => {
          mm("timed out")
        }), Hm);
        Promise.all(dm).then((() => {
          clearTimeout(Um), mm("decoded")
        }))
      }))
    }

    function Rm(mm) {
      let Hm = 0,
        Um = 0;
      const dm = () => {
        Hm++, Hm > bm ? mm() : Um = requestAnimationFrame(dm)
      };
      return Um = requestAnimationFrame(dm), () => {
        cancelAnimationFrame(Um)
      }
    }

    function lm(mm) {
      let Hm = () => {};
      const Um = () => {
        Hm = (0, Lm.e)((Hm => {
          Hm.timeRemaining() < am ? Um() : mm()
        }))
      };
      return Um(), () => {
        Hm()
      }
    }

    function Im(mm, Hm) {
      let Um = () => {},
        dm = null;
      const xm = () => {
        Um = mm((() => {
          const mm = (0, Fm.g)();
          null !== mm ? (dm = mm, Hm(mm)) : Um = (0, Fm.v)(xm)
        }))
      };
      return xm(), () => {
        var mm;
        Um(), null === (mm = dm) || void 0 === mm || mm()
      }
    }

    function Nm(mm, Hm) {
      return Im((Hm => function(mm, Hm) {
        let Um, dm = !1,
          xm = () => {};
        const Am = () => {
          if (dm) return;
          const Dm = mm.pollMsUntilIdle();
          Dm > 0 ? Um = setTimeout(Am, Dm) : xm = (0, Lm.e)((Um => {
            dm || (Um.timeRemaining() < am || mm.pollMsUntilIdle() > 0 ? Am() : Hm())
          }))
        };
        return Am(), () => {
          dm = !0, clearTimeout(Um), xm()
        }
      }(mm, Hm)), Hm)
    }

    function sm(mm, Hm) {
      let {
        drawsOnShow: Um = !1,
        keepsWatching: Lm = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Fm = Um || Lm,
        hm = (0, xm.j)(),
        [bm, am] = (0, dm.useState)((() => hm.shown || !Fm && Dm.d.get("isAppSkipped"))),
        [km, lm] = (0, dm.useState)(!1);
      return (0, dm.useEffect)((() => {
        if (bm) return;
        let Um, dm = !1,
          xm = () => {},
          km = performance.now(),
          Im = () => {},
          sm = !Fm,
          pm = null,
          Mm = null,
          Km = !1,
          Qm = null,
          qm = () => {};
        const cm = () => {
            var mm;
            qm(), null === (mm = Qm) || void 0 === mm || mm.stop(), Qm = null
          },
          Xm = Hm => {
            dm || (dm = !0, cm(), am(!0), (0, Bm.E)(mm, Hm, performance.now() - km))
          },
          tm = Fm ? () => {} : hm.whenShown((() => {
            Xm("cut short as the in-game UI showed")
          })),
          jm = Am.l.subscribe("appManagerUpdated|isAppSkipped", (Hm => {
            if (Hm && sm && Lm && null !== Mm) Um = Mm, sm = !1, Km = !0, xm(), xm = () => {}, cm(), qm = () => {}, lm(!0), pm = Um, (0, Bm.E)(mm, "paused by a full-screen prompt", performance.now() - km);
            else if (Hm && sm) Xm("cut short by a full-screen prompt");
            else if (!Hm && null !== pm) {
              const mm = pm;
              pm = null, mm()
            }
            var Um
          }));
        return sm && Dm.d.get("isAppSkipped") && Xm("cut short by a full-screen prompt"), dm || Hm({
          over: () => dm,
          paused: () => Km,
          afterFrames: mm => {
            Km || (xm = Rm((() => {
              dm || Km || mm()
            })))
          },
          whenShown: mm => {
            const Hm = () => {
              dm || (sm = !0, Km ? (Km = !1, mm(), lm(!1)) : (km = performance.now(), mm()))
            };
            Lm && (Mm = Hm), Im = hm.whenShown((() => {
              Dm.d.get("isAppSkipped") ? pm = Hm : Hm()
            }))
          },
          whenIdle: mm => {
            Km || (qm = Nm(Qm ??= (0, Pm.b)(), (Hm => {
              dm || Km ? Hm() : mm(Hm)
            })))
          },
          after: (mm, Hm) => {
            Um = setTimeout((() => {
              dm || Hm()
            }), mm)
          },
          finish: Xm
        }), () => {
          dm = !0, clearTimeout(Um), xm(), cm(), tm(), Im(), Am.l.unsubscribe(jm)
        }
      }), []), !bm && !km
    }
  },
  13666: (mm, Hm, Um) => {
    Um.d(Hm, {
      C: () => Fm,
      G: () => bm,
      H: () => am,
      d: () => Am,
      e: () => Bm,
      g: () => Lm,
      h: () => Pm,
      l: () => Dm,
      p: () => xm,
      s: () => dm,
      w: () => km,
      y: () => hm
    });
    const dm = 14,
      xm = 6,
      Am = (dm + xm) / 2,
      Dm = 200,
      Bm = Dm / 2,
      Pm = Dm / 2 - 1,
      Lm = xm / dm * (Dm / 2),
      Fm = (mm, Hm) => -Math.PI / 2 + 2 * mm * Math.PI / Hm,
      hm = (mm, Hm, Um) => {
        const dm = 2 * Math.PI / Um;
        return (Math.round((Math.atan2(Hm, mm) + Math.PI / 2) / dm) % Um + Um) % Um
      },
      bm = .5,
      am = (mm, Hm, Um) => Math.hypot(mm.x, mm.y) < bm ? Um : hm(mm.x, mm.y, Hm),
      km = (mm, Hm, Um, dm, xm) => {
        const Am = Math.PI / Hm,
          Dm = Fm(mm, Hm),
          Bm = Dm - Am,
          Pm = Dm + Am,
          Lm = (mm, Hm) => `${Um+mm*Math.cos(Hm)} ${Um+mm*Math.sin(Hm)}`;
        return [`M ${Lm(dm,Bm)}`, `L ${Lm(xm,Bm)}`, `A ${xm} ${xm} 0 0 1 ${Lm(xm,Pm)}`, `L ${Lm(dm,Pm)}`, `A ${dm} ${dm} 0 0 0 ${Lm(dm,Bm)}`, "Z"].join(" ")
      }
  },
  13690: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm,
      c: () => am,
      f: () => km
    });
    var dm = Um(50),
      xm = Um(14),
      Am = Um(13697),
      Dm = Um(13705),
      Bm = Um(5640),
      Pm = Um(13658),
      Lm = Um(13708),
      Fm = Um(2342);
    const hm = 150,
      bm = 1e3;

    function am() {
      const mm = (0, Fm.n)("wheelClosedDraw");
      return "zero" === mm || "off" === mm ? mm : "nearZero"
    }

    function km(mm, Hm) {
      const [Um, Fm] = (0, dm.useState)(!1), [km, Rm] = (0, dm.useState)(!1), [lm, Im] = (0, dm.useState)(null), [Nm, sm] = (0, dm.useState)(0), pm = (0, dm.useRef)(null), Mm = (0, dm.useRef)(mm);
      Mm.current = mm;
      const Km = (0, dm.useRef)(Hm);
      Km.current = Hm;
      const Qm = (0, dm.useRef)(!1),
        qm = (0, dm.useCallback)((() => {
          Qm.current && (Qm.current = !1, (0, Lm.k)(Mm.current))
        }), []);
      (0, dm.useEffect)((() => qm), [qm]);
      const cm = (0, dm.useCallback)((mm => {
        const Hm = pm.current;
        Qm.current = !0, (0, Lm.s)(mm, Mm.current, null !== Hm), null !== Hm && (Hm(), sm((mm => mm + 1))), Fm(!0)
      }), []);
      return (0, dm.useEffect)((() => {
        const mm = am();
        if ("off" === mm) return void(0, Lm.g)();
        const Hm = "nearZero" === mm,
          Um = Hm ? "closed draw" : "closed raster at opacity 0",
          dm = (0, Am.b)(),
          km = performance.now();
        let lm, Nm = !1,
          sm = () => {},
          Qm = () => {};
        const qm = () => {
            sm(), Qm(), clearTimeout(lm)
          },
          cm = mm => {
            Nm = !0, dm.stop(), (0, Lm.o)(mm, performance.now() - km, Hm ? .004 : 0)
          },
          Xm = mm => {
            sm = (0, Dm.r)(dm, (Hm => {
              if (Km.current() || xm.d.get("isAppSkipped")) return Hm(), void(lm = setTimeout((() => {
                Xm(mm)
              }), bm));
              mm(Hm)
            }))
          },
          tm = () => {
            Xm((mm => {
              if ((0, Bm.l)("emote wheel highlight")) return mm(), void cm("its highlight drawn in the join's waits");
              const dm = (0, Pm.o)(Mm.current);
              if (dm < 0) return mm(), void cm("with no emote to highlight");
              const xm = () => {
                pm.current = null, Im(null), Rm(!1)
              };
              pm.current = () => {
                qm(), xm(), tm()
              }, Rm(Hm), Im(dm);
              const Am = (0, Bm.p)("emote wheel highlight");
              Qm = (0, Dm.f)((() => {
                lm = setTimeout((() => {
                  xm(), (0, Lm.r)(Um, Mm.current), Hm && Am(), mm(), cm("with its highlight")
                }), hm)
              }))
            }))
          };
        return Xm((mm => {
          Fm(!0), Rm(Hm);
          const dm = (0, Bm.p)("emote wheel closed");
          Qm = (0, Dm.f)((() => {
            Rm(!1), (0, Lm.r)(Um, Mm.current), Hm && dm(), mm(), (0, Bm.l)("emote wheel highlight") ? cm("its highlight drawn in the join's waits") : (0, Dm.j)((0, Pm.h)(Mm.current), Dm.b).then((() => {
              Nm || tm()
            }))
          }))
        })), () => {
          Nm = !0, qm(), dm.stop(), pm.current = null
        }
      }), []), {
        keptInPlace: Um,
        closedDrawing: km,
        closedHighlightSlotIdx: lm,
        faceKey: Nm,
        noteOpen: cm,
        noteClose: qm
      }
    }
  },
  13742: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(50),
      xm = Um(13639),
      Am = Um(4965);

    function Dm() {
      const mm = (0, Am.n)("shopInfo"),
        [, Hm] = (0, dm.useState)((() => (0, xm.d)(mm)));
      return (0, Am.l)("shopInfo", (mm => {
        Hm((0, xm.d)(mm))
      })), !(0, xm.d)(mm)
    }
  },
  13610: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am,
      f: () => Dm,
      i: () => Bm,
      m: () => xm
    });
    var dm = Um(13613);
    const xm = mm => {
        const Hm = [];
        mm.holdingGun && Hm.push({
          kind: "reload"
        }), mm.touchscreenActionButton && Hm.push({
          kind: "touchButton",
          label: mm.touchscreenActionButton
        });
        for (const Am of null !== (Um = null === (xm = mm.customButtons) || void 0 === xm ? void 0 : xm.filter(dm.h)) && void 0 !== Um ? Um : []) {
          var Um, xm;
          Hm.push({
            kind: "customButton",
            id: Am.id,
            icon: Am.icon,
            description: Am.description
          })
        }
        return Hm
      },
      Am = mm => mm.length >= 2,
      Dm = mm => "specialAction" !== mm.kind,
      Bm = (mm, Hm) => {
        if (null === mm || null === Hm) return mm === Hm;
        if (mm.kind !== Hm.kind) return !1;
        switch (mm.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return mm.action === Hm.action;
          case "customButton":
            return mm.id === Hm.id && mm.icon === Hm.icon;
          case "touchButton":
            return mm.label === Hm.label
        }
      }
  },
  13606: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      e: () => am,
      g: () => hm,
      h: () => km
    });
    var dm = Um(50),
      xm = Um(17),
      Am = Um(1934),
      Dm = Um(13610),
      Bm = Um(13615);
    let Pm = null;
    const Lm = () => Pm,
      Fm = mm => {
        (0, Dm.i)(Pm, mm) || (Pm = mm, xm.l.Oh(Bm.c, Pm))
      },
      hm = () => {
        const [mm, Hm] = (0, dm.useState)(Lm);
        return (0, Am.e)(Bm.c, Hm), mm
      };
    let bm = !1;
    const am = mm => {
        mm !== bm && (bm = mm, xm.l.Oh(Bm.d, mm))
      },
      km = () => {
        const [mm, Hm] = (0, dm.useState)(bm);
        return (0, Am.e)(Bm.d, Hm), mm
      }
  },
  13615: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am,
      c: () => dm,
      d: () => xm,
      e: () => Bm,
      f: () => Pm,
      i: () => Lm,
      k: () => Dm
    });
    const dm = "controllerActionHintChanged",
      xm = "controllerActionWheelHintChanged",
      Am = "controllerOpenChat",
      Dm = "controllerSneakToggledChanged",
      Bm = "controllerAttackLatchedChanged",
      Pm = "controllerDropStackHoldChanged",
      Lm = "controllerPickBlockHintChanged"
  },
  13551: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      e: () => Am,
      g: () => Pm,
      j: () => Bm
    });
    var dm = Um(1934),
      xm = Um(1882);
    const Am = "controllerInventoryCursorChanged",
      Dm = {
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
      Bm = () => {
        var mm, Hm;
        return (0, dm.h)(Am, null !== (mm = null === (Hm = (0, xm.d)()) || void 0 === Hm ? void 0 : Hm.getInventoryCursorState()) && void 0 !== mm ? mm : Dm)
      },
      Pm = () => {
        var mm, Hm;
        return null !== (mm = null === (Hm = (0, xm.d)()) || void 0 === Hm ? void 0 : Hm.isPadSteppingSlots()) && void 0 !== mm && mm
      }
  },
  13542: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => bm,
      d: () => Bm,
      h: () => Pm,
      j: () => Dm,
      k: () => Am,
      m: () => Fm,
      o: () => hm
    });
    let dm = null;
    const xm = new Set,
      Am = mm => (dm = mm, () => {
        if (dm === mm) {
          dm = null;
          for (const mm of xm) mm()
        }
      }),
      Dm = mm => (xm.add(mm), () => {
        xm.delete(mm)
      }),
      Bm = () => dm,
      Pm = () => null !== dm;
    let Lm = null;
    const Fm = mm => {
        Lm = mm
      },
      hm = () => {
        const mm = Lm;
        return Lm = null, mm
      },
      bm = (mm, Hm) => {
        var Um, dm;
        return null !== (Um = null !== (dm = mm.find((mm => mm.element === Hm))) && void 0 !== dm ? dm : mm.find((mm => mm.element.contains(Hm)))) && void 0 !== Um ? Um : null
      }
  },
  13557: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => Dm
    });
    var dm = Um(50);
    const xm = new WeakMap,
      Am = mm => {
        var Hm, Um;
        return null !== (Hm = null === (Um = xm.get(mm)) || void 0 === Um ? void 0 : Um.current) && void 0 !== Hm ? Hm : null
      },
      Dm = (mm, Hm) => {
        const Um = (0, dm.useRef)(Hm);
        Um.current = Hm;
        const Am = (0, dm.useRef)(null);
        (0, dm.useEffect)((() => {
          const Hm = mm.current,
            dm = Am.current;
          Hm !== dm && (dm && xm.get(dm) === Um && xm.delete(dm), Am.current = Hm, Hm && xm.set(Hm, Um))
        })), (0, dm.useEffect)((() => () => {
          const mm = Am.current;
          mm && xm.get(mm) === Um && xm.delete(mm), Am.current = null
        }), [])
      }
  },
  13735: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      e: () => Pm,
      g: () => Bm
    });
    Um(17);
    var dm = Um(2699),
      xm = Um(1882),
      Am = Um(1867);
    const Dm = mm => {
        var Hm, Um;
        return (0, Am.n)() && null !== (Hm = null === (Um = (0, xm.d)()) || void 0 === Um ? void 0 : Um.getGlyphForNoaAction(mm)) && void 0 !== Hm ? Hm : null
      },
      Bm = "controllerGlyph:",
      Pm = mm => mm.startsWith(Bm);
    Am.b, dm.c, dm.b
  },
  13005: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      f: () => Pm,
      i: () => Am
    });
    const dm = (mm, Hm) => {
        var Um, dm;
        return null !== (Um = mm && (null === (dm = Object.getOwnPropertyDescriptor(mm, Hm)) || void 0 === dm ? void 0 : dm.get)) && void 0 !== Um ? Um : null
      },
      xm = mm => {
        const Hm = mm.vendorName;
        return "string" === typeof Hm ? Hm : void 0
      },
      Am = mm => {
        const Hm = mm;
        return {
          index: Hm.index,
          id: Hm.id,
          connected: Hm.connected,
          mapping: Hm.mapping,
          buttons: Array.from(Hm.buttons, (mm => ({
            pressed: mm.pressed,
            value: mm.value
          }))),
          axes: Array.from(Hm.axes),
          vendorName: xm(mm)
        }
      },
      Dm = ((mm, Hm) => {
        const Um = dm(mm, "index"),
          Am = dm(mm, "id"),
          Dm = dm(mm, "connected"),
          Bm = dm(mm, "mapping"),
          Pm = dm(mm, "buttons"),
          Lm = dm(mm, "axes"),
          Fm = dm(Hm, "pressed"),
          hm = dm(Hm, "value");
        return Um && Am && Dm && Bm && Pm && Lm && Fm && hm ? mm => {
          const Hm = Pm.call(mm),
            dm = Lm.call(mm),
            bm = {
              index: Number(Um.call(mm)),
              id: String(Am.call(mm)),
              connected: !0 === Dm.call(mm),
              mapping: String(Bm.call(mm)),
              buttons: [],
              axes: [],
              vendorName: xm(mm)
            };
          for (let Um = 0; Um < Hm.length; Um++) bm.buttons.push({
            pressed: !0 === Fm.call(Hm[Um]),
            value: Number(hm.call(Hm[Um]))
          });
          for (let Um = 0; Um < dm.length; Um++) bm.axes.push(Number(dm[Um]));
          return bm
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Bm = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      Pm = () => Bm ? Bm.call(navigator) : []
  },
  12998: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      e: () => dm,
      h: () => Am,
      j: () => xm
    });
    const dm = {
        min: .1,
        max: .3
      },
      xm = 1e3,
      Am = 100;
    class Dm {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(mm, Hm) {
        const Um = null === this.lastMs ? 0 : Math.min(Math.max(0, Hm - this.lastMs), Am);
        this.lastMs = Hm;
        const Dm = Math.hypot(mm.x, mm.y);
        if (Dm >= dm.max) return this.anchor = null, void(this.returning = !0);
        Dm >= dm.min || (this.returning = !1);
        const Bm = this.anchor;
        if (!Bm || Math.hypot(mm.x - Bm.x, mm.y - Bm.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: mm.x,
          y: mm.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Um, this.steadyMs < xm) return;
        const Pm = Math.max(Dm, Math.hypot(Bm.x, Bm.y));
        Pm < dm.min ? this.deadzone = 0 : this.returning && (this.deadzone = Pm + .05, this.anchorLearned = !0)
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
  13014: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    const dm = mm => ({
        pressed: mm,
        value: mm ? 1 : 0
      }),
      xm = mm => {
        const Hm = Hm => {
            var Um;
            return null !== (Um = mm.buttons[Hm]) && void 0 !== Um ? Um : dm(!1)
          },
          Um = Hm => {
            var Um;
            return null !== (Um = mm.axes[Hm]) && void 0 !== Um ? Um : 0
          },
          xm = mm.axes.length > 9,
          Am = xm ? (mm => {
            const Hm = 0 !== mm;
            return {
              up: Hm && (mm >= -1 && mm < -.7 || mm >= .95 && mm <= 1),
              right: Hm && mm >= -.75 && mm < -.1,
              down: Hm && mm >= -.2 && mm < .45,
              left: Hm && mm >= .4 && mm <= 1
            }
          })(Um(9)) : {
            up: Um(5) < -.5,
            down: Um(5) > .5,
            left: Um(4) < -.5,
            right: Um(4) > .5
          };
        return {
          ...mm,
          mapping: "standard",
          buttons: [Hm(1), Hm(2), Hm(0), Hm(3), Hm(4), Hm(5), Hm(6), Hm(7), Hm(8), Hm(9), Hm(10), Hm(11), dm(Am.up), dm(Am.down), dm(Am.left), dm(Am.right), Hm(12)],
          axes: [Um(0), Um(1), Um(2), Um(xm ? 5 : 3)]
        }
      }
  },
  13587: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => xm
    });
    let dm = null;
    const xm = function(mm) {
        const Hm = {
          cycle: mm,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dm = Hm, () => {
          dm === Hm && (dm = null)
        }
      },
      Am = () => {
        var mm;
        return null !== (mm = dm) && void 0 !== mm && mm.canCycle() ? dm.cycle : null
      }
  },
  13686: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      i: () => Dm,
      k: () => Am,
      m: () => dm,
      n: () => Bm,
      p: () => Lm,
      r: () => Fm
    });
    const dm = "controllerActionWheelOpen",
      xm = "controllerActionWheelAim",
      Am = "controllerActionWheelCommit",
      Dm = "controllerActionWheelClose",
      Bm = "controllerActionWheelPick";
    let Pm = !1;
    const Lm = () => Pm,
      Fm = mm => {
        Pm = mm
      }
  },
  13677: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      i: () => xm
    });
    let dm = 0;
    const xm = () => {
        dm++
      },
      Am = () => dm
  },
  13582: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      c: () => xm,
      e: () => Dm,
      i: () => Am,
      j: () => dm,
      n: () => Lm
    });
    const dm = "controllerQuickChatWheelOpen",
      xm = "controllerQuickChatWheelAim",
      Am = "controllerQuickChatWheelCommit",
      Dm = "controllerQuickChatWheelClose";
    let Bm = !1;
    const Pm = () => Bm,
      Lm = mm => {
        Bm = mm
      }
  },
  13697: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm
    });
    var dm = Um(1592),
      xm = Um(7555),
      Am = Um(13005),
      Dm = Um(1889),
      Bm = Um(12998),
      Pm = Um(1898),
      Lm = Um(13014),
      Fm = Um(1203);
    const hm = 2e3,
      bm = 300,
      am = .25,
      km = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      Rm = ["pointermove", "touchmove"];

    function lm() {
      let mm = performance.now();
      const Hm = function(mm) {
          const Hm = new Map,
            Um = (Um, dm, xm) => {
              var Am;
              if ("standard" === Um.mapping) return Um.axes.slice(0, 4);
              if (!(0, Dm.d)(Um, mm)) return [];
              const Pm = `${dm}:${Um.id}`,
                Lm = null !== (Am = Hm.get(Pm)) && void 0 !== Am ? Am : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return Hm.set(Pm, Lm), Um.axes.slice(0, 4).map(((mm, Hm) => {
                if (!Lm.counts[Hm]) {
                  var Um;
                  const dm = Math.abs(mm) <= am ? null !== (Um = Lm.sinceMs[Hm]) && void 0 !== Um ? Um : xm : null;
                  Lm.sinceMs[Hm] = dm, Lm.counts[Hm] = null !== dm && xm - dm >= Bm.j
                }
                return Lm.counts[Hm] ? mm : 0
              }))
            };
          return () => function(mm) {
            let Hm = [];
            try {
              Hm = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const Um = performance.now();
            for (const [dm, xm] of Array.from(Hm).entries()) {
              if (!xm) continue;
              const Hm = (0, Am.i)(xm),
                Dm = (0, Pm.e)(Hm) ? (0, Lm.d)(Hm) : Hm,
                Bm = mm(Dm, dm, Um);
              if (Dm.buttons.some((mm => mm.pressed)) || Bm.some((mm => Math.abs(mm) > am))) return !0
            }
            return !1
          }(Um)
        }((0, Dm.g)()),
        Um = new Set,
        lm = new Set,
        Im = Hm => {
          mm = performance.now(), Hm instanceof KeyboardEvent ? "keyup" === Hm.type ? ("Meta" === Hm.key && Um.clear(), Um.delete(Hm.code)) : Hm.metaKey || Um.add(Hm.code) : "pointerdown" === Hm.type ? lm.add(Hm.pointerId) : "pointerup" !== Hm.type && "pointercancel" !== Hm.type || lm.delete(Hm.pointerId)
        },
        Nm = () => {
          Um.clear(), lm.clear()
        };
      for (const dm of km) window.addEventListener(dm, Im, {
        capture: !0,
        passive: !0
      });
      const sm = Rm.map((mm => (0, Fm.d)(mm, Im)));
      return window.addEventListener("blur", Nm), {
        pollMsUntilIdle: () => {
          const Am = performance.now();
          return (Um.size > 0 || lm.size > 0 || "visible" !== document.visibilityState || (0, xm.f)(document.activeElement) || Hm()) && (mm = Am), Math.max(0, mm + ((0, dm.k)() ? bm : hm) - Am)
        },
        stop: () => {
          for (const mm of km) window.removeEventListener(mm, Im, {
            capture: !0
          });
          for (const mm of sm) mm();
          window.removeEventListener("blur", Nm)
        }
      }
    }
  },
  13639: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm
    });
    var dm = Um(13645),
      xm = Um(469),
      Am = Um(843);

    function Dm(mm) {
      var Hm, Um;
      if ((0, xm.L)(mm)) return !0;
      const Dm = null !== (Hm = null === (Um = Am.siteUsedData[Am.siteUsed]) || void 0 === Um ? void 0 : Um.adConfig.showRewardedAds) && void 0 !== Hm && Hm;
      for (const xm in mm) {
        const Hm = mm[xm];
        if (null !== Hm && void 0 !== Hm && Hm.items)
          for (const mm in Hm.items)
            if ((0, dm.k)(Hm.items[mm], Dm)) return !1
      }
      return !0
    }
  },
  13729: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
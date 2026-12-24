export const id = 225;
export const ids = [225];
export const modules = {
  13277: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => zi,
      h: () => Xi,
      l: () => Qi,
      n: () => Zi,
      p: () => Di,
      t: () => Pi
    });
    Ui(80);
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(780),
      mi = Ui(3314),
      li = Ui(1470),
      Gi = Ui(5259),
      Ii = Ui(13285),
      vi = Ui(1366);

    function Si(ii) {
      return (0, Ii.t)(ii, Wi.m, Ii.g, Ii.j, Ii.k)
    }

    function Pi(ii) {
      const ui = [];
      for (let ei = 0; ei < Wi.m; ei++) {
        var Ui;
        ui.push(null !== (Ui = ii[ei]) && void 0 !== Ui ? Ui : null)
      }
      return ui
    }

    function Di(ii) {
      return ii.findIndex((ii => null !== ii))
    }

    function Zi(ii) {
      let {
        closed: ui,
        closedDrawing: Ui,
        closedHighlight: ei,
        pad: Wi = !1
      } = ii;
      return Ri()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: Wi,
        EmoteWheelOverlayClosed: ui,
        EmoteWheelOverlayClosedDrawing: ui && Ui,
        EmoteWheelOverlayClosedHighlight: ui && ei
      })
    }

    function Xi(ii) {
      return ii.flatMap((ii => {
        const ui = null !== ii ? (0, Gi.d)("emote", ii) : null;
        return null !== ui ? [ui] : []
      }))
    }

    function Qi(ii, ui, Ui) {
      const ei = null !== ui ? ii[ui] : null;
      return null !== ei ? (0, mi.j)(ei).displayName : Ui("emotes:pickEmote")
    }

    function zi(ii) {
      let {
        slots: ui,
        highlightedSlotIdx: Ui,
        centreLabel: ei,
        onSelect: Pi
      } = ii;
      const {
        t: Di
      } = (0, li.H)();
      return (0, vi.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * Ii.q + "rem",
          height: 2 * Ii.q + "rem"
        },
        children: [(0, vi.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${Ii.m} ${Ii.m}`,
          children: [ui.map(((ii, ui) => (0, vi.jsx)("path", {
            d: Si(ui),
            className: Ri()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: ui === Ui,
              EmoteWheelWedgeDisabled: null === ii
            }),
            onClick: ui => {
              ui.stopPropagation(), null !== ii && (null === Pi || void 0 === Pi || Pi(ii))
            },
            "aria-label": null !== ii ? (0, mi.j)(ii).displayName : Di("emotes:emptySlot")
          }, ui))), (0, vi.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: Ii.g,
            cy: Ii.g,
            r: Ii.k
          }), (0, vi.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: Ii.g,
            cy: Ii.g,
            r: Ii.j
          }), null !== Ui && (0, vi.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: Si(Ui)
          })]
        }), ui.map(((ii, ui) => {
          const ei = (0, Ii.w)(ui, Wi.m),
            mi = Ii.d * Math.cos(ei),
            li = Ii.d * Math.sin(ei);
          return (0, vi.jsx)("div", {
            className: Ri()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: ui === Ui,
              EmoteWheelSlotIconDisabled: null === ii
            }),
            style: {
              left: `calc(50% + ${mi}rem)`,
              top: `calc(50% + ${li}rem)`,
              backgroundImage: null !== ii ? `url(${(0,Gi.d)("emote",ii)})` : void 0
            },
            "aria-hidden": !0
          }, ui)
        })), (0, vi.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: ei
        })]
      })
    }
  },
  13269: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ni,
      g: () => ri,
      h: () => ki
    });
    var ei = Ui(80),
      Ri = Ui(7288),
      Wi = Ui(1397),
      mi = Ui(1928),
      li = Ui(31),
      Gi = Ui(6722),
      Ii = Ui(3314),
      vi = Ui(780),
      Si = Ui(2616),
      Pi = Ui(2659),
      Di = Ui(1470),
      Zi = Ui(22),
      Xi = Ui(2190),
      Qi = Ui(13277),
      zi = Ui(13291),
      Yi = Ui(13285),
      di = Ui(13300),
      si = Ui(13168),
      Oi = Ui(13304),
      ti = Ui(4864),
      Ti = Ui(13311),
      qi = (Ui(13337), Ui(1366));
    let gi = null;

    function ri() {
      return null !== gi
    }

    function ki() {
      return "pad" === gi
    }

    function ji() {
      return "inGame" === Zi.c.get("gameState") && !(0, Xi.q)()
    }
    const ni = (0, ei.memo)((function() {
      const {
        t: ii
      } = (0, Di.H)(), {
        userContext: ui
      } = (0, Wi.d)(), [Ui, Zi] = (0, ei.useState)(null), [ki, ni] = (0, ei.useState)(null), Vi = (0, ei.useRef)(null), Hi = (0, ei.useCallback)((ii => {
        Vi.current = ii, ni(ii)
      }), []), Ei = (0, ei.useRef)(0), fi = (0, ei.useRef)(null), Ni = (0, ei.useRef)({
        x: 0,
        y: 0
      }), yi = (0, ei.useRef)(null), [Ki, ci] = (0, ei.useState)(0), oi = (0, ei.useMemo)((() => {
        const ii = (0, ti.w)(ui);
        return (0, Qi.t)(ii)
      }), [ui, Ki, ui.getOwnedCosmeticPacks(), ui.dailyDrop]), {
        keptInPlace: Fi,
        closedDrawing: xi,
        closedHighlightSlotIdx: ai,
        faceKey: Ai,
        noteOpen: Mi,
        noteClose: bi
      } = (0, Ti.h)(oi, ri);
      (0, Pi.c)("cosmeticsUpdated", (ii => {
        ii.some((ii => ii.local && "emote" === ii.lU)) && ci((ii => ii + 1))
      }));
      const Ji = (0, ei.useRef)(!1),
        wi = (0, ei.useCallback)((function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ii && (0, di.e)(), Ji.current = ui, Mi(ii), Ni.current = {
            x: 0,
            y: 0
          }, Hi(null), Zi(ii)
        }), [Hi, Mi]),
        Bi = (0, ei.useCallback)((() => {
          bi(), Zi(null), Hi(null), Ni.current = {
            x: 0,
            y: 0
          }
        }), [Hi, bi]),
        Li = (0, ei.useCallback)((ii => {
          if (Date.now() < Ei.current) return;
          const ui = (0, Ii.j)(ii),
            Ui = !!ui.holdUntilMove,
            ei = Ui ? 600 : Math.ceil(1e3 * ui.animation.animation_length / Ii.d) + 200;
          Ei.current = Date.now() + ei, fi.current = ii, Si.gameBridge.send("playEmote", ii), Si.gameBridge.send("applyTemporaryThirdPerson", Ui ? {} : {
            durationMs: ei
          })
        }), []);
      (0, mi.h)("requestToggleEmoteWheel", (() => {
        null === Ui ? ji() && wi("click") : Bi()
      })), (0, mi.h)("requestEmoteWheelHoldOpen", (() => {
        null === Ui && ji() && wi((0, zi.e)() ? "hold" : "click")
      })), (0, mi.h)("requestEmoteWheelPadOpen", (ii => {
        null !== Ui || !ji() || (0, si.c)() || (0, Oi.q)() || wi("pad", ii)
      })), (0, mi.h)("requestEmoteRepeatLast", (() => {
        if (null !== Ui || !ji() || (0, si.c)() || (0, Oi.q)()) return;
        const ii = fi.current;
        null !== ii && oi.includes(ii) ? Li(ii) : wi("pad", !0)
      }));
      const Ci = () => {
        const ii = Vi.current,
          ui = null !== ii ? oi[ii] : null;
        null !== ui && "pad" === Ui && Date.now() < Ei.current || (Bi(), null !== ui && Li(ui))
      };
      (0, mi.h)("emoteWheelPadAim", (ii => {
        if ("pad" !== Ui) return;
        const ui = (0, Yi.z)(ii, vi.m, Vi.current);
        Hi(null !== ui && null !== oi[ui] ? ui : null)
      })), (0, mi.h)("requestEmoteWheelPadCommit", (ii => {
        "pad" !== Ui || ii && Ji.current || Ci()
      })), (0, mi.h)("appManagerUpdated|activeInputDevice", (ii => {
        null !== Ui && "pad" === Ui !== ("gamepad" === ii) && Bi()
      })), (0, ei.useLayoutEffect)((() => (gi = Ui, (0, Gi.x)("emoteWheel", "pad" === Ui), li.h.dS(Gi.q), () => {
        gi = null, (0, Gi.x)("emoteWheel", !1), li.h.dS(Gi.q)
      })), [Ui]), (0, mi.h)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Ui && Ci()
      })), (0, mi.h)("requestEmoteWheelClose", (() => {
        null !== Ui && Bi()
      })), (0, mi.h)("appManagerUpdated|gameState", (ii => {
        "inGame" !== ii && Bi()
      })), (0, mi.h)("appManagerUpdated|menuStack", (() => {
        (0, Xi.q)() && Bi()
      })), (0, mi.h)("pointerLockUpdate", (ii => {
        ii || "hold" !== Ui || Bi()
      })), (0, ei.useEffect)((() => {
        if (null === Ui) return;
        const ii = ii => {
          "Escape" === ii.key && (ii.stopImmediatePropagation(), ii.preventDefault(), Bi())
        };
        return document.addEventListener("keydown", ii, !0), () => {
          document.removeEventListener("keydown", ii, !0)
        }
      }), [Ui, Bi]), (0, Ri.b)(!0, "click" === Ui, "EmoteWheelOverlay"), (0, ei.useEffect)((() => {
        if ("hold" === Ui) return Si.gameBridge.send("holdEmoteWheel", !0), () => {
          Si.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [Ui]), (0, ei.useEffect)((() => {
        if ("hold" !== Ui) return;
        const ii = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          ui = Yi.q * ii,
          ei = Yi.n * ii,
          Ri = ii => {
            let Ui = Ni.current.x + ii.movementX,
              Ri = Ni.current.y + ii.movementY;
            const Wi = Math.hypot(Ui, Ri);
            if (Wi > ui) {
              const ii = ui / Wi;
              Ui *= ii, Ri *= ii
            }
            Ni.current = {
              x: Ui,
              y: Ri
            }, Hi(function(ii, ui, Ui, ei) {
              if (Math.hypot(ii, ui) < Ui) return null;
              const Ri = (0, Yi.u)(ii, ui, vi.m);
              return null === ei[Ri] ? null : Ri
            }(Ui, Ri, ei, oi))
          };
        return document.addEventListener("mousemove", Ri), () => {
          document.removeEventListener("mousemove", Ri)
        }
      }), [Ui, oi, Hi]);
      const iu = null === Ui,
        uu = !iu || Fi;
      if ((0, ei.useLayoutEffect)((() => {
          var ii;
          null === (ii = yi.current) || void 0 === ii || ii.toggleAttribute("inert", iu)
        }), [iu, uu]), !uu) return null;
      const Uu = iu ? ai : "hold" === Ui || "pad" === Ui ? ki : null,
        eu = (0, Qi.l)(oi, iu ? ai : ki, ii);
      return (0, qi.jsx)("div", {
        ref: yi,
        className: (0, Qi.n)({
          closed: iu,
          closedDrawing: xi,
          closedHighlight: null !== ai,
          pad: "pad" === Ui
        }),
        "aria-hidden": !!iu || void 0,
        onMouseDown: iu ? void 0 : ii => {
          ii.target === ii.currentTarget && Bi()
        },
        children: (0, qi.jsx)(Qi.e, {
          slots: oi,
          highlightedSlotIdx: Uu,
          centreLabel: eu,
          onSelect: iu ? void 0 : ii => {
            Bi(), Li(ii)
          }
        }, Ai)
      })
    }))
  },
  13212: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      g: () => Wi
    });
    var ei = Ui(2593);
    const Ri = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Wi = ii => "string" === typeof ii.icon && "" !== ii.icon && "string" === typeof ii.keycode && Ri.test(ii.keycode),
      mi = ii => "Space" === ii ? "_" : ei.k[ii]
  },
  13291: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri
    });
    var ei = Ui(22);

    function Ri() {
      return !ei.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13315: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Si,
      e: () => Xi,
      i: () => Zi,
      l: () => di,
      n: () => Qi,
      p: () => Yi,
      r: () => zi
    });
    var ei = Ui(80),
      Ri = Ui(4541),
      Wi = Ui(31),
      mi = Ui(22),
      li = Ui(13321),
      Gi = Ui(13313),
      Ii = Ui(952),
      vi = Ui(5220);
    const Si = 2e3,
      Pi = 2,
      Di = 8;

    function Zi(ii, ui) {
      let {
        lowPriority: Ui = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ei = ii.map((ii => {
        const ui = new Image;
        return Ui && (ui.fetchPriority = "low"), ui.src = ii, ui.decode().catch((() => {}))
      }));
      return new Promise((ii => {
        const Ui = setTimeout((() => {
          ii("timed out")
        }), ui);
        Promise.all(ei).then((() => {
          clearTimeout(Ui), ii("decoded")
        }))
      }))
    }

    function Xi(ii) {
      let ui = 0,
        Ui = 0;
      const ei = () => {
        ui++, ui > Pi ? ii() : Ui = requestAnimationFrame(ei)
      };
      return Ui = requestAnimationFrame(ei), () => {
        cancelAnimationFrame(Ui)
      }
    }

    function Qi(ii) {
      let ui = () => {};
      const Ui = () => {
        ui = (0, Ii.f)((ui => {
          ui.timeRemaining() < Di ? Ui() : ii()
        }))
      };
      return Ui(), () => {
        ui()
      }
    }

    function zi(ii, ui) {
      let Ui = () => {},
        ei = null;
      const Ri = () => {
        Ui = ii((() => {
          const ii = (0, vi.h)();
          null !== ii ? (ei = ii, ui(ii)) : Ui = (0, vi.z)(Ri)
        }))
      };
      return Ri(), () => {
        var ii;
        Ui(), null === (ii = ei) || void 0 === ii || ii()
      }
    }

    function Yi(ii, ui) {
      return zi((ui => function(ii, ui) {
        let Ui, ei = !1,
          Ri = () => {};
        const Wi = () => {
          if (ei) return;
          const mi = ii.pollMsUntilIdle();
          mi > 0 ? Ui = setTimeout(Wi, mi) : Ri = (0, Ii.f)((Ui => {
            ei || (Ui.timeRemaining() < Di || ii.pollMsUntilIdle() > 0 ? Wi() : ui())
          }))
        };
        return Wi(), () => {
          ei = !0, clearTimeout(Ui), Ri()
        }
      }(ii, ui)), ui)
    }

    function di(ii, ui) {
      let {
        drawsOnShow: Ui = !1,
        keepsWatching: Ii = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const vi = Ui || Ii,
        Si = (0, Ri.j)(),
        [Pi, Di] = (0, ei.useState)((() => Si.shown || !vi && mi.c.get("isAppSkipped"))),
        [Zi, Qi] = (0, ei.useState)(!1);
      return (0, ei.useEffect)((() => {
        if (Pi) return;
        let Ui, ei = !1,
          Ri = () => {},
          Zi = performance.now(),
          zi = () => {},
          di = !vi,
          si = null,
          Oi = null,
          ti = !1,
          Ti = null,
          qi = () => {};
        const gi = () => {
            var ii;
            qi(), null === (ii = Ti) || void 0 === ii || ii.stop(), Ti = null
          },
          ri = ui => {
            ei || (ei = !0, gi(), Di(!0), (0, li.B)(ii, ui, performance.now() - Zi))
          },
          ki = vi ? () => {} : Si.whenShown((() => {
            ri("cut short as the in-game UI showed")
          })),
          ji = Wi.h.subscribe("appManagerUpdated|isAppSkipped", (ui => {
            if (ui && di && Ii && null !== Oi) Ui = Oi, di = !1, ti = !0, Ri(), Ri = () => {}, gi(), qi = () => {}, Qi(!0), si = Ui, (0, li.B)(ii, "paused by a full-screen prompt", performance.now() - Zi);
            else if (ui && di) ri("cut short by a full-screen prompt");
            else if (!ui && null !== si) {
              const ii = si;
              si = null, ii()
            }
            var Ui
          }));
        return di && mi.c.get("isAppSkipped") && ri("cut short by a full-screen prompt"), ei || ui({
          over: () => ei,
          paused: () => ti,
          afterFrames: ii => {
            ti || (Ri = Xi((() => {
              ei || ti || ii()
            })))
          },
          whenShown: ii => {
            const ui = () => {
              ei || (di = !0, ti ? (ti = !1, ii(), Qi(!1)) : (Zi = performance.now(), ii()))
            };
            Ii && (Oi = ui), zi = Si.whenShown((() => {
              mi.c.get("isAppSkipped") ? si = ui : ui()
            }))
          },
          whenIdle: ii => {
            ti || (qi = Yi(Ti ??= (0, Gi.e)(), (ui => {
              ei || ti ? ui() : ii(ui)
            })))
          },
          after: (ii, ui) => {
            Ui = setTimeout((() => {
              ei || ui()
            }), ii)
          },
          finish: ri
        }), () => {
          ei = !0, clearTimeout(Ui), Ri(), gi(), ki(), zi(), Wi.h.unsubscribe(ji)
        }
      }), []), !Pi && !Zi
    }
  },
  13285: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      g: () => li,
      j: () => Ii,
      k: () => Gi,
      m: () => mi,
      n: () => Ri,
      q: () => ei,
      t: () => Zi,
      u: () => Si,
      w: () => vi,
      x: () => Pi,
      z: () => Di
    });
    const ei = 14,
      Ri = 6,
      Wi = (ei + Ri) / 2,
      mi = 200,
      li = mi / 2,
      Gi = mi / 2 - 1,
      Ii = Ri / ei * (mi / 2),
      vi = (ii, ui) => -Math.PI / 2 + 2 * ii * Math.PI / ui,
      Si = (ii, ui, Ui) => {
        const ei = 2 * Math.PI / Ui;
        return (Math.round((Math.atan2(ui, ii) + Math.PI / 2) / ei) % Ui + Ui) % Ui
      },
      Pi = .5,
      Di = (ii, ui, Ui) => Math.hypot(ii.x, ii.y) < Pi ? Ui : Si(ii.x, ii.y, ui),
      Zi = (ii, ui, Ui, ei, Ri) => {
        const Wi = Math.PI / ui,
          mi = vi(ii, ui),
          li = mi - Wi,
          Gi = mi + Wi,
          Ii = (ii, ui) => `${Ui+ii*Math.cos(ui)} ${Ui+ii*Math.sin(ui)}`;
        return [`M ${Ii(ei,li)}`, `L ${Ii(Ri,li)}`, `A ${Ri} ${Ri} 0 0 1 ${Ii(Ri,Gi)}`, `L ${Ii(ei,Gi)}`, `A ${ei} ${ei} 0 0 0 ${Ii(ei,li)}`, "Z"].join(" ")
      }
  },
  13311: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si,
      g: () => Di,
      h: () => Zi
    });
    var ei = Ui(80),
      Ri = Ui(22),
      Wi = Ui(13313),
      mi = Ui(13315),
      li = Ui(5220),
      Gi = Ui(13277),
      Ii = Ui(13321),
      vi = Ui(1653);
    const Si = 150,
      Pi = 1e3;

    function Di() {
      const ii = (0, vi.p)("wheelClosedDraw");
      return "zero" === ii || "off" === ii ? ii : "nearZero"
    }

    function Zi(ii, ui) {
      const [Ui, vi] = (0, ei.useState)(!1), [Zi, Xi] = (0, ei.useState)(!1), [Qi, zi] = (0, ei.useState)(null), [Yi, di] = (0, ei.useState)(0), si = (0, ei.useRef)(null), Oi = (0, ei.useRef)(ii);
      Oi.current = ii;
      const ti = (0, ei.useRef)(ui);
      ti.current = ui;
      const Ti = (0, ei.useRef)(!1),
        qi = (0, ei.useCallback)((() => {
          Ti.current && (Ti.current = !1, (0, Ii.m)(Oi.current))
        }), []);
      (0, ei.useEffect)((() => qi), [qi]);
      const gi = (0, ei.useCallback)((ii => {
        const ui = si.current;
        Ti.current = !0, (0, Ii.r)(ii, Oi.current, null !== ui), null !== ui && (ui(), di((ii => ii + 1))), vi(!0)
      }), []);
      return (0, ei.useEffect)((() => {
        const ii = Di();
        if ("off" === ii) return void(0, Ii.i)();
        const ui = "nearZero" === ii,
          Ui = ui ? "closed draw" : "closed raster at opacity 0",
          ei = (0, Wi.e)(),
          Zi = performance.now();
        let Qi, Yi = !1,
          di = () => {},
          Ti = () => {};
        const qi = () => {
            di(), Ti(), clearTimeout(Qi)
          },
          gi = ii => {
            Yi = !0, ei.stop(), (0, Ii.n)(ii, performance.now() - Zi, ui ? .004 : 0)
          },
          ri = ii => {
            di = (0, mi.p)(ei, (ui => {
              if (ti.current() || Ri.c.get("isAppSkipped")) return ui(), void(Qi = setTimeout((() => {
                ri(ii)
              }), Pi));
              ii(ui)
            }))
          },
          ki = () => {
            ri((ii => {
              if ((0, li.r)("emote wheel highlight")) return ii(), void gi("its highlight drawn in the join's waits");
              const ei = (0, Gi.p)(Oi.current);
              if (ei < 0) return ii(), void gi("with no emote to highlight");
              const Ri = () => {
                si.current = null, zi(null), Xi(!1)
              };
              si.current = () => {
                qi(), Ri(), ki()
              }, Xi(ui), zi(ei);
              const Wi = (0, li.v)("emote wheel highlight");
              Ti = (0, mi.e)((() => {
                Qi = setTimeout((() => {
                  Ri(), (0, Ii.p)(Ui, Oi.current), ui && Wi(), ii(), gi("with its highlight")
                }), Si)
              }))
            }))
          };
        return ri((ii => {
          vi(!0), Xi(ui);
          const ei = (0, li.v)("emote wheel closed");
          Ti = (0, mi.e)((() => {
            Xi(!1), (0, Ii.p)(Ui, Oi.current), ui && ei(), ii(), (0, li.r)("emote wheel highlight") ? gi("its highlight drawn in the join's waits") : (0, mi.i)((0, Gi.h)(Oi.current), mi.c).then((() => {
              Yi || ki()
            }))
          }))
        })), () => {
          Yi = !0, qi(), ei.stop(), si.current = null
        }
      }), []), {
        keptInPlace: Ui,
        closedDrawing: Zi,
        closedHighlightSlotIdx: Qi,
        faceKey: Yi,
        noteOpen: gi,
        noteClose: qi
      }
    }
  },
  13355: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi
    });
    var ei = Ui(80),
      Ri = Ui(13241),
      Wi = Ui(4538);

    function mi() {
      const ii = (0, Wi.o)("shopInfo"),
        [, ui] = (0, ei.useState)((() => (0, Ri.e)(ii)));
      return (0, Wi.k)("shopInfo", (ii => {
        ui((0, Ri.e)(ii))
      })), !(0, Ri.e)(ii)
    }
  },
  13205: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      g: () => mi,
      k: () => li,
      m: () => Ri
    });
    var ei = Ui(13212);
    const Ri = ii => {
        const ui = [];
        ii.holdingGun && ui.push({
          kind: "reload"
        }), ii.touchscreenActionButton && ui.push({
          kind: "touchButton",
          label: ii.touchscreenActionButton
        });
        for (const Wi of null !== (Ui = null === (Ri = ii.customButtons) || void 0 === Ri ? void 0 : Ri.filter(ei.g)) && void 0 !== Ui ? Ui : []) {
          var Ui, Ri;
          ui.push({
            kind: "customButton",
            id: Wi.id,
            icon: Wi.icon,
            description: Wi.description
          })
        }
        return ui
      },
      Wi = ii => ii.length >= 2,
      mi = ii => "specialAction" !== ii.kind,
      li = (ii, ui) => {
        if (null === ii || null === ui) return ii === ui;
        if (ii.kind !== ui.kind) return !1;
        switch (ii.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ii.action === ui.action;
          case "customButton":
            return ii.id === ui.id && ii.icon === ui.icon;
          case "touchButton":
            return ii.label === ui.label
        }
      }
  },
  13202: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      g: () => Di,
      k: () => Si,
      n: () => Zi
    });
    var ei = Ui(80),
      Ri = Ui(31),
      Wi = Ui(1928),
      mi = Ui(13205),
      li = Ui(13219);
    let Gi = null;
    const Ii = () => Gi,
      vi = ii => {
        (0, mi.k)(Gi, ii) || (Gi = ii, Ri.h.dS(li.f, Gi))
      },
      Si = () => {
        const [ii, ui] = (0, ei.useState)(Ii);
        return (0, Wi.h)(li.f, ui), ii
      };
    let Pi = !1;
    const Di = ii => {
        ii !== Pi && (Pi = ii, Ri.h.dS(li.i, ii))
      },
      Zi = () => {
        const [ii, ui] = (0, ei.useState)(Pi);
        return (0, Wi.h)(li.i, ui), ii
      }
  },
  13219: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      f: () => ei,
      i: () => Ri,
      k: () => li,
      m: () => Gi,
      o: () => Ii,
      q: () => mi
    });
    const ei = "controllerActionHintChanged",
      Ri = "controllerActionWheelHintChanged",
      Wi = "controllerOpenChat",
      mi = "controllerSneakToggledChanged",
      li = "controllerAttackLatchedChanged",
      Gi = "controllerDropStackHoldChanged",
      Ii = "controllerPickBlockHintChanged"
  },
  13150: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      e: () => Wi,
      g: () => Gi,
      i: () => li
    });
    var ei = Ui(1928),
      Ri = Ui(1881);
    const Wi = "controllerInventoryCursorChanged",
      mi = {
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
      li = () => {
        var ii, ui;
        return (0, ei.i)(Wi, null !== (ii = null === (ui = (0, Ri.c)()) || void 0 === ui ? void 0 : ui.getInventoryCursorState()) && void 0 !== ii ? ii : mi)
      },
      Gi = () => {
        var ii, ui;
        return null !== (ii = null === (ui = (0, Ri.c)()) || void 0 === ui ? void 0 : ui.isPadSteppingSlots()) && void 0 !== ii && ii
      }
  },
  13141: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi,
      c: () => li,
      e: () => Gi,
      f: () => mi,
      i: () => Wi,
      m: () => vi,
      p: () => Si
    });
    let ei = null;
    const Ri = new Set,
      Wi = ii => (ei = ii, () => {
        if (ei === ii) {
          ei = null;
          for (const ii of Ri) ii()
        }
      }),
      mi = ii => (Ri.add(ii), () => {
        Ri.delete(ii)
      }),
      li = () => ei,
      Gi = () => null !== ei;
    let Ii = null;
    const vi = ii => {
        Ii = ii
      },
      Si = () => {
        const ii = Ii;
        return Ii = null, ii
      },
      Pi = (ii, ui) => {
        var Ui, ei;
        return null !== (Ui = null !== (ei = ii.find((ii => ii.element === ui))) && void 0 !== ei ? ei : ii.find((ii => ii.element.contains(ui)))) && void 0 !== Ui ? Ui : null
      }
  },
  13152: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      f: () => mi
    });
    var ei = Ui(80);
    const Ri = new WeakMap,
      Wi = ii => {
        var ui, Ui;
        return null !== (ui = null === (Ui = Ri.get(ii)) || void 0 === Ui ? void 0 : Ui.current) && void 0 !== ui ? ui : null
      },
      mi = (ii, ui) => {
        const Ui = (0, ei.useRef)(ui);
        Ui.current = ui;
        const Wi = (0, ei.useRef)(null);
        (0, ei.useEffect)((() => {
          const ui = ii.current,
            ei = Wi.current;
          ui !== ei && (ei && Ri.get(ei) === Ui && Ri.delete(ei), Wi.current = ui, ui && Ri.set(ui, Ui))
        })), (0, ei.useEffect)((() => () => {
          const ii = Wi.current;
          ii && Ri.get(ii) === Ui && Ri.delete(ii), Wi.current = null
        }), [])
      }
  },
  13343: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => Gi,
      g: () => li
    });
    Ui(31);
    var ei = Ui(2612),
      Ri = Ui(1881),
      Wi = Ui(1859);
    const mi = ii => {
        var ui, Ui;
        return (0, Wi.l)() && null !== (ui = null === (Ui = (0, Ri.c)()) || void 0 === Ui ? void 0 : Ui.getGlyphForNoaAction(ii)) && void 0 !== ui ? ui : null
      },
      li = "controllerGlyph:",
      Gi = ii => ii.startsWith(li);
    Wi.d, ei.f, ei.c
  },
  12582: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      f: () => Gi,
      j: () => Wi
    });
    const ei = (ii, ui) => {
        var Ui, ei;
        return null !== (Ui = ii && (null === (ei = Object.getOwnPropertyDescriptor(ii, ui)) || void 0 === ei ? void 0 : ei.get)) && void 0 !== Ui ? Ui : null
      },
      Ri = ii => {
        const ui = ii.vendorName;
        return "string" === typeof ui ? ui : void 0
      },
      Wi = ii => {
        const ui = ii;
        return {
          index: ui.index,
          id: ui.id,
          connected: ui.connected,
          mapping: ui.mapping,
          buttons: Array.from(ui.buttons, (ii => ({
            pressed: ii.pressed,
            value: ii.value
          }))),
          axes: Array.from(ui.axes),
          vendorName: Ri(ii)
        }
      },
      mi = ((ii, ui) => {
        const Ui = ei(ii, "index"),
          Wi = ei(ii, "id"),
          mi = ei(ii, "connected"),
          li = ei(ii, "mapping"),
          Gi = ei(ii, "buttons"),
          Ii = ei(ii, "axes"),
          vi = ei(ui, "pressed"),
          Si = ei(ui, "value");
        return Ui && Wi && mi && li && Gi && Ii && vi && Si ? ii => {
          const ui = Gi.call(ii),
            ei = Ii.call(ii),
            Pi = {
              index: Number(Ui.call(ii)),
              id: String(Wi.call(ii)),
              connected: !0 === mi.call(ii),
              mapping: String(li.call(ii)),
              buttons: [],
              axes: [],
              vendorName: Ri(ii)
            };
          for (let Ui = 0; Ui < ui.length; Ui++) Pi.buttons.push({
            pressed: !0 === vi.call(ui[Ui]),
            value: Number(Si.call(ui[Ui]))
          });
          for (let Ui = 0; Ui < ei.length; Ui++) Pi.axes.push(Number(ei[Ui]));
          return Pi
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      li = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      Gi = () => li ? li.call(navigator) : []
  },
  12575: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => ei,
      e: () => Wi,
      i: () => Ri
    });
    const ei = {
        min: .1,
        max: .3
      },
      Ri = 1e3,
      Wi = 100;
    class mi {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ii, ui) {
        const Ui = null === this.lastMs ? 0 : Math.min(Math.max(0, ui - this.lastMs), Wi);
        this.lastMs = ui;
        const mi = Math.hypot(ii.x, ii.y);
        if (mi >= ei.max) return this.anchor = null, void(this.returning = !0);
        mi >= ei.min || (this.returning = !1);
        const li = this.anchor;
        if (!li || Math.hypot(ii.x - li.x, ii.y - li.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ii.x,
          y: ii.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Ui, this.steadyMs < Ri) return;
        const Gi = Math.max(mi, Math.hypot(li.x, li.y));
        Gi < ei.min ? this.deadzone = 0 : this.returning && (this.deadzone = Gi + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(ii) {
        return Math.hypot(ii.x, ii.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : ii
      }
    }
  },
  12584: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    const ei = ii => ({
        pressed: ii,
        value: ii ? 1 : 0
      }),
      Ri = ii => {
        const ui = ui => {
            var Ui;
            return null !== (Ui = ii.buttons[ui]) && void 0 !== Ui ? Ui : ei(!1)
          },
          Ui = ui => {
            var Ui;
            return null !== (Ui = ii.axes[ui]) && void 0 !== Ui ? Ui : 0
          },
          Ri = ii.axes.length > 9,
          Wi = Ri ? (ii => {
            const ui = 0 !== ii;
            return {
              up: ui && (ii >= -1 && ii < -.7 || ii >= .95 && ii <= 1),
              right: ui && ii >= -.75 && ii < -.1,
              down: ui && ii >= -.2 && ii < .45,
              left: ui && ii >= .4 && ii <= 1
            }
          })(Ui(9)) : {
            up: Ui(5) < -.5,
            down: Ui(5) > .5,
            left: Ui(4) < -.5,
            right: Ui(4) > .5
          };
        return {
          ...ii,
          mapping: "standard",
          buttons: [ui(1), ui(2), ui(0), ui(3), ui(4), ui(5), ui(6), ui(7), ui(8), ui(9), ui(10), ui(11), ei(Wi.up), ei(Wi.down), ei(Wi.left), ei(Wi.right), ui(12)],
          axes: [Ui(0), Ui(1), Ui(2), Ui(Ri ? 5 : 3)]
        }
      }
  },
  13175: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      g: () => Ri
    });
    let ei = null;
    const Ri = function(ii) {
        const ui = {
          cycle: ii,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ei = ui, () => {
          ei === ui && (ei = null)
        }
      },
      Wi = () => {
        var ii;
        return null !== (ii = ei) && void 0 !== ii && ii.canCycle() ? ei.cycle : null
      }
  },
  13304: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      h: () => mi,
      k: () => Wi,
      m: () => ei,
      n: () => li,
      q: () => Ii,
      r: () => vi
    });
    const ei = "controllerActionWheelOpen",
      Ri = "controllerActionWheelAim",
      Wi = "controllerActionWheelCommit",
      mi = "controllerActionWheelClose",
      li = "controllerActionWheelPick";
    let Gi = !1;
    const Ii = () => Gi,
      vi = ii => {
        Gi = ii
      }
  },
  13300: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      e: () => Ri
    });
    let ei = 0;
    const Ri = () => {
        ei++
      },
      Wi = () => ei
  },
  13168: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi,
      f: () => Ri,
      j: () => mi,
      m: () => Wi,
      o: () => ei,
      p: () => Ii
    });
    const ei = "controllerQuickChatWheelOpen",
      Ri = "controllerQuickChatWheelAim",
      Wi = "controllerQuickChatWheelCommit",
      mi = "controllerQuickChatWheelClose";
    let li = !1;
    const Gi = () => li,
      Ii = ii => {
        li = ii
      }
  },
  13335: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return 0 === ii.length ? 0 : ii[Math.min(ii.length - 1, Math.floor(ui * ii.length))]
    }

    function Ri(ii) {
      return ii.toFixed(1)
    }
    Ui.d(ui, {
      e: () => Ri,
      g: () => ei
    })
  },
  13321: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => di,
      B: () => Zi,
      D: () => ni,
      G: () => Di,
      d: () => Qi,
      g: () => Xi,
      i: () => si,
      m: () => Ni,
      n: () => zi,
      p: () => Hi,
      r: () => fi,
      u: () => qi,
      x: () => Yi
    });
    var ei = Ui(31),
      Ri = Ui(13329),
      Wi = Ui(13335),
      mi = Ui(1653);
    const li = 40;
    let Gi = !1,
      Ii = null,
      vi = null,
      Si = 0;

    function Pi() {
      let ii = 0;
      return ui => {
        ii >= li || (ii++, (0, mi.m)("frame", `${ui} at ${(0,Wi.e)(performance.now())} ms${ii===li?" (last of these lines)":""}`))
      }
    }

    function Di() {
      if (Si = 0, Gi) return;
      Gi = !0, document.hidden && (Ii = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Ii = performance.now(), vi = null) : vi = performance.now()
      }));
      const ii = Pi();
      ei.h.subscribe("cameraZoomSet", (ui => {
        0 === Si && ui > 0 ? ii(`zoom left first person (to ${ui.toFixed(1)})`) : Si > 0 && 0 === ui && ii("zoom back to first person"), Si = ui
      }));
      const ui = Pi(),
        Ui = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Ri, Wi] of Object.entries(Ui)) ei.h.subscribe(Ri, (() => {
        ui(`emote wheel asked for (${Wi})`)
      }))
    }

    function Zi(ii, ui, Ui) {
      (0, mi.q)("frame") && (0, mi.m)("frame", `${ii} prewarm ${ui} after ${Math.round(Ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
    }

    function Xi(ii, ui) {
      (0, mi.q)("frame") && (0, mi.m)("frame", `chat effect prewarm scope ${ii}, worn in the room: [${ui.join(", ")}], at ${(0,Wi.e)(performance.now())} ms`)
    }

    function Qi(ii, ui, Ui) {
      if ((0, mi.q)("frame")) {
        const ei = "menu" === Ui ? "for the menu's tiles" : "for a player present";
        (0, mi.m)("frame", `chat effect prewarm drew ${ii} ${ei} after ${Math.round(ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
      }
    }

    function zi(ii, ui, Ui) {
      (0, mi.q)("frame") && (0, mi.m)("frame", `emote wheel drawn closed (opacity ${Ui}) ${ii} after ${Math.round(ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
    }

    function Yi(ii, ui, Ui) {
      (0, mi.q)("frame") && (0, mi.m)("frame", `join wait prewarm ${ii} ${ui} after ${Math.round(Ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
    }

    function di(ii) {
      (0, mi.q)("frame") && (0, mi.m)("frame", `join wait prewarm off (${ii}), at ${(0,Wi.e)(performance.now())} ms`)
    }

    function si() {
      (0, mi.q)("frame") && (0, mi.m)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Wi.e)(performance.now())} ms`)
    }
    const Oi = 1e3,
      ti = 5e3,
      Ti = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function qi(ii) {
      var ui;
      Ti.watching && (Ti.frames++, Ti.longestMs = Math.max(Ti.longestMs, ii), null !== (ui = ki) && void 0 !== ui && ui.tailOver && Ei())
    }
    let gi = "unknown",
      ri = null,
      ki = null,
      ji = 0;

    function ni(ii) {
      gi = ii
    }

    function Vi(ii) {
      return ii.join(",")
    }

    function Hi(ii, ui) {
      ri = {
        atMs: performance.now(),
        by: ii,
        slots: Vi(ui)
      }
    }

    function Ei() {
      var ii;
      const ui = ki;
      if (null === ui) return;
      ki = null, null !== ui.timer && clearTimeout(ui.timer);
      const {
        longestMs: Ui,
        frames: ei
      } = Ti;
      Ti.watching = !1;
      const Ri = performance.now(),
        Gi = null !== (ii = ui.closedMs) && void 0 !== ii ? ii : Ri,
        Ii = `to ${Math.round(Ri-Gi)} ms after its close ${Math.round(Gi-ui.openedMs)} ms in`,
        vi = 0 === ei ? "no drawn frames counted" : `longest frame ${(0,Wi.e)(Ui)} ms of ${ei}`;
      ji++, (0, mi.m)("frame", `${ui.text}; ${vi} ${Ii}${ji===li?" (last of these lines)":""}`)
    }

    function fi(ii, ui, Ui) {
      if (null !== ki && null === ki.closedMs) return;
      if (Ei(), !(0, mi.q)("frame") || ji >= li) return;
      const ei = performance.now(),
        Gi = (0, Ri.d)(),
        Si = [`emote wheel opened (${ii}) at ${(0,Wi.e)(ei)} ms`];
      null === ri ? Si.push("never drawn before", null === Gi ? "no render loss" : "a render loss before") : Si.push(`last drawn ${Math.round(ei-ri.atMs)} ms before (${ri.by})`, ri.slots === Vi(ui) ? "slots same" : "slots changed", null !== Gi && Gi >= ri.atMs ? "a render loss since" : "no render loss since"), Si.push(Ui ? "face drawn afresh" : "face same", function(ii) {
        return null === Ii ? "page not hidden since the frame topic started" : null === vi ? `page hidden ${Math.round(ii-Ii)} ms before, not shown since` : `page last hidden ${Math.round(ii-Ii)} ms before (for ${Math.round(vi-Ii)} ms)`
      }(ei), `backend ${gi}`), ki = {
        openedMs: ei,
        closedMs: null,
        tailOver: !1,
        text: Si.join(", "),
        timer: null
      }, Ti.longestMs = 0, Ti.frames = 0, Ti.watching = !0
    }

    function Ni(ii) {
      Hi("open", ii);
      const ui = ki;
      null !== ui && null === ui.closedMs && (ui.closedMs = performance.now(), ui.timer = setTimeout((() => {
        ui.tailOver = !0, ui.timer = setTimeout(Ei, ti)
      }), Oi))
    }
  },
  13313: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Qi
    });
    var ei = Ui(1598),
      Ri = Ui(7205),
      Wi = Ui(12582),
      mi = Ui(1887),
      li = Ui(12575),
      Gi = Ui(1893),
      Ii = Ui(12584),
      vi = Ui(1202);
    const Si = 2e3,
      Pi = 300,
      Di = .25,
      Zi = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      Xi = ["pointermove", "touchmove"];

    function Qi() {
      let ii = performance.now();
      const ui = function(ii) {
          const ui = new Map,
            Ui = (Ui, ei, Ri) => {
              var Wi;
              if ("standard" === Ui.mapping) return Ui.axes.slice(0, 4);
              if (!(0, mi.b)(Ui, ii)) return [];
              const Gi = `${ei}:${Ui.id}`,
                Ii = null !== (Wi = ui.get(Gi)) && void 0 !== Wi ? Wi : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return ui.set(Gi, Ii), Ui.axes.slice(0, 4).map(((ii, ui) => {
                if (!Ii.counts[ui]) {
                  var Ui;
                  const ei = Math.abs(ii) <= Di ? null !== (Ui = Ii.sinceMs[ui]) && void 0 !== Ui ? Ui : Ri : null;
                  Ii.sinceMs[ui] = ei, Ii.counts[ui] = null !== ei && Ri - ei >= li.i
                }
                return Ii.counts[ui] ? ii : 0
              }))
            };
          return () => function(ii) {
            let ui = [];
            try {
              ui = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const Ui = performance.now();
            for (const [ei, Ri] of Array.from(ui).entries()) {
              if (!Ri) continue;
              const ui = (0, Wi.j)(Ri),
                mi = (0, Gi.f)(ui) ? (0, Ii.b)(ui) : ui,
                li = ii(mi, ei, Ui);
              if (mi.buttons.some((ii => ii.pressed)) || li.some((ii => Math.abs(ii) > Di))) return !0
            }
            return !1
          }(Ui)
        }((0, mi.f)()),
        Ui = new Set,
        Qi = new Set,
        zi = ui => {
          ii = performance.now(), ui instanceof KeyboardEvent ? "keyup" === ui.type ? ("Meta" === ui.key && Ui.clear(), Ui.delete(ui.code)) : ui.metaKey || Ui.add(ui.code) : "pointerdown" === ui.type ? Qi.add(ui.pointerId) : "pointerup" !== ui.type && "pointercancel" !== ui.type || Qi.delete(ui.pointerId)
        },
        Yi = () => {
          Ui.clear(), Qi.clear()
        };
      for (const ei of Zi) window.addEventListener(ei, zi, {
        capture: !0,
        passive: !0
      });
      const di = Xi.map((ii => (0, vi.e)(ii, zi)));
      return window.addEventListener("blur", Yi), {
        pollMsUntilIdle: () => {
          const Wi = performance.now();
          return (Ui.size > 0 || Qi.size > 0 || "visible" !== document.visibilityState || (0, Ri.f)(document.activeElement) || ui()) && (ii = Wi), Math.max(0, ii + ((0, ei.l)() ? Pi : Si) - Wi)
        },
        stop: () => {
          for (const ii of Zi) window.removeEventListener(ii, zi, {
            capture: !0
          });
          for (const ii of di) ii();
          window.removeEventListener("blur", Yi)
        }
      }
    }
  },
  13241: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi
    });
    var ei = Ui(13250),
      Ri = Ui(458),
      Wi = Ui(829);

    function mi(ii) {
      var ui, Ui;
      if ((0, Ri.C)(ii)) return !0;
      const mi = null !== (ui = null === (Ui = Wi.siteUsedData[Wi.siteUsed]) || void 0 === Ui ? void 0 : Ui.adConfig.showRewardedAds) && void 0 !== ui && ui;
      for (const Ri in ii) {
        const ui = ii[Ri];
        if (null !== ui && void 0 !== ui && ui.items)
          for (const ii in ui.items)
            if ((0, ei.i)(ui.items[ii], mi)) return !1
      }
      return !0
    }
  },
  13337: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
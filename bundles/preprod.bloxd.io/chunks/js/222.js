export const id = 222;
export const ids = [222];
export const modules = {
  12859: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => gk,
      f: () => Xk,
      i: () => Uk,
      l: () => ek,
      m: () => nk,
      p: () => Mk
    });
    Gk(68);
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(767),
      xk = Gk(3307),
      Hk = Gk(1424),
      Jk = Gk(4999),
      dk = Gk(12867),
      Zk = Gk(1322);

    function jk(kk) {
      return (0, dk.t)(kk, ck.l, dk.f, dk.h, dk.l)
    }

    function Mk(kk) {
      const mk = [];
      for (let Qk = 0; Qk < ck.l; Qk++) {
        var Gk;
        mk.push(null !== (Gk = kk[Qk]) && void 0 !== Gk ? Gk : null)
      }
      return mk
    }

    function nk(kk) {
      return kk.findIndex((kk => null !== kk))
    }

    function ek(kk) {
      let {
        closed: mk,
        closedDrawing: Gk,
        closedHighlight: Qk,
        pad: ck = !1
      } = kk;
      return hk()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: ck,
        EmoteWheelOverlayClosed: mk,
        EmoteWheelOverlayClosedDrawing: mk && Gk,
        EmoteWheelOverlayClosedHighlight: mk && Qk
      })
    }

    function Xk(kk) {
      return kk.flatMap((kk => {
        const mk = null !== kk ? (0, Jk.d)("emote", kk) : null;
        return null !== mk ? [mk] : []
      }))
    }

    function Uk(kk, mk, Gk) {
      const Qk = null !== mk ? kk[mk] : null;
      return null !== Qk ? (0, xk.j)(Qk).displayName : Gk("emotes:pickEmote")
    }

    function gk(kk) {
      let {
        slots: mk,
        highlightedSlotIdx: Gk,
        centreLabel: Qk,
        onSelect: Mk
      } = kk;
      const {
        t: nk
      } = (0, Hk.F)();
      return (0, Zk.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * dk.s + "rem",
          height: 2 * dk.s + "rem"
        },
        children: [(0, Zk.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${dk.p} ${dk.p}`,
          children: [mk.map(((kk, mk) => (0, Zk.jsx)("path", {
            d: jk(mk),
            className: hk()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: mk === Gk,
              EmoteWheelWedgeDisabled: null === kk
            }),
            onClick: mk => {
              mk.stopPropagation(), null !== kk && (null === Mk || void 0 === Mk || Mk(kk))
            },
            "aria-label": null !== kk ? (0, xk.j)(kk).displayName : nk("emotes:emptySlot")
          }, mk))), (0, Zk.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: dk.f,
            cy: dk.f,
            r: dk.l
          }), (0, Zk.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: dk.f,
            cy: dk.f,
            r: dk.h
          }), null !== Gk && (0, Zk.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: jk(Gk)
          })]
        }), mk.map(((kk, mk) => {
          const Qk = (0, dk.z)(mk, ck.l),
            xk = dk.c * Math.cos(Qk),
            Hk = dk.c * Math.sin(Qk);
          return (0, Zk.jsx)("div", {
            className: hk()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: mk === Gk,
              EmoteWheelSlotIconDisabled: null === kk
            }),
            style: {
              left: `calc(50% + ${xk}rem)`,
              top: `calc(50% + ${Hk}rem)`,
              backgroundImage: null !== kk ? `url(${(0,Jk.d)("emote",kk)})` : void 0
            },
            "aria-hidden": !0
          }, mk)
        })), (0, Zk.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: Qk
        })]
      })
    }
  },
  12857: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Sk,
      f: () => Ik,
      h: () => Tk
    });
    var Qk = Gk(68),
      hk = Gk(6946),
      ck = Gk(1355),
      xk = Gk(1905),
      Hk = Gk(27),
      Jk = Gk(6413),
      dk = Gk(3307),
      Zk = Gk(767),
      jk = Gk(2579),
      Mk = Gk(2629),
      nk = Gk(1424),
      ek = Gk(19),
      Xk = Gk(2113),
      Uk = Gk(12859),
      gk = Gk(12876),
      lk = Gk(12867),
      pk = Gk(12880),
      qk = Gk(12764),
      Ck = Gk(12884),
      Rk = Gk(4576),
      Pk = Gk(12893),
      Lk = (Gk(12928), Gk(1322));
    let ik = null;

    function Ik() {
      return null !== ik
    }

    function Tk() {
      return "pad" === ik
    }

    function vk() {
      return "inGame" === ek.b.get("gameState") && !(0, Xk.p)()
    }
    const Sk = (0, Qk.memo)((function() {
      const {
        t: kk
      } = (0, nk.F)(), {
        userContext: mk
      } = (0, ck.b)(), [Gk, ek] = (0, Qk.useState)(null), [Tk, Sk] = (0, Qk.useState)(null), uk = (0, Qk.useRef)(null), Dk = (0, Qk.useCallback)((kk => {
        uk.current = kk, Sk(kk)
      }), []), ak = (0, Qk.useRef)(0), wk = (0, Qk.useRef)(null), Ek = (0, Qk.useRef)({
        x: 0,
        y: 0
      }), Yk = (0, Qk.useRef)(null), [Ok, Kk] = (0, Qk.useState)(0), bk = (0, Qk.useMemo)((() => {
        const kk = (0, Rk.x)(mk);
        return (0, Uk.p)(kk)
      }), [mk, Ok, mk.getOwnedCosmeticPacks(), mk.dailyDrop]), {
        keptInPlace: tk,
        closedDrawing: Bk,
        closedHighlightSlotIdx: Nk,
        faceKey: Wk,
        noteOpen: Vk,
        noteClose: zk
      } = (0, Pk.f)(bk, Ik);
      (0, Mk.e)("cosmeticsUpdated", (kk => {
        kk.some((kk => kk.local && "emote" === kk.Vk)) && Kk((kk => kk + 1))
      }));
      const Ak = (0, Qk.useRef)(!1),
        yk = (0, Qk.useCallback)((function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === kk && (0, pk.g)(), Ak.current = mk, Vk(kk), Ek.current = {
            x: 0,
            y: 0
          }, Dk(null), ek(kk)
        }), [Dk, Vk]),
        Fk = (0, Qk.useCallback)((() => {
          zk(), ek(null), Dk(null), Ek.current = {
            x: 0,
            y: 0
          }
        }), [Dk, zk]),
        fk = (0, Qk.useCallback)((kk => {
          if (Date.now() < ak.current) return;
          const mk = (0, dk.j)(kk),
            Gk = !!mk.holdUntilMove,
            Qk = Gk ? 600 : Math.ceil(1e3 * mk.animation.animation_length / dk.c) + 200;
          ak.current = Date.now() + Qk, wk.current = kk, jk.gameBridge.send("playEmote", kk), jk.gameBridge.send("applyTemporaryThirdPerson", Gk ? {} : {
            durationMs: Qk
          })
        }), []);
      (0, xk.h)("requestToggleEmoteWheel", (() => {
        null === Gk ? vk() && yk("click") : Fk()
      })), (0, xk.h)("requestEmoteWheelHoldOpen", (() => {
        null === Gk && vk() && yk((0, gk.d)() ? "hold" : "click")
      })), (0, xk.h)("requestEmoteWheelPadOpen", (kk => {
        null !== Gk || !vk() || (0, qk.e)() || (0, Ck.q)() || yk("pad", kk)
      })), (0, xk.h)("requestEmoteRepeatLast", (() => {
        if (null !== Gk || !vk() || (0, qk.e)() || (0, Ck.q)()) return;
        const kk = wk.current;
        null !== kk && bk.includes(kk) ? fk(kk) : yk("pad", !0)
      }));
      const rk = () => {
        const kk = uk.current,
          mk = null !== kk ? bk[kk] : null;
        null !== mk && "pad" === Gk && Date.now() < ak.current || (Fk(), null !== mk && fk(mk))
      };
      (0, xk.h)("emoteWheelPadAim", (kk => {
        if ("pad" !== Gk) return;
        const mk = (0, lk.C)(kk, Zk.l, uk.current);
        Dk(null !== mk && null !== bk[mk] ? mk : null)
      })), (0, xk.h)("requestEmoteWheelPadCommit", (kk => {
        "pad" !== Gk || kk && Ak.current || rk()
      })), (0, xk.h)("appManagerUpdated|activeInputDevice", (kk => {
        null !== Gk && "pad" === Gk !== ("gamepad" === kk) && Fk()
      })), (0, Qk.useLayoutEffect)((() => (ik = Gk, (0, Jk.v)("emoteWheel", "pad" === Gk), Hk.l.Ij(Jk.n), () => {
        ik = null, (0, Jk.v)("emoteWheel", !1), Hk.l.Ij(Jk.n)
      })), [Gk]), (0, xk.h)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Gk && rk()
      })), (0, xk.h)("requestEmoteWheelClose", (() => {
        null !== Gk && Fk()
      })), (0, xk.h)("appManagerUpdated|gameState", (kk => {
        "inGame" !== kk && Fk()
      })), (0, xk.h)("appManagerUpdated|menuStack", (() => {
        (0, Xk.p)() && Fk()
      })), (0, xk.h)("pointerLockUpdate", (kk => {
        kk || "hold" !== Gk || Fk()
      })), (0, Qk.useEffect)((() => {
        if (null === Gk) return;
        const kk = kk => {
          "Escape" === kk.key && (kk.stopImmediatePropagation(), kk.preventDefault(), Fk())
        };
        return document.addEventListener("keydown", kk, !0), () => {
          document.removeEventListener("keydown", kk, !0)
        }
      }), [Gk, Fk]), (0, hk.e)(!0, "click" === Gk, "EmoteWheelOverlay"), (0, Qk.useEffect)((() => {
        if ("hold" === Gk) return jk.gameBridge.send("holdEmoteWheel", !0), () => {
          jk.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [Gk]), (0, Qk.useEffect)((() => {
        if ("hold" !== Gk) return;
        const kk = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          mk = lk.s * kk,
          Qk = lk.q * kk,
          hk = kk => {
            let Gk = Ek.current.x + kk.movementX,
              hk = Ek.current.y + kk.movementY;
            const ck = Math.hypot(Gk, hk);
            if (ck > mk) {
              const kk = mk / ck;
              Gk *= kk, hk *= kk
            }
            Ek.current = {
              x: Gk,
              y: hk
            }, Dk(function(kk, mk, Gk, Qk) {
              if (Math.hypot(kk, mk) < Gk) return null;
              const hk = (0, lk.v)(kk, mk, Zk.l);
              return null === Qk[hk] ? null : hk
            }(Gk, hk, Qk, bk))
          };
        return document.addEventListener("mousemove", hk), () => {
          document.removeEventListener("mousemove", hk)
        }
      }), [Gk, bk, Dk]);
      const sk = null === Gk,
        km = !sk || tk;
      if ((0, Qk.useLayoutEffect)((() => {
          var kk;
          null === (kk = Yk.current) || void 0 === kk || kk.toggleAttribute("inert", sk)
        }), [sk, km]), !km) return null;
      const mm = sk ? Nk : "hold" === Gk || "pad" === Gk ? Tk : null,
        Gm = (0, Uk.i)(bk, sk ? Nk : Tk, kk);
      return (0, Lk.jsx)("div", {
        ref: Yk,
        className: (0, Uk.l)({
          closed: sk,
          closedDrawing: Bk,
          closedHighlight: null !== Nk,
          pad: "pad" === Gk
        }),
        "aria-hidden": !!sk || void 0,
        onMouseDown: sk ? void 0 : kk => {
          kk.target === kk.currentTarget && Fk()
        },
        children: (0, Lk.jsx)(Uk.b, {
          slots: bk,
          highlightedSlotIdx: mm,
          centreLabel: Gm,
          onSelect: sk ? void 0 : kk => {
            Fk(), fk(kk)
          }
        }, Wk)
      })
    }))
  },
  12807: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => ck
    });
    var Qk = Gk(2563);
    const hk = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      ck = kk => "string" === typeof kk.icon && "" !== kk.icon && "string" === typeof kk.keycode && hk.test(kk.keycode),
      xk = kk => "Space" === kk ? "_" : Qk.i[kk]
  },
  12876: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(19);

    function hk() {
      return !Qk.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  12902: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk,
      e: () => Xk,
      f: () => ek,
      i: () => pk,
      k: () => Uk,
      n: () => lk,
      p: () => gk
    });
    var Qk = Gk(68),
      hk = Gk(4252),
      ck = Gk(27),
      xk = Gk(19),
      Hk = Gk(12910),
      Jk = Gk(12899),
      dk = Gk(932),
      Zk = Gk(4965);
    const jk = 2e3,
      Mk = 2,
      nk = 8;

    function ek(kk, mk) {
      let {
        lowPriority: Gk = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Qk = kk.map((kk => {
        const mk = new Image;
        return Gk && (mk.fetchPriority = "low"), mk.src = kk, mk.decode().catch((() => {}))
      }));
      return new Promise((kk => {
        const Gk = setTimeout((() => {
          kk("timed out")
        }), mk);
        Promise.all(Qk).then((() => {
          clearTimeout(Gk), kk("decoded")
        }))
      }))
    }

    function Xk(kk) {
      let mk = 0,
        Gk = 0;
      const Qk = () => {
        mk++, mk > Mk ? kk() : Gk = requestAnimationFrame(Qk)
      };
      return Gk = requestAnimationFrame(Qk), () => {
        cancelAnimationFrame(Gk)
      }
    }

    function Uk(kk) {
      let mk = () => {};
      const Gk = () => {
        mk = (0, dk.h)((mk => {
          mk.timeRemaining() < nk ? Gk() : kk()
        }))
      };
      return Gk(), () => {
        mk()
      }
    }

    function gk(kk, mk) {
      let Gk = () => {},
        Qk = null;
      const hk = () => {
        Gk = kk((() => {
          const kk = (0, Zk.f)();
          null !== kk ? (Qk = kk, mk(kk)) : Gk = (0, Zk.r)(hk)
        }))
      };
      return hk(), () => {
        var kk;
        Gk(), null === (kk = Qk) || void 0 === kk || kk()
      }
    }

    function lk(kk, mk) {
      return gk((mk => function(kk, mk) {
        let Gk, Qk = !1,
          hk = () => {};
        const ck = () => {
          if (Qk) return;
          const xk = kk.pollMsUntilIdle();
          xk > 0 ? Gk = setTimeout(ck, xk) : hk = (0, dk.h)((Gk => {
            Qk || (Gk.timeRemaining() < nk || kk.pollMsUntilIdle() > 0 ? ck() : mk())
          }))
        };
        return ck(), () => {
          Qk = !0, clearTimeout(Gk), hk()
        }
      }(kk, mk)), mk)
    }

    function pk(kk, mk) {
      let {
        drawsOnShow: Gk = !1,
        keepsWatching: dk = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zk = Gk || dk,
        jk = (0, hk.j)(),
        [Mk, nk] = (0, Qk.useState)((() => jk.shown || !Zk && xk.b.get("isAppSkipped"))),
        [ek, Uk] = (0, Qk.useState)(!1);
      return (0, Qk.useEffect)((() => {
        if (Mk) return;
        let Gk, Qk = !1,
          hk = () => {},
          ek = performance.now(),
          gk = () => {},
          pk = !Zk,
          qk = null,
          Ck = null,
          Rk = !1,
          Pk = null,
          Lk = () => {};
        const ik = () => {
            var kk;
            Lk(), null === (kk = Pk) || void 0 === kk || kk.stop(), Pk = null
          },
          Ik = mk => {
            Qk || (Qk = !0, ik(), nk(!0), (0, Hk.I)(kk, mk, performance.now() - ek))
          },
          Tk = Zk ? () => {} : jk.whenShown((() => {
            Ik("cut short as the in-game UI showed")
          })),
          vk = ck.l.subscribe("appManagerUpdated|isAppSkipped", (mk => {
            if (mk && pk && dk && null !== Ck) Gk = Ck, pk = !1, Rk = !0, hk(), hk = () => {}, ik(), Lk = () => {}, Uk(!0), qk = Gk, (0, Hk.I)(kk, "paused by a full-screen prompt", performance.now() - ek);
            else if (mk && pk) Ik("cut short by a full-screen prompt");
            else if (!mk && null !== qk) {
              const kk = qk;
              qk = null, kk()
            }
            var Gk
          }));
        return pk && xk.b.get("isAppSkipped") && Ik("cut short by a full-screen prompt"), Qk || mk({
          over: () => Qk,
          paused: () => Rk,
          afterFrames: kk => {
            Rk || (hk = Xk((() => {
              Qk || Rk || kk()
            })))
          },
          whenShown: kk => {
            const mk = () => {
              Qk || (pk = !0, Rk ? (Rk = !1, kk(), Uk(!1)) : (ek = performance.now(), kk()))
            };
            dk && (Ck = mk), gk = jk.whenShown((() => {
              xk.b.get("isAppSkipped") ? qk = mk : mk()
            }))
          },
          whenIdle: kk => {
            Rk || (Lk = lk(Pk ??= (0, Jk.e)(), (mk => {
              Qk || Rk ? mk() : kk(mk)
            })))
          },
          after: (kk, mk) => {
            Gk = setTimeout((() => {
              Qk || mk()
            }), kk)
          },
          finish: Ik
        }), () => {
          Qk = !0, clearTimeout(Gk), hk(), ik(), Tk(), gk(), ck.l.unsubscribe(vk)
        }
      }), []), !Mk && !ek
    }
  },
  12867: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Mk,
      C: () => nk,
      c: () => ck,
      f: () => Hk,
      h: () => dk,
      l: () => Jk,
      p: () => xk,
      q: () => hk,
      s: () => Qk,
      t: () => ek,
      v: () => jk,
      z: () => Zk
    });
    const Qk = 14,
      hk = 6,
      ck = (Qk + hk) / 2,
      xk = 200,
      Hk = xk / 2,
      Jk = xk / 2 - 1,
      dk = hk / Qk * (xk / 2),
      Zk = (kk, mk) => -Math.PI / 2 + 2 * kk * Math.PI / mk,
      jk = (kk, mk, Gk) => {
        const Qk = 2 * Math.PI / Gk;
        return (Math.round((Math.atan2(mk, kk) + Math.PI / 2) / Qk) % Gk + Gk) % Gk
      },
      Mk = .5,
      nk = (kk, mk, Gk) => Math.hypot(kk.x, kk.y) < Mk ? Gk : jk(kk.x, kk.y, mk),
      ek = (kk, mk, Gk, Qk, hk) => {
        const ck = Math.PI / mk,
          xk = Zk(kk, mk),
          Hk = xk - ck,
          Jk = xk + ck,
          dk = (kk, mk) => `${Gk+kk*Math.cos(mk)} ${Gk+kk*Math.sin(mk)}`;
        return [`M ${dk(Qk,Hk)}`, `L ${dk(hk,Hk)}`, `A ${hk} ${hk} 0 0 1 ${dk(hk,Jk)}`, `L ${dk(Qk,Jk)}`, `A ${Qk} ${Qk} 0 0 0 ${dk(Qk,Hk)}`, "Z"].join(" ")
      }
  },
  12893: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => jk,
      e: () => nk,
      f: () => ek
    });
    var Qk = Gk(68),
      hk = Gk(19),
      ck = Gk(12899),
      xk = Gk(12902),
      Hk = Gk(4965),
      Jk = Gk(12859),
      dk = Gk(12910),
      Zk = Gk(1612);
    const jk = 150,
      Mk = 1e3;

    function nk() {
      const kk = (0, Zk.q)("wheelClosedDraw");
      return "zero" === kk || "off" === kk ? kk : "nearZero"
    }

    function ek(kk, mk) {
      const [Gk, Zk] = (0, Qk.useState)(!1), [ek, Xk] = (0, Qk.useState)(!1), [Uk, gk] = (0, Qk.useState)(null), [lk, pk] = (0, Qk.useState)(0), qk = (0, Qk.useRef)(null), Ck = (0, Qk.useRef)(kk);
      Ck.current = kk;
      const Rk = (0, Qk.useRef)(mk);
      Rk.current = mk;
      const Pk = (0, Qk.useRef)(!1),
        Lk = (0, Qk.useCallback)((() => {
          Pk.current && (Pk.current = !1, (0, dk.l)(Ck.current))
        }), []);
      (0, Qk.useEffect)((() => Lk), [Lk]);
      const ik = (0, Qk.useCallback)((kk => {
        const mk = qk.current;
        Pk.current = !0, (0, dk.v)(kk, Ck.current, null !== mk), null !== mk && (mk(), pk((kk => kk + 1))), Zk(!0)
      }), []);
      return (0, Qk.useEffect)((() => {
        const kk = nk();
        if ("off" === kk) return void(0, dk.h)();
        const mk = "nearZero" === kk,
          Gk = mk ? "closed draw" : "closed raster at opacity 0",
          Qk = (0, ck.e)(),
          ek = performance.now();
        let Uk, lk = !1,
          pk = () => {},
          Pk = () => {};
        const Lk = () => {
            pk(), Pk(), clearTimeout(Uk)
          },
          ik = kk => {
            lk = !0, Qk.stop(), (0, dk.o)(kk, performance.now() - ek, mk ? .004 : 0)
          },
          Ik = kk => {
            pk = (0, xk.n)(Qk, (mk => {
              if (Rk.current() || hk.b.get("isAppSkipped")) return mk(), void(Uk = setTimeout((() => {
                Ik(kk)
              }), Mk));
              kk(mk)
            }))
          },
          Tk = () => {
            Ik((kk => {
              if ((0, Hk.l)("emote wheel highlight")) return kk(), void ik("its highlight drawn in the join's waits");
              const Qk = (0, Jk.m)(Ck.current);
              if (Qk < 0) return kk(), void ik("with no emote to highlight");
              const hk = () => {
                qk.current = null, gk(null), Xk(!1)
              };
              qk.current = () => {
                Lk(), hk(), Tk()
              }, Xk(mk), gk(Qk);
              const ck = (0, Hk.n)("emote wheel highlight");
              Pk = (0, xk.e)((() => {
                Uk = setTimeout((() => {
                  hk(), (0, dk.r)(Gk, Ck.current), mk && ck(), kk(), ik("with its highlight")
                }), jk)
              }))
            }))
          };
        return Ik((kk => {
          Zk(!0), Xk(mk);
          const Qk = (0, Hk.n)("emote wheel closed");
          Pk = (0, xk.e)((() => {
            Xk(!1), (0, dk.r)(Gk, Ck.current), mk && Qk(), kk(), (0, Hk.l)("emote wheel highlight") ? ik("its highlight drawn in the join's waits") : (0, xk.f)((0, Jk.f)(Ck.current), xk.d).then((() => {
              lk || Tk()
            }))
          }))
        })), () => {
          lk = !0, Lk(), Qk.stop(), qk.current = null
        }
      }), []), {
        keptInPlace: Gk,
        closedDrawing: ek,
        closedHighlightSlotIdx: Uk,
        faceKey: lk,
        noteOpen: ik,
        noteClose: Lk
      }
    }
  },
  12952: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk
    });
    var Qk = Gk(68),
      hk = Gk(12837),
      ck = Gk(4249);

    function xk() {
      const kk = (0, ck.n)("shopInfo"),
        [, mk] = (0, Qk.useState)((() => (0, hk.b)(kk)));
      return (0, ck.k)("shopInfo", (kk => {
        mk((0, hk.b)(kk))
      })), !(0, hk.b)(kk)
    }
  },
  12805: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      d: () => xk,
      h: () => Hk,
      i: () => hk
    });
    var Qk = Gk(12807);
    const hk = kk => {
        const mk = [];
        kk.holdingGun && mk.push({
          kind: "reload"
        }), kk.touchscreenActionButton && mk.push({
          kind: "touchButton",
          label: kk.touchscreenActionButton
        });
        for (const ck of null !== (Gk = null === (hk = kk.customButtons) || void 0 === hk ? void 0 : hk.filter(Qk.h)) && void 0 !== Gk ? Gk : []) {
          var Gk, hk;
          mk.push({
            kind: "customButton",
            id: ck.id,
            icon: ck.icon,
            description: ck.description
          })
        }
        return mk
      },
      ck = kk => kk.length >= 2,
      xk = kk => "specialAction" !== kk.kind,
      Hk = (kk, mk) => {
        if (null === kk || null === mk) return kk === mk;
        if (kk.kind !== mk.kind) return !1;
        switch (kk.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return kk.action === mk.action;
          case "customButton":
            return kk.id === mk.id && kk.icon === mk.icon;
          case "touchButton":
            return kk.label === mk.label
        }
      }
  },
  12798: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      f: () => nk,
      g: () => jk,
      i: () => ek
    });
    var Qk = Gk(68),
      hk = Gk(27),
      ck = Gk(1905),
      xk = Gk(12805),
      Hk = Gk(12812);
    let Jk = null;
    const dk = () => Jk,
      Zk = kk => {
        (0, xk.h)(Jk, kk) || (Jk = kk, hk.l.Ij(Hk.g, Jk))
      },
      jk = () => {
        const [kk, mk] = (0, Qk.useState)(dk);
        return (0, ck.h)(Hk.g, mk), kk
      };
    let Mk = !1;
    const nk = kk => {
        kk !== Mk && (Mk = kk, hk.l.Ij(Hk.i, kk))
      },
      ek = () => {
        const [kk, mk] = (0, Qk.useState)(Mk);
        return (0, ck.h)(Hk.i, mk), kk
      }
  },
  12812: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => Qk,
      i: () => hk,
      j: () => Hk,
      k: () => Jk,
      n: () => dk,
      q: () => xk
    });
    const Qk = "controllerActionHintChanged",
      hk = "controllerActionWheelHintChanged",
      ck = "controllerOpenChat",
      xk = "controllerSneakToggledChanged",
      Hk = "controllerAttackLatchedChanged",
      Jk = "controllerDropStackHoldChanged",
      dk = "controllerPickBlockHintChanged"
  },
  12747: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      g: () => ck,
      k: () => Jk,
      n: () => Hk
    });
    var Qk = Gk(1905),
      hk = Gk(1849);
    const ck = "controllerInventoryCursorChanged",
      xk = {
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
      Hk = () => {
        var kk, mk;
        return (0, Qk.k)(ck, null !== (kk = null === (mk = (0, hk.f)()) || void 0 === mk ? void 0 : mk.getInventoryCursorState()) && void 0 !== kk ? kk : xk)
      },
      Jk = () => {
        var kk, mk;
        return null !== (kk = null === (mk = (0, hk.f)()) || void 0 === mk ? void 0 : mk.isPadSteppingSlots()) && void 0 !== kk && kk
      }
  },
  12740: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      g: () => Hk,
      k: () => Jk,
      m: () => xk,
      p: () => ck,
      r: () => Zk,
      t: () => jk
    });
    let Qk = null;
    const hk = new Set,
      ck = kk => (Qk = kk, () => {
        if (Qk === kk) {
          Qk = null;
          for (const kk of hk) kk()
        }
      }),
      xk = kk => (hk.add(kk), () => {
        hk.delete(kk)
      }),
      Hk = () => Qk,
      Jk = () => null !== Qk;
    let dk = null;
    const Zk = kk => {
        dk = kk
      },
      jk = () => {
        const kk = dk;
        return dk = null, kk
      },
      Mk = (kk, mk) => {
        var Gk, Qk;
        return null !== (Gk = null !== (Qk = kk.find((kk => kk.element === mk))) && void 0 !== Qk ? Qk : kk.find((kk => kk.element.contains(mk)))) && void 0 !== Gk ? Gk : null
      }
  },
  12749: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      f: () => xk
    });
    var Qk = Gk(68);
    const hk = new WeakMap,
      ck = kk => {
        var mk, Gk;
        return null !== (mk = null === (Gk = hk.get(kk)) || void 0 === Gk ? void 0 : Gk.current) && void 0 !== mk ? mk : null
      },
      xk = (kk, mk) => {
        const Gk = (0, Qk.useRef)(mk);
        Gk.current = mk;
        const ck = (0, Qk.useRef)(null);
        (0, Qk.useEffect)((() => {
          const mk = kk.current,
            Qk = ck.current;
          mk !== Qk && (Qk && hk.get(Qk) === Gk && hk.delete(Qk), ck.current = mk, mk && hk.set(mk, Gk))
        })), (0, Qk.useEffect)((() => () => {
          const kk = ck.current;
          kk && hk.get(kk) === Gk && hk.delete(kk), ck.current = null
        }), [])
      }
  },
  12936: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => Jk,
      k: () => Hk
    });
    Gk(27);
    var Qk = Gk(2573),
      hk = Gk(1849),
      ck = Gk(1830);
    const xk = kk => {
        var mk, Gk;
        return (0, ck.j)() && null !== (mk = null === (Gk = (0, hk.f)()) || void 0 === Gk ? void 0 : Gk.getGlyphForNoaAction(kk)) && void 0 !== mk ? mk : null
      },
      Hk = "controllerGlyph:",
      Jk = kk => kk.startsWith(Hk);
    ck.b, Qk.i, Qk.e
  },
  12206: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      d: () => Jk,
      e: () => ck
    });
    const Qk = (kk, mk) => {
        var Gk, Qk;
        return null !== (Gk = kk && (null === (Qk = Object.getOwnPropertyDescriptor(kk, mk)) || void 0 === Qk ? void 0 : Qk.get)) && void 0 !== Gk ? Gk : null
      },
      hk = kk => {
        const mk = kk.vendorName;
        return "string" === typeof mk ? mk : void 0
      },
      ck = kk => {
        const mk = kk;
        return {
          index: mk.index,
          id: mk.id,
          connected: mk.connected,
          mapping: mk.mapping,
          buttons: Array.from(mk.buttons, (kk => ({
            pressed: kk.pressed,
            value: kk.value
          }))),
          axes: Array.from(mk.axes),
          vendorName: hk(kk)
        }
      },
      xk = ((kk, mk) => {
        const Gk = Qk(kk, "index"),
          ck = Qk(kk, "id"),
          xk = Qk(kk, "connected"),
          Hk = Qk(kk, "mapping"),
          Jk = Qk(kk, "buttons"),
          dk = Qk(kk, "axes"),
          Zk = Qk(mk, "pressed"),
          jk = Qk(mk, "value");
        return Gk && ck && xk && Hk && Jk && dk && Zk && jk ? kk => {
          const mk = Jk.call(kk),
            Qk = dk.call(kk),
            Mk = {
              index: Number(Gk.call(kk)),
              id: String(ck.call(kk)),
              connected: !0 === xk.call(kk),
              mapping: String(Hk.call(kk)),
              buttons: [],
              axes: [],
              vendorName: hk(kk)
            };
          for (let Gk = 0; Gk < mk.length; Gk++) Mk.buttons.push({
            pressed: !0 === Zk.call(mk[Gk]),
            value: Number(jk.call(mk[Gk]))
          });
          for (let Gk = 0; Gk < Qk.length; Gk++) Mk.axes.push(Number(Qk[Gk]));
          return Mk
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Hk = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      Jk = () => Hk ? Hk.call(navigator) : []
  },
  12203: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      e: () => Qk,
      h: () => ck,
      j: () => hk
    });
    const Qk = {
        min: .1,
        max: .3
      },
      hk = 1e3,
      ck = 100;
    class xk {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(kk, mk) {
        const Gk = null === this.lastMs ? 0 : Math.min(Math.max(0, mk - this.lastMs), ck);
        this.lastMs = mk;
        const xk = Math.hypot(kk.x, kk.y);
        if (xk >= Qk.max) return this.anchor = null, void(this.returning = !0);
        xk >= Qk.min || (this.returning = !1);
        const Hk = this.anchor;
        if (!Hk || Math.hypot(kk.x - Hk.x, kk.y - Hk.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: kk.x,
          y: kk.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Gk, this.steadyMs < hk) return;
        const Jk = Math.max(xk, Math.hypot(Hk.x, Hk.y));
        Jk < Qk.min ? this.deadzone = 0 : this.returning && (this.deadzone = Jk + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(kk) {
        return Math.hypot(kk.x, kk.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : kk
      }
    }
  },
  12208: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    const Qk = kk => ({
        pressed: kk,
        value: kk ? 1 : 0
      }),
      hk = kk => {
        const mk = mk => {
            var Gk;
            return null !== (Gk = kk.buttons[mk]) && void 0 !== Gk ? Gk : Qk(!1)
          },
          Gk = mk => {
            var Gk;
            return null !== (Gk = kk.axes[mk]) && void 0 !== Gk ? Gk : 0
          },
          hk = kk.axes.length > 9,
          ck = hk ? (kk => {
            const mk = 0 !== kk;
            return {
              up: mk && (kk >= -1 && kk < -.7 || kk >= .95 && kk <= 1),
              right: mk && kk >= -.75 && kk < -.1,
              down: mk && kk >= -.2 && kk < .45,
              left: mk && kk >= .4 && kk <= 1
            }
          })(Gk(9)) : {
            up: Gk(5) < -.5,
            down: Gk(5) > .5,
            left: Gk(4) < -.5,
            right: Gk(4) > .5
          };
        return {
          ...kk,
          mapping: "standard",
          buttons: [mk(1), mk(2), mk(0), mk(3), mk(4), mk(5), mk(6), mk(7), mk(8), mk(9), mk(10), mk(11), Qk(ck.up), Qk(ck.down), Qk(ck.left), Qk(ck.right), mk(12)],
          axes: [Gk(0), Gk(1), Gk(2), Gk(hk ? 5 : 3)]
        }
      }
  },
  12884: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => xk,
      k: () => ck,
      n: () => Qk,
      p: () => Hk,
      q: () => dk,
      u: () => Zk
    });
    const Qk = "controllerActionWheelOpen",
      hk = "controllerActionWheelAim",
      ck = "controllerActionWheelCommit",
      xk = "controllerActionWheelClose",
      Hk = "controllerActionWheelPick";
    let Jk = !1;
    const dk = () => Jk,
      Zk = kk => {
        Jk = kk
      }
  },
  12880: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      g: () => hk
    });
    let Qk = 0;
    const hk = () => {
        Qk++
      },
      ck = () => Qk
  },
  12764: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk,
      h: () => hk,
      i: () => xk,
      m: () => ck,
      n: () => Qk,
      r: () => dk
    });
    const Qk = "controllerQuickChatWheelOpen",
      hk = "controllerQuickChatWheelAim",
      ck = "controllerQuickChatWheelCommit",
      xk = "controllerQuickChatWheelClose";
    let Hk = !1;
    const Jk = () => Hk,
      dk = kk => {
        Hk = kk
      }
  },
  12923: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(mk * kk.length))]
    }

    function hk(kk) {
      return kk.toFixed(1)
    }
    Gk.d(mk, {
      c: () => hk,
      d: () => Qk
    })
  },
  12910: (kk, mk, Gk) => {
    Gk.d(mk, {
      C: () => lk,
      F: () => pk,
      I: () => ek,
      M: () => Sk,
      O: () => nk,
      b: () => Uk,
      d: () => Xk,
      h: () => qk,
      l: () => Ek,
      o: () => gk,
      r: () => Dk,
      v: () => wk,
      y: () => Lk
    });
    var Qk = Gk(27),
      hk = Gk(12919),
      ck = Gk(12923),
      xk = Gk(1612);
    const Hk = 40;
    let Jk = !1,
      dk = null,
      Zk = null,
      jk = 0;

    function Mk() {
      let kk = 0;
      return mk => {
        kk >= Hk || (kk++, (0, xk.m)("frame", `${mk} at ${(0,ck.c)(performance.now())} ms${kk===Hk?" (last of these lines)":""}`))
      }
    }

    function nk() {
      if (jk = 0, Jk) return;
      Jk = !0, document.hidden && (dk = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (dk = performance.now(), Zk = null) : Zk = performance.now()
      }));
      const kk = Mk();
      Qk.l.subscribe("cameraZoomSet", (mk => {
        0 === jk && mk > 0 ? kk(`zoom left first person (to ${mk.toFixed(1)})`) : jk > 0 && 0 === mk && kk("zoom back to first person"), jk = mk
      }));
      const mk = Mk(),
        Gk = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [hk, ck] of Object.entries(Gk)) Qk.l.subscribe(hk, (() => {
        mk(`emote wheel asked for (${ck})`)
      }))
    }

    function ek(kk, mk, Gk) {
      (0, xk.u)("frame") && (0, xk.m)("frame", `${kk} prewarm ${mk} after ${Math.round(Gk)} ms, at ${(0,ck.c)(performance.now())} ms`)
    }

    function Xk(kk, mk) {
      (0, xk.u)("frame") && (0, xk.m)("frame", `chat effect prewarm scope ${kk}, worn in the room: [${mk.join(", ")}], at ${(0,ck.c)(performance.now())} ms`)
    }

    function Uk(kk, mk, Gk) {
      if ((0, xk.u)("frame")) {
        const Qk = "menu" === Gk ? "for the menu's tiles" : "for a player present";
        (0, xk.m)("frame", `chat effect prewarm drew ${kk} ${Qk} after ${Math.round(mk)} ms, at ${(0,ck.c)(performance.now())} ms`)
      }
    }

    function gk(kk, mk, Gk) {
      (0, xk.u)("frame") && (0, xk.m)("frame", `emote wheel drawn closed (opacity ${Gk}) ${kk} after ${Math.round(mk)} ms, at ${(0,ck.c)(performance.now())} ms`)
    }

    function lk(kk, mk, Gk) {
      (0, xk.u)("frame") && (0, xk.m)("frame", `join wait prewarm ${kk} ${mk} after ${Math.round(Gk)} ms, at ${(0,ck.c)(performance.now())} ms`)
    }

    function pk(kk) {
      (0, xk.u)("frame") && (0, xk.m)("frame", `join wait prewarm off (${kk}), at ${(0,ck.c)(performance.now())} ms`)
    }

    function qk() {
      (0, xk.u)("frame") && (0, xk.m)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ck.c)(performance.now())} ms`)
    }
    const Ck = 1e3,
      Rk = 5e3,
      Pk = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function Lk(kk) {
      var mk;
      Pk.watching && (Pk.frames++, Pk.longestMs = Math.max(Pk.longestMs, kk), null !== (mk = Tk) && void 0 !== mk && mk.tailOver && ak())
    }
    let ik = "unknown",
      Ik = null,
      Tk = null,
      vk = 0;

    function Sk(kk) {
      ik = kk
    }

    function uk(kk) {
      return kk.join(",")
    }

    function Dk(kk, mk) {
      Ik = {
        atMs: performance.now(),
        by: kk,
        slots: uk(mk)
      }
    }

    function ak() {
      var kk;
      const mk = Tk;
      if (null === mk) return;
      Tk = null, null !== mk.timer && clearTimeout(mk.timer);
      const {
        longestMs: Gk,
        frames: Qk
      } = Pk;
      Pk.watching = !1;
      const hk = performance.now(),
        Jk = null !== (kk = mk.closedMs) && void 0 !== kk ? kk : hk,
        dk = `to ${Math.round(hk-Jk)} ms after its close ${Math.round(Jk-mk.openedMs)} ms in`,
        Zk = 0 === Qk ? "no drawn frames counted" : `longest frame ${(0,ck.c)(Gk)} ms of ${Qk}`;
      vk++, (0, xk.m)("frame", `${mk.text}; ${Zk} ${dk}${vk===Hk?" (last of these lines)":""}`)
    }

    function wk(kk, mk, Gk) {
      if (null !== Tk && null === Tk.closedMs) return;
      if (ak(), !(0, xk.u)("frame") || vk >= Hk) return;
      const Qk = performance.now(),
        Jk = (0, hk.c)(),
        jk = [`emote wheel opened (${kk}) at ${(0,ck.c)(Qk)} ms`];
      null === Ik ? jk.push("never drawn before", null === Jk ? "no render loss" : "a render loss before") : jk.push(`last drawn ${Math.round(Qk-Ik.atMs)} ms before (${Ik.by})`, Ik.slots === uk(mk) ? "slots same" : "slots changed", null !== Jk && Jk >= Ik.atMs ? "a render loss since" : "no render loss since"), jk.push(Gk ? "face drawn afresh" : "face same", function(kk) {
        return null === dk ? "page not hidden since the frame topic started" : null === Zk ? `page hidden ${Math.round(kk-dk)} ms before, not shown since` : `page last hidden ${Math.round(kk-dk)} ms before (for ${Math.round(Zk-dk)} ms)`
      }(Qk), `backend ${ik}`), Tk = {
        openedMs: Qk,
        closedMs: null,
        tailOver: !1,
        text: jk.join(", "),
        timer: null
      }, Pk.longestMs = 0, Pk.frames = 0, Pk.watching = !0
    }

    function Ek(kk) {
      Dk("open", kk);
      const mk = Tk;
      null !== mk && null === mk.closedMs && (mk.closedMs = performance.now(), mk.timer = setTimeout((() => {
        mk.tailOver = !0, mk.timer = setTimeout(ak, Rk)
      }), Ck))
    }
  },
  12899: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Uk
    });
    var Qk = Gk(1542),
      hk = Gk(2308),
      ck = Gk(12206),
      xk = Gk(1852),
      Hk = Gk(12203),
      Jk = Gk(1865),
      dk = Gk(12208),
      Zk = Gk(1181);
    const jk = 2e3,
      Mk = 300,
      nk = .25,
      ek = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      Xk = ["pointermove", "touchmove"];

    function Uk() {
      let kk = performance.now();
      const mk = function(kk) {
          const mk = new Map,
            Gk = (Gk, Qk, hk) => {
              var ck;
              if ("standard" === Gk.mapping) return Gk.axes.slice(0, 4);
              if (!(0, xk.c)(Gk, kk)) return [];
              const Jk = `${Qk}:${Gk.id}`,
                dk = null !== (ck = mk.get(Jk)) && void 0 !== ck ? ck : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return mk.set(Jk, dk), Gk.axes.slice(0, 4).map(((kk, mk) => {
                if (!dk.counts[mk]) {
                  var Gk;
                  const Qk = Math.abs(kk) <= nk ? null !== (Gk = dk.sinceMs[mk]) && void 0 !== Gk ? Gk : hk : null;
                  dk.sinceMs[mk] = Qk, dk.counts[mk] = null !== Qk && hk - Qk >= Hk.j
                }
                return dk.counts[mk] ? kk : 0
              }))
            };
          return () => function(kk) {
            let mk = [];
            try {
              mk = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const Gk = performance.now();
            for (const [Qk, hk] of Array.from(mk).entries()) {
              if (!hk) continue;
              const mk = (0, ck.e)(hk),
                xk = (0, Jk.g)(mk) ? (0, dk.b)(mk) : mk,
                Hk = kk(xk, Qk, Gk);
              if (xk.buttons.some((kk => kk.pressed)) || Hk.some((kk => Math.abs(kk) > nk))) return !0
            }
            return !1
          }(Gk)
        }((0, xk.d)()),
        Gk = new Set,
        Uk = new Set,
        gk = mk => {
          kk = performance.now(), mk instanceof KeyboardEvent ? "keyup" === mk.type ? ("Meta" === mk.key && Gk.clear(), Gk.delete(mk.code)) : mk.metaKey || Gk.add(mk.code) : "pointerdown" === mk.type ? Uk.add(mk.pointerId) : "pointerup" !== mk.type && "pointercancel" !== mk.type || Uk.delete(mk.pointerId)
        },
        lk = () => {
          Gk.clear(), Uk.clear()
        };
      for (const Qk of ek) window.addEventListener(Qk, gk, {
        capture: !0,
        passive: !0
      });
      const pk = Xk.map((kk => (0, Zk.d)(kk, gk)));
      return window.addEventListener("blur", lk), {
        pollMsUntilIdle: () => {
          const ck = performance.now();
          return (Gk.size > 0 || Uk.size > 0 || "visible" !== document.visibilityState || (0, hk.f)(document.activeElement) || mk()) && (kk = ck), Math.max(0, kk + ((0, Qk.p)() ? Mk : jk) - ck)
        },
        stop: () => {
          for (const kk of ek) window.removeEventListener(kk, gk, {
            capture: !0
          });
          for (const kk of pk) kk();
          window.removeEventListener("blur", lk)
        }
      }
    }
  },
  12837: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk
    });
    var Qk = Gk(12840),
      hk = Gk(745),
      ck = Gk(822);

    function xk(kk) {
      var mk, Gk;
      if ((0, hk.F)(kk)) return !0;
      const xk = null !== (mk = null === (Gk = ck.siteUsedData[ck.siteUsed]) || void 0 === Gk ? void 0 : Gk.adConfig.showRewardedAds) && void 0 !== mk && mk;
      for (const hk in kk) {
        const mk = kk[hk];
        if (null !== mk && void 0 !== mk && mk.items)
          for (const kk in mk.items)
            if ((0, Qk.i)(mk.items[kk], xk)) return !1
      }
      return !0
    }
  },
  12928: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
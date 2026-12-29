export const id = 228;
export const ids = [228];
export const modules = {
  13528: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Xh,
      h: () => th,
      l: () => fh,
      m: () => Hh,
      p: () => Th,
      t: () => Wh
    });
    Bh(52);
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(747),
      Oh = Bh(3645),
      vh = Bh(1467),
      Zh = Bh(5596),
      Rh = Bh(13536),
      nh = Bh(1364);

    function oh(hh) {
      return (0, Rh.A)(hh, kh.p, Rh.i, Rh.m, Rh.o)
    }

    function Wh(hh) {
      const bh = [];
      for (let xh = 0; xh < kh.p; xh++) {
        var Bh;
        bh.push(null !== (Bh = hh[xh]) && void 0 !== Bh ? Bh : null)
      }
      return bh
    }

    function Th(hh) {
      return hh.findIndex((hh => null !== hh))
    }

    function Hh(hh) {
      let {
        closed: bh,
        closedDrawing: Bh,
        closedHighlight: xh,
        pad: kh = !1
      } = hh;
      return Vh()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: kh,
        EmoteWheelOverlayClosed: bh,
        EmoteWheelOverlayClosedDrawing: bh && Bh,
        EmoteWheelOverlayClosedHighlight: bh && xh
      })
    }

    function th(hh) {
      return hh.flatMap((hh => {
        const bh = null !== hh ? (0, Zh.d)("emote", hh) : null;
        return null !== bh ? [bh] : []
      }))
    }

    function fh(hh, bh, Bh) {
      const xh = null !== bh ? hh[bh] : null;
      return null !== xh ? (0, Oh.h)(xh).displayName : Bh("emotes:pickEmote")
    }

    function Xh(hh) {
      let {
        slots: bh,
        highlightedSlotIdx: Bh,
        centreLabel: xh,
        onSelect: Wh
      } = hh;
      const {
        t: Th
      } = (0, vh.D)();
      return (0, nh.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * Rh.w + "rem",
          height: 2 * Rh.w + "rem"
        },
        children: [(0, nh.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${Rh.q} ${Rh.q}`,
          children: [bh.map(((hh, bh) => (0, nh.jsx)("path", {
            d: oh(bh),
            "data-click-sound": Wh && null !== hh ? "on" : void 0,
            className: Vh()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: bh === Bh,
              EmoteWheelWedgeDisabled: null === hh
            }),
            onClick: bh => {
              bh.stopPropagation(), null !== hh && (null === Wh || void 0 === Wh || Wh(hh))
            },
            "aria-label": null !== hh ? (0, Oh.h)(hh).displayName : Th("emotes:emptySlot")
          }, bh))), (0, nh.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: Rh.i,
            cy: Rh.i,
            r: Rh.o
          }), (0, nh.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: Rh.i,
            cy: Rh.i,
            r: Rh.m
          }), null !== Bh && (0, nh.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: oh(Bh)
          })]
        }), bh.map(((hh, bh) => {
          const xh = (0, Rh.H)(bh, kh.p),
            Oh = Rh.e * Math.cos(xh),
            vh = Rh.e * Math.sin(xh);
          return (0, nh.jsx)("div", {
            className: Vh()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: bh === Bh,
              EmoteWheelSlotIconDisabled: null === hh
            }),
            style: {
              left: `calc(50% + ${Oh}rem)`,
              top: `calc(50% + ${vh}rem)`,
              backgroundImage: null !== hh ? `url(${(0,Zh.d)("emote",hh)})` : void 0
            },
            "aria-hidden": !0
          }, bh)
        })), (0, nh.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: xh
        })]
      })
    }
  },
  13525: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Ih,
      g: () => Lh,
      k: () => ph
    });
    var xh = Bh(52),
      Vh = Bh(7492),
      kh = Bh(1388),
      Oh = Bh(1910),
      vh = Bh(23),
      Zh = Bh(6928),
      Rh = Bh(3645),
      nh = Bh(747),
      oh = Bh(2639),
      Wh = Bh(2706),
      Th = Bh(1467),
      Hh = Bh(19),
      th = Bh(2129),
      fh = Bh(13528),
      Xh = Bh(13542),
      Kh = Bh(13536),
      mh = Bh(13544),
      wh = Bh(13438),
      lh = Bh(13553),
      Ch = Bh(5219),
      ih = Bh(13561),
      Yh = (Bh(13595), Bh(1364));
    let Qh = null;

    function Lh() {
      return null !== Qh
    }

    function ph() {
      return "pad" === Qh
    }

    function dh() {
      return "inGame" === Hh.d.get("gameState") && !(0, th.t)()
    }
    const Ih = (0, xh.memo)((function() {
      const {
        t: hh
      } = (0, Th.D)(), {
        userContext: bh
      } = (0, kh.e)(), [Bh, Hh] = (0, xh.useState)(null), [ph, Ih] = (0, xh.useState)(null), Jh = (0, xh.useRef)(null), Sh = (0, xh.useCallback)((hh => {
        Jh.current = hh, Ih(hh)
      }), []), ah = (0, xh.useRef)(0), Nh = (0, xh.useRef)(null), gh = (0, xh.useRef)({
        x: 0,
        y: 0
      }), Fh = (0, xh.useRef)(null), [sh, qh] = (0, xh.useState)(0), zh = (0, xh.useMemo)((() => {
        const hh = (0, Ch.x)(bh);
        return (0, fh.t)(hh)
      }), [bh, sh, bh.getOwnedCosmeticPacks(), bh.dailyDrop]), {
        keptInPlace: ch,
        closedDrawing: Dh,
        closedHighlightSlotIdx: jh,
        faceKey: eh,
        noteOpen: Gh,
        noteClose: yh
      } = (0, ih.i)(zh, Lh);
      (0, Wh.e)("cosmeticsUpdated", (hh => {
        hh.some((hh => hh.local && "emote" === hh.RV)) && qh((hh => hh + 1))
      }));
      const Ph = (0, xh.useRef)(!1),
        rh = (0, xh.useCallback)((function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === hh && (0, mh.e)(), Ph.current = bh, Gh(hh), gh.current = {
            x: 0,
            y: 0
          }, Sh(null), Hh(hh)
        }), [Sh, Gh]),
        Uh = (0, xh.useCallback)((() => {
          yh(), Hh(null), Sh(null), gh.current = {
            x: 0,
            y: 0
          }
        }), [Sh, yh]),
        Ah = (0, xh.useCallback)((hh => {
          if (Date.now() < ah.current) return;
          const bh = (0, Rh.h)(hh),
            Bh = !!bh.holdUntilMove,
            xh = Bh ? 600 : Math.ceil(1e3 * bh.animation.animation_length / Rh.c) + 200;
          ah.current = Date.now() + xh, Nh.current = hh, oh.gameBridge.send("playEmote", hh), oh.gameBridge.send("applyTemporaryThirdPerson", Bh ? {} : {
            durationMs: xh
          })
        }), []);
      (0, Oh.h)("requestToggleEmoteWheel", (() => {
        null === Bh ? dh() && rh("click") : Uh()
      })), (0, Oh.h)("requestEmoteWheelHoldOpen", (() => {
        null === Bh && dh() && rh((0, Xh.b)() ? "hold" : "click")
      })), (0, Oh.h)("requestEmoteWheelPadOpen", (hh => {
        null !== Bh || !dh() || (0, wh.b)() || (0, lh.p)() || rh("pad", hh)
      })), (0, Oh.h)("requestEmoteRepeatLast", (() => {
        if (null !== Bh || !dh() || (0, wh.b)() || (0, lh.p)()) return;
        const hh = Nh.current;
        null !== hh && zh.includes(hh) ? Ah(hh) : rh("pad", !0)
      }));
      const Mh = () => {
        const hh = Jh.current,
          bh = null !== hh ? zh[hh] : null;
        null !== bh && "pad" === Bh && Date.now() < ah.current || (Uh(), null !== bh && Ah(bh))
      };
      (0, Oh.h)("emoteWheelPadAim", (hh => {
        if ("pad" !== Bh) return;
        const bh = (0, Kh.M)(hh, nh.p, Jh.current);
        Sh(null !== bh && null !== zh[bh] ? bh : null)
      })), (0, Oh.h)("requestEmoteWheelPadCommit", (hh => {
        "pad" !== Bh || hh && Ph.current || Mh()
      })), (0, Oh.h)("appManagerUpdated|activeInputDevice", (hh => {
        null !== Bh && "pad" === Bh !== ("gamepad" === hh) && Uh()
      })), (0, xh.useLayoutEffect)((() => (Qh = Bh, (0, Zh.z)("emoteWheel", "pad" === Bh), vh.i.OW(Zh.r), () => {
        Qh = null, (0, Zh.z)("emoteWheel", !1), vh.i.OW(Zh.r)
      })), [Bh]), (0, Oh.h)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Bh && Mh()
      })), (0, Oh.h)("requestEmoteWheelClose", (() => {
        null !== Bh && Uh()
      })), (0, Oh.h)("appManagerUpdated|gameState", (hh => {
        "inGame" !== hh && Uh()
      })), (0, Oh.h)("appManagerUpdated|menuStack", (() => {
        (0, th.t)() && Uh()
      })), (0, Oh.h)("pointerLockUpdate", (hh => {
        hh || "hold" !== Bh || Uh()
      })), (0, xh.useEffect)((() => {
        if (null === Bh) return;
        const hh = hh => {
          "Escape" === hh.key && (hh.stopImmediatePropagation(), hh.preventDefault(), Uh())
        };
        return document.addEventListener("keydown", hh, !0), () => {
          document.removeEventListener("keydown", hh, !0)
        }
      }), [Bh, Uh]), (0, Vh.b)(!0, "click" === Bh, "EmoteWheelOverlay"), (0, xh.useEffect)((() => {
        if ("hold" === Bh) return oh.gameBridge.send("holdEmoteWheel", !0), () => {
          oh.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [Bh]), (0, xh.useEffect)((() => {
        if ("hold" !== Bh) return;
        const hh = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          bh = Kh.w * hh,
          xh = Kh.s * hh,
          Vh = hh => {
            let Bh = gh.current.x + hh.movementX,
              Vh = gh.current.y + hh.movementY;
            const kh = Math.hypot(Bh, Vh);
            if (kh > bh) {
              const hh = bh / kh;
              Bh *= hh, Vh *= hh
            }
            gh.current = {
              x: Bh,
              y: Vh
            }, Sh(function(hh, bh, Bh, xh) {
              if (Math.hypot(hh, bh) < Bh) return null;
              const Vh = (0, Kh.D)(hh, bh, nh.p);
              return null === xh[Vh] ? null : Vh
            }(Bh, Vh, xh, zh))
          };
        return document.addEventListener("mousemove", Vh), () => {
          document.removeEventListener("mousemove", Vh)
        }
      }), [Bh, zh, Sh]);
      const Eh = null === Bh,
        uh = !Eh || ch;
      if ((0, xh.useLayoutEffect)((() => {
          var hh;
          null === (hh = Fh.current) || void 0 === hh || hh.toggleAttribute("inert", Eh)
        }), [Eh, uh]), !uh) return null;
      const hb = Eh ? jh : "hold" === Bh || "pad" === Bh ? ph : null,
        bb = (0, fh.l)(zh, Eh ? jh : ph, hh);
      return (0, Yh.jsx)("div", {
        ref: Fh,
        className: (0, fh.m)({
          closed: Eh,
          closedDrawing: Dh,
          closedHighlight: null !== jh,
          pad: "pad" === Bh
        }),
        "aria-hidden": !!Eh || void 0,
        onMouseDown: Eh ? void 0 : hh => {
          hh.target === hh.currentTarget && Uh()
        },
        children: (0, Yh.jsx)(fh.e, {
          slots: zh,
          highlightedSlotIdx: hb,
          centreLabel: bb,
          onSelect: Eh ? void 0 : hh => {
            Uh(), Ah(hh)
          }
        }, eh)
      })
    }))
  },
  13484: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      c: () => kh
    });
    var xh = Bh(2613);
    const Vh = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      kh = hh => "string" === typeof hh.icon && "" !== hh.icon && "string" === typeof hh.keycode && Vh.test(hh.keycode),
      Oh = hh => "Space" === hh ? "_" : xh.h[hh]
  },
  13542: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    var xh = Bh(19);

    function Vh() {
      return !xh.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13572: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => oh,
      g: () => th,
      i: () => Hh,
      l: () => mh,
      o: () => fh,
      q: () => Kh,
      r: () => Xh
    });
    var xh = Bh(52),
      Vh = Bh(4875),
      kh = Bh(23),
      Oh = Bh(19),
      vh = Bh(13577),
      Zh = Bh(13563),
      Rh = Bh(913),
      nh = Bh(5554);
    const oh = 2e3,
      Wh = 2,
      Th = 8;

    function Hh(hh, bh) {
      let {
        lowPriority: Bh = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const xh = hh.map((hh => {
        const bh = new Image;
        return Bh && (bh.fetchPriority = "low"), bh.src = hh, bh.decode().catch((() => {}))
      }));
      return new Promise((hh => {
        const Bh = setTimeout((() => {
          hh("timed out")
        }), bh);
        Promise.all(xh).then((() => {
          clearTimeout(Bh), hh("decoded")
        }))
      }))
    }

    function th(hh) {
      let bh = 0,
        Bh = 0;
      const xh = () => {
        bh++, bh > Wh ? hh() : Bh = requestAnimationFrame(xh)
      };
      return Bh = requestAnimationFrame(xh), () => {
        cancelAnimationFrame(Bh)
      }
    }

    function fh(hh) {
      let bh = () => {};
      const Bh = () => {
        bh = (0, Rh.h)((bh => {
          bh.timeRemaining() < Th ? Bh() : hh()
        }))
      };
      return Bh(), () => {
        bh()
      }
    }

    function Xh(hh, bh) {
      let Bh = () => {},
        xh = null;
      const Vh = () => {
        Bh = hh((() => {
          const hh = (0, nh.f)();
          null !== hh ? (xh = hh, bh(hh)) : Bh = (0, nh.x)(Vh)
        }))
      };
      return Vh(), () => {
        var hh;
        Bh(), null === (hh = xh) || void 0 === hh || hh()
      }
    }

    function Kh(hh, bh) {
      return Xh((bh => function(hh, bh) {
        let Bh, xh = !1,
          Vh = () => {};
        const kh = () => {
          if (xh) return;
          const Oh = hh.pollMsUntilIdle();
          Oh > 0 ? Bh = setTimeout(kh, Oh) : Vh = (0, Rh.h)((Bh => {
            xh || (Bh.timeRemaining() < Th || hh.pollMsUntilIdle() > 0 ? kh() : bh())
          }))
        };
        return kh(), () => {
          xh = !0, clearTimeout(Bh), Vh()
        }
      }(hh, bh)), bh)
    }

    function mh(hh, bh) {
      let {
        drawsOnShow: Bh = !1,
        keepsWatching: Rh = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const nh = Bh || Rh,
        oh = (0, Vh.m)(),
        [Wh, Th] = (0, xh.useState)((() => oh.shown || !nh && Oh.d.get("isAppSkipped"))),
        [Hh, fh] = (0, xh.useState)(!1);
      return (0, xh.useEffect)((() => {
        if (Wh) return;
        let Bh, xh = !1,
          Vh = () => {},
          Hh = performance.now(),
          Xh = () => {},
          mh = !nh,
          wh = null,
          lh = null,
          Ch = !1,
          ih = null,
          Yh = () => {};
        const Qh = () => {
            var hh;
            Yh(), null === (hh = ih) || void 0 === hh || hh.stop(), ih = null
          },
          Lh = bh => {
            xh || (xh = !0, Qh(), Th(!0), (0, vh.y)(hh, bh, performance.now() - Hh))
          },
          ph = nh ? () => {} : oh.whenShown((() => {
            Lh("cut short as the in-game UI showed")
          })),
          dh = kh.i.subscribe("appManagerUpdated|isAppSkipped", (bh => {
            if (bh && mh && Rh && null !== lh) Bh = lh, mh = !1, Ch = !0, Vh(), Vh = () => {}, Qh(), Yh = () => {}, fh(!0), wh = Bh, (0, vh.y)(hh, "paused by a full-screen prompt", performance.now() - Hh);
            else if (bh && mh) Lh("cut short by a full-screen prompt");
            else if (!bh && null !== wh) {
              const hh = wh;
              wh = null, hh()
            }
            var Bh
          }));
        return mh && Oh.d.get("isAppSkipped") && Lh("cut short by a full-screen prompt"), xh || bh({
          over: () => xh,
          paused: () => Ch,
          afterFrames: hh => {
            Ch || (Vh = th((() => {
              xh || Ch || hh()
            })))
          },
          whenShown: hh => {
            const bh = () => {
              xh || (mh = !0, Ch ? (Ch = !1, hh(), fh(!1)) : (Hh = performance.now(), hh()))
            };
            Rh && (lh = bh), Xh = oh.whenShown((() => {
              Oh.d.get("isAppSkipped") ? wh = bh : bh()
            }))
          },
          whenIdle: hh => {
            Ch || (Yh = Kh(ih ??= (0, Zh.b)(), (bh => {
              xh || Ch ? bh() : hh(bh)
            })))
          },
          after: (hh, bh) => {
            Bh = setTimeout((() => {
              xh || bh()
            }), hh)
          },
          finish: Lh
        }), () => {
          xh = !0, clearTimeout(Bh), Vh(), Qh(), ph(), Xh(), kh.i.unsubscribe(dh)
        }
      }), []), !Wh && !Hh
    }
  },
  13536: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Hh,
      D: () => oh,
      H: () => nh,
      J: () => Wh,
      M: () => Th,
      e: () => kh,
      i: () => vh,
      m: () => Rh,
      o: () => Zh,
      q: () => Oh,
      s: () => Vh,
      w: () => xh
    });
    const xh = 14,
      Vh = 6,
      kh = (xh + Vh) / 2,
      Oh = 200,
      vh = Oh / 2,
      Zh = Oh / 2 - 1,
      Rh = Vh / xh * (Oh / 2),
      nh = (hh, bh) => -Math.PI / 2 + 2 * hh * Math.PI / bh,
      oh = (hh, bh, Bh) => {
        const xh = 2 * Math.PI / Bh;
        return (Math.round((Math.atan2(bh, hh) + Math.PI / 2) / xh) % Bh + Bh) % Bh
      },
      Wh = .5,
      Th = (hh, bh, Bh) => Math.hypot(hh.x, hh.y) < Wh ? Bh : oh(hh.x, hh.y, bh),
      Hh = (hh, bh, Bh, xh, Vh) => {
        const kh = Math.PI / bh,
          Oh = nh(hh, bh),
          vh = Oh - kh,
          Zh = Oh + kh,
          Rh = (hh, bh) => `${Bh+hh*Math.cos(bh)} ${Bh+hh*Math.sin(bh)}`;
        return [`M ${Rh(xh,vh)}`, `L ${Rh(Vh,vh)}`, `A ${Vh} ${Vh} 0 0 1 ${Rh(Vh,Zh)}`, `L ${Rh(xh,Zh)}`, `A ${xh} ${xh} 0 0 0 ${Rh(xh,vh)}`, "Z"].join(" ")
      }
  },
  13561: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => oh,
      g: () => Th,
      i: () => Hh
    });
    var xh = Bh(52),
      Vh = Bh(19),
      kh = Bh(13563),
      Oh = Bh(13572),
      vh = Bh(5554),
      Zh = Bh(13528),
      Rh = Bh(13577),
      nh = Bh(2275);
    const oh = 150,
      Wh = 1e3;

    function Th() {
      const hh = (0, nh.i)("wheelClosedDraw");
      return "zero" === hh || "off" === hh ? hh : "nearZero"
    }

    function Hh(hh, bh) {
      const [Bh, nh] = (0, xh.useState)(!1), [Hh, th] = (0, xh.useState)(!1), [fh, Xh] = (0, xh.useState)(null), [Kh, mh] = (0, xh.useState)(0), wh = (0, xh.useRef)(null), lh = (0, xh.useRef)(hh);
      lh.current = hh;
      const Ch = (0, xh.useRef)(bh);
      Ch.current = bh;
      const ih = (0, xh.useRef)(!1),
        Yh = (0, xh.useCallback)((() => {
          ih.current && (ih.current = !1, (0, Rh.g)(lh.current))
        }), []);
      (0, xh.useEffect)((() => Yh), [Yh]);
      const Qh = (0, xh.useCallback)((hh => {
        const bh = wh.current;
        ih.current = !0, (0, Rh.o)(hh, lh.current, null !== bh), null !== bh && (bh(), mh((hh => hh + 1))), nh(!0)
      }), []);
      return (0, xh.useEffect)((() => {
        const hh = Th();
        if ("off" === hh) return void(0, Rh.d)();
        const bh = "nearZero" === hh,
          Bh = bh ? "closed draw" : "closed raster at opacity 0",
          xh = (0, kh.b)(),
          Hh = performance.now();
        let fh, Kh = !1,
          mh = () => {},
          ih = () => {};
        const Yh = () => {
            mh(), ih(), clearTimeout(fh)
          },
          Qh = hh => {
            Kh = !0, xh.stop(), (0, Rh.j)(hh, performance.now() - Hh, bh ? .004 : 0)
          },
          Lh = hh => {
            mh = (0, Oh.q)(xh, (bh => {
              if (Ch.current() || Vh.d.get("isAppSkipped")) return bh(), void(fh = setTimeout((() => {
                Lh(hh)
              }), Wh));
              hh(bh)
            }))
          },
          ph = () => {
            Lh((hh => {
              if ((0, vh.o)("emote wheel highlight")) return hh(), void Qh("its highlight drawn in the join's waits");
              const xh = (0, Zh.p)(lh.current);
              if (xh < 0) return hh(), void Qh("with no emote to highlight");
              const Vh = () => {
                wh.current = null, Xh(null), th(!1)
              };
              wh.current = () => {
                Yh(), Vh(), ph()
              }, th(bh), Xh(xh);
              const kh = (0, vh.r)("emote wheel highlight");
              ih = (0, Oh.g)((() => {
                fh = setTimeout((() => {
                  Vh(), (0, Rh.m)(Bh, lh.current), bh && kh(), hh(), Qh("with its highlight")
                }), oh)
              }))
            }))
          };
        return Lh((hh => {
          nh(!0), th(bh);
          const xh = (0, vh.r)("emote wheel closed");
          ih = (0, Oh.g)((() => {
            th(!1), (0, Rh.m)(Bh, lh.current), bh && xh(), hh(), (0, vh.o)("emote wheel highlight") ? Qh("its highlight drawn in the join's waits") : (0, Oh.i)((0, Zh.h)(lh.current), Oh.d).then((() => {
              Kh || ph()
            }))
          }))
        })), () => {
          Kh = !0, Yh(), xh.stop(), wh.current = null
        }
      }), []), {
        keptInPlace: Bh,
        closedDrawing: Hh,
        closedHighlightSlotIdx: fh,
        faceKey: Kh,
        noteOpen: Qh,
        noteClose: Yh
      }
    }
  },
  13611: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(52),
      Vh = Bh(13501),
      kh = Bh(4869);

    function Oh() {
      const hh = (0, kh.h)("shopInfo"),
        [, bh] = (0, xh.useState)((() => (0, Vh.c)(hh)));
      return (0, kh.g)("shopInfo", (hh => {
        bh((0, Vh.c)(hh))
      })), !(0, Vh.c)(hh)
    }
  },
  13480: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      d: () => Oh,
      f: () => vh,
      j: () => Vh
    });
    var xh = Bh(13484);
    const Vh = hh => {
        const bh = [];
        hh.holdingGun && bh.push({
          kind: "reload"
        }), hh.touchscreenActionButton && bh.push({
          kind: "touchButton",
          label: hh.touchscreenActionButton
        });
        for (const kh of null !== (Bh = null === (Vh = hh.customButtons) || void 0 === Vh ? void 0 : Vh.filter(xh.c)) && void 0 !== Bh ? Bh : []) {
          var Bh, Vh;
          bh.push({
            kind: "customButton",
            id: kh.id,
            icon: kh.icon,
            description: kh.description
          })
        }
        return bh
      },
      kh = hh => hh.length >= 2,
      Oh = hh => "specialAction" !== hh.kind,
      vh = (hh, bh) => {
        if (null === hh || null === bh) return hh === bh;
        if (hh.kind !== bh.kind) return !1;
        switch (hh.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return hh.action === bh.action;
          case "customButton":
            return hh.id === bh.id && hh.icon === bh.icon;
          case "touchButton":
            return hh.label === bh.label
        }
      }
  },
  13476: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      g: () => Th,
      k: () => oh,
      o: () => Hh
    });
    var xh = Bh(52),
      Vh = Bh(23),
      kh = Bh(1910),
      Oh = Bh(13480),
      vh = Bh(13487);
    let Zh = null;
    const Rh = () => Zh,
      nh = hh => {
        (0, Oh.f)(Zh, hh) || (Zh = hh, Vh.i.OW(vh.f, Zh))
      },
      oh = () => {
        const [hh, bh] = (0, xh.useState)(Rh);
        return (0, kh.h)(vh.f, bh), hh
      };
    let Wh = !1;
    const Th = hh => {
        hh !== Wh && (Wh = hh, Vh.i.OW(vh.j, hh))
      },
      Hh = () => {
        const [hh, bh] = (0, xh.useState)(Wh);
        return (0, kh.h)(vh.j, bh), hh
      }
  },
  13487: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      f: () => xh,
      j: () => Vh,
      k: () => vh,
      n: () => Zh,
      p: () => Rh,
      r: () => Oh
    });
    const xh = "controllerActionHintChanged",
      Vh = "controllerActionWheelHintChanged",
      kh = "controllerOpenChat",
      Oh = "controllerSneakToggledChanged",
      vh = "controllerAttackLatchedChanged",
      Zh = "controllerDropStackHoldChanged",
      Rh = "controllerPickBlockHintChanged"
  },
  13417: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      g: () => kh,
      k: () => Zh,
      l: () => vh
    });
    var xh = Bh(1910),
      Vh = Bh(1867);
    const kh = "controllerInventoryCursorChanged",
      Oh = {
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
      vh = () => {
        var hh, bh;
        return (0, xh.i)(kh, null !== (hh = null === (bh = (0, Vh.g)()) || void 0 === bh ? void 0 : bh.getInventoryCursorState()) && void 0 !== hh ? hh : Oh)
      },
      Zh = () => {
        var hh, bh;
        return null !== (hh = null === (bh = (0, Vh.g)()) || void 0 === bh ? void 0 : bh.isPadSteppingSlots()) && void 0 !== hh && hh
      }
  },
  13412: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Wh,
      f: () => vh,
      h: () => Zh,
      l: () => Oh,
      n: () => kh,
      o: () => nh,
      p: () => oh
    });
    let xh = null;
    const Vh = new Set,
      kh = hh => (xh = hh, () => {
        if (xh === hh) {
          xh = null;
          for (const hh of Vh) hh()
        }
      }),
      Oh = hh => (Vh.add(hh), () => {
        Vh.delete(hh)
      }),
      vh = () => xh,
      Zh = () => null !== xh;
    let Rh = null;
    const nh = hh => {
        Rh = hh
      },
      oh = () => {
        const hh = Rh;
        return Rh = null, hh
      },
      Wh = (hh, bh) => {
        var Bh, xh;
        return null !== (Bh = null !== (xh = hh.find((hh => hh.element === bh))) && void 0 !== xh ? xh : hh.find((hh => hh.element.contains(bh)))) && void 0 !== Bh ? Bh : null
      }
  },
  13426: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      h: () => Oh
    });
    var xh = Bh(52);
    const Vh = new WeakMap,
      kh = hh => {
        var bh, Bh;
        return null !== (bh = null === (Bh = Vh.get(hh)) || void 0 === Bh ? void 0 : Bh.current) && void 0 !== bh ? bh : null
      },
      Oh = (hh, bh) => {
        const Bh = (0, xh.useRef)(bh);
        Bh.current = bh;
        const kh = (0, xh.useRef)(null);
        (0, xh.useEffect)((() => {
          const bh = hh.current,
            xh = kh.current;
          bh !== xh && (xh && Vh.get(xh) === Bh && Vh.delete(xh), kh.current = bh, bh && Vh.set(bh, Bh))
        })), (0, xh.useEffect)((() => () => {
          const hh = kh.current;
          hh && Vh.get(hh) === Bh && Vh.delete(hh), kh.current = null
        }), [])
      }
  },
  13600: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      h: () => Zh,
      i: () => vh
    });
    Bh(23);
    var xh = Bh(2634),
      Vh = Bh(1867),
      kh = Bh(1851);
    const Oh = hh => {
        var bh, Bh;
        return (0, kh.i)() && null !== (bh = null === (Bh = (0, Vh.g)()) || void 0 === Bh ? void 0 : Bh.getGlyphForNoaAction(hh)) && void 0 !== bh ? bh : null
      },
      vh = "controllerGlyph:",
      Zh = hh => hh.startsWith(vh);
    kh.c, xh.f, xh.c
  },
  12881: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      i: () => Zh,
      k: () => kh
    });
    const xh = (hh, bh) => {
        var Bh, xh;
        return null !== (Bh = hh && (null === (xh = Object.getOwnPropertyDescriptor(hh, bh)) || void 0 === xh ? void 0 : xh.get)) && void 0 !== Bh ? Bh : null
      },
      Vh = hh => {
        const bh = hh.vendorName;
        return "string" === typeof bh ? bh : void 0
      },
      kh = hh => {
        const bh = hh;
        return {
          index: bh.index,
          id: bh.id,
          connected: bh.connected,
          mapping: bh.mapping,
          buttons: Array.from(bh.buttons, (hh => ({
            pressed: hh.pressed,
            value: hh.value
          }))),
          axes: Array.from(bh.axes),
          vendorName: Vh(hh)
        }
      },
      Oh = ((hh, bh) => {
        const Bh = xh(hh, "index"),
          kh = xh(hh, "id"),
          Oh = xh(hh, "connected"),
          vh = xh(hh, "mapping"),
          Zh = xh(hh, "buttons"),
          Rh = xh(hh, "axes"),
          nh = xh(bh, "pressed"),
          oh = xh(bh, "value");
        return Bh && kh && Oh && vh && Zh && Rh && nh && oh ? hh => {
          const bh = Zh.call(hh),
            xh = Rh.call(hh),
            Wh = {
              index: Number(Bh.call(hh)),
              id: String(kh.call(hh)),
              connected: !0 === Oh.call(hh),
              mapping: String(vh.call(hh)),
              buttons: [],
              axes: [],
              vendorName: Vh(hh)
            };
          for (let Bh = 0; Bh < bh.length; Bh++) Wh.buttons.push({
            pressed: !0 === nh.call(bh[Bh]),
            value: Number(oh.call(bh[Bh]))
          });
          for (let Bh = 0; Bh < xh.length; Bh++) Wh.axes.push(Number(xh[Bh]));
          return Wh
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      vh = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      Zh = () => vh ? vh.call(navigator) : []
  },
  12872: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      f: () => xh,
      h: () => kh,
      i: () => Vh
    });
    const xh = {
        min: .1,
        max: .3
      },
      Vh = 1e3,
      kh = 100;
    class Oh {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(hh, bh) {
        const Bh = null === this.lastMs ? 0 : Math.min(Math.max(0, bh - this.lastMs), kh);
        this.lastMs = bh;
        const Oh = Math.hypot(hh.x, hh.y);
        if (Oh >= xh.max) return this.anchor = null, void(this.returning = !0);
        Oh >= xh.min || (this.returning = !1);
        const vh = this.anchor;
        if (!vh || Math.hypot(hh.x - vh.x, hh.y - vh.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: hh.x,
          y: hh.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Bh, this.steadyMs < Vh) return;
        const Zh = Math.max(Oh, Math.hypot(vh.x, vh.y));
        Zh < xh.min ? this.deadzone = 0 : this.returning && (this.deadzone = Zh + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(hh) {
        return Math.hypot(hh.x, hh.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : hh
      }
    }
  },
  12883: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    const xh = hh => ({
        pressed: hh,
        value: hh ? 1 : 0
      }),
      Vh = hh => {
        const bh = bh => {
            var Bh;
            return null !== (Bh = hh.buttons[bh]) && void 0 !== Bh ? Bh : xh(!1)
          },
          Bh = bh => {
            var Bh;
            return null !== (Bh = hh.axes[bh]) && void 0 !== Bh ? Bh : 0
          },
          Vh = hh.axes.length > 9,
          kh = Vh ? (hh => {
            const bh = 0 !== hh;
            return {
              up: bh && (hh >= -1 && hh < -.7 || hh >= .95 && hh <= 1),
              right: bh && hh >= -.75 && hh < -.1,
              down: bh && hh >= -.2 && hh < .45,
              left: bh && hh >= .4 && hh <= 1
            }
          })(Bh(9)) : {
            up: Bh(5) < -.5,
            down: Bh(5) > .5,
            left: Bh(4) < -.5,
            right: Bh(4) > .5
          };
        return {
          ...hh,
          mapping: "standard",
          buttons: [bh(1), bh(2), bh(0), bh(3), bh(4), bh(5), bh(6), bh(7), bh(8), bh(9), bh(10), bh(11), xh(kh.up), xh(kh.down), xh(kh.left), xh(kh.right), bh(12)],
          axes: [Bh(0), Bh(1), Bh(2), Bh(Vh ? 5 : 3)]
        }
      }
  },
  13446: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      h: () => Vh
    });
    let xh = null;
    const Vh = function(hh) {
        const bh = {
          cycle: hh,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return xh = bh, () => {
          xh === bh && (xh = null)
        }
      },
      kh = () => {
        var hh;
        return null !== (hh = xh) && void 0 !== hh && hh.canCycle() ? xh.cycle : null
      }
  },
  13553: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      h: () => Oh,
      i: () => kh,
      l: () => xh,
      n: () => vh,
      p: () => Rh,
      r: () => nh
    });
    const xh = "controllerActionWheelOpen",
      Vh = "controllerActionWheelAim",
      kh = "controllerActionWheelCommit",
      Oh = "controllerActionWheelClose",
      vh = "controllerActionWheelPick";
    let Zh = !1;
    const Rh = () => Zh,
      nh = hh => {
        Zh = hh
      }
  },
  13544: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      e: () => Vh
    });
    let xh = 0;
    const Vh = () => {
        xh++
      },
      kh = () => xh
  },
  13438: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      c: () => Vh,
      d: () => Oh,
      e: () => kh,
      g: () => xh,
      j: () => Rh
    });
    const xh = "controllerQuickChatWheelOpen",
      Vh = "controllerQuickChatWheelAim",
      kh = "controllerQuickChatWheelCommit",
      Oh = "controllerQuickChatWheelClose";
    let vh = !1;
    const Zh = () => vh,
      Rh = hh => {
        vh = hh
      }
  },
  13563: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => fh
    });
    var xh = Bh(1578),
      Vh = Bh(7411),
      kh = Bh(12881),
      Oh = Bh(1869),
      vh = Bh(12872),
      Zh = Bh(1883),
      Rh = Bh(12883),
      nh = Bh(1197);
    const oh = 2e3,
      Wh = 300,
      Th = .25,
      Hh = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      th = ["pointermove", "touchmove"];

    function fh() {
      let hh = performance.now();
      const bh = function(hh) {
          const bh = new Map,
            Bh = (Bh, xh, Vh) => {
              var kh;
              if ("standard" === Bh.mapping) return Bh.axes.slice(0, 4);
              if (!(0, Oh.d)(Bh, hh)) return [];
              const Zh = `${xh}:${Bh.id}`,
                Rh = null !== (kh = bh.get(Zh)) && void 0 !== kh ? kh : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return bh.set(Zh, Rh), Bh.axes.slice(0, 4).map(((hh, bh) => {
                if (!Rh.counts[bh]) {
                  var Bh;
                  const xh = Math.abs(hh) <= Th ? null !== (Bh = Rh.sinceMs[bh]) && void 0 !== Bh ? Bh : Vh : null;
                  Rh.sinceMs[bh] = xh, Rh.counts[bh] = null !== xh && Vh - xh >= vh.i
                }
                return Rh.counts[bh] ? hh : 0
              }))
            };
          return () => function(hh) {
            let bh = [];
            try {
              bh = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const Bh = performance.now();
            for (const [xh, Vh] of Array.from(bh).entries()) {
              if (!Vh) continue;
              const bh = (0, kh.k)(Vh),
                Oh = (0, Zh.f)(bh) ? (0, Rh.d)(bh) : bh,
                vh = hh(Oh, xh, Bh);
              if (Oh.buttons.some((hh => hh.pressed)) || vh.some((hh => Math.abs(hh) > Th))) return !0
            }
            return !1
          }(Bh)
        }((0, Oh.h)()),
        Bh = new Set,
        fh = new Set,
        Xh = bh => {
          hh = performance.now(), bh instanceof KeyboardEvent ? "keyup" === bh.type ? ("Meta" === bh.key && Bh.clear(), Bh.delete(bh.code)) : bh.metaKey || Bh.add(bh.code) : "pointerdown" === bh.type ? fh.add(bh.pointerId) : "pointerup" !== bh.type && "pointercancel" !== bh.type || fh.delete(bh.pointerId)
        },
        Kh = () => {
          Bh.clear(), fh.clear()
        };
      for (const xh of Hh) window.addEventListener(xh, Xh, {
        capture: !0,
        passive: !0
      });
      const mh = th.map((hh => (0, nh.d)(hh, Xh)));
      return window.addEventListener("blur", Kh), {
        pollMsUntilIdle: () => {
          const kh = performance.now();
          return (Bh.size > 0 || fh.size > 0 || "visible" !== document.visibilityState || (0, Vh.i)(document.activeElement) || bh()) && (hh = kh), Math.max(0, hh + ((0, xh.k)() ? Wh : oh) - kh)
        },
        stop: () => {
          for (const hh of Hh) window.removeEventListener(hh, Xh, {
            capture: !0
          });
          for (const hh of mh) hh();
          window.removeEventListener("blur", Kh)
        }
      }
    }
  },
  13501: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(13504),
      Vh = Bh(419),
      kh = Bh(810);

    function Oh(hh) {
      var bh, Bh;
      if ((0, Vh.K)(hh)) return !0;
      const Oh = null !== (bh = null === (Bh = kh.siteUsedData[kh.siteUsed]) || void 0 === Bh ? void 0 : Bh.adConfig.showRewardedAds) && void 0 !== bh && bh;
      for (const Vh in hh) {
        const bh = hh[Vh];
        if (null !== bh && void 0 !== bh && bh.items)
          for (const hh in bh.items)
            if ((0, xh.i)(bh.items[hh], Oh)) return !1
      }
      return !0
    }
  },
  13595: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
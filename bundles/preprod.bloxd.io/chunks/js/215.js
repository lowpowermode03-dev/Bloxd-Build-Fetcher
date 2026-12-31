export const id = 215;
export const ids = [215];
export const modules = {
  13883: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => bU,
      h: () => KU,
      l: () => VU,
      p: () => MU,
      t: () => nU,
      u: () => AU
    });
    aU(76);
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(789),
      dU = aU(3799),
      HU = aU(1609),
      sU = aU(5915),
      hU = aU(13888),
      DU = aU(1455);

    function vU(UU) {
      return (0, hU.p)(UU, XU.j, hU.c, hU.e, hU.f)
    }

    function AU(UU) {
      const pU = [];
      for (let EU = 0; EU < XU.j; EU++) {
        var aU;
        pU.push(null !== (aU = UU[EU]) && void 0 !== aU ? aU : null)
      }
      return pU
    }

    function nU(UU) {
      return UU.findIndex((UU => null !== UU))
    }

    function MU(UU) {
      let {
        closed: pU,
        closedDrawing: aU,
        closedHighlight: EU,
        pad: XU = !1
      } = UU;
      return cU()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: XU,
        EmoteWheelOverlayClosed: pU,
        EmoteWheelOverlayClosedDrawing: pU && aU,
        EmoteWheelOverlayClosedHighlight: pU && EU
      })
    }

    function KU(UU) {
      return UU.flatMap((UU => {
        const pU = null !== UU ? (0, sU.i)("emote", UU) : null;
        return null !== pU ? [pU] : []
      }))
    }

    function VU(UU, pU, aU) {
      const EU = null !== pU ? UU[pU] : null;
      return null !== EU ? (0, dU.g)(EU).displayName : aU("emotes:pickEmote")
    }

    function bU(UU) {
      let {
        slots: pU,
        highlightedSlotIdx: aU,
        centreLabel: EU,
        onSelect: AU
      } = UU;
      const {
        t: nU
      } = (0, HU.J)();
      return (0, DU.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * hU.l + "rem",
          height: 2 * hU.l + "rem"
        },
        children: [(0, DU.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${hU.h} ${hU.h}`,
          children: [pU.map(((UU, pU) => (0, DU.jsx)("path", {
            d: vU(pU),
            "data-click-sound": AU && null !== UU ? "on" : void 0,
            className: cU()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: pU === aU,
              EmoteWheelWedgeDisabled: null === UU
            }),
            onClick: pU => {
              pU.stopPropagation(), null !== UU && (null === AU || void 0 === AU || AU(UU))
            },
            "aria-label": null !== UU ? (0, dU.g)(UU).displayName : nU("emotes:emptySlot")
          }, pU))), (0, DU.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: hU.c,
            cy: hU.c,
            r: hU.f
          }), (0, DU.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: hU.c,
            cy: hU.c,
            r: hU.e
          }), null !== aU && (0, DU.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: vU(aU)
          })]
        }), pU.map(((UU, pU) => {
          const EU = (0, hU.u)(pU, XU.j),
            dU = hU.b * Math.cos(EU),
            HU = hU.b * Math.sin(EU);
          return (0, DU.jsx)("div", {
            className: cU()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: pU === aU,
              EmoteWheelSlotIconDisabled: null === UU
            }),
            style: {
              left: `calc(50% + ${dU}rem)`,
              top: `calc(50% + ${HU}rem)`,
              backgroundImage: null !== UU ? `url(${(0,sU.i)("emote",UU)})` : void 0
            },
            "aria-hidden": !0
          }, pU)
        })), (0, DU.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: EU
        })]
      })
    }
  },
  13878: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => xU,
      d: () => FU,
      f: () => PU
    });
    var EU = aU(76),
      cU = aU(7807),
      XU = aU(1482),
      dU = aU(2010),
      HU = aU(31),
      sU = aU(7222),
      hU = aU(3799),
      DU = aU(789),
      vU = aU(2760),
      AU = aU(2820),
      nU = aU(1609),
      MU = aU(28),
      KU = aU(2231),
      VU = aU(13883),
      bU = aU(13890),
      CU = aU(13888),
      rU = aU(13894),
      TU = aU(13779),
      fU = aU(13896),
      WU = aU(5483),
      qU = aU(13903),
      lU = (aU(13944), aU(1455));
    let RU = null;

    function FU() {
      return null !== RU
    }

    function PU() {
      return "pad" === RU
    }

    function IU() {
      return "inGame" === MU.e.get("gameState") && !(0, KU.s)()
    }

    function ZU(UU, pU, aU, EU) {
      if (Math.hypot(UU, pU) < aU) return null;
      const cU = (0, CU.q)(UU, pU, DU.j);
      return null === EU[cU] ? null : cU
    }
    const xU = (0, EU.memo)((function() {
      const {
        t: UU
      } = (0, nU.J)(), {
        userContext: pU
      } = (0, XU.d)(), [aU, MU] = (0, EU.useState)(null), [PU, xU] = (0, EU.useState)(null), zU = (0, EU.useRef)(null), BU = (0, EU.useCallback)((UU => {
        zU.current = UU, xU(UU)
      }), []), uU = (0, EU.useRef)(0), YU = (0, EU.useRef)(null), NU = (0, EU.useRef)({
        x: 0,
        y: 0
      }), LU = (0, EU.useRef)(null), [GU, SU] = (0, EU.useState)(0), iU = (0, EU.useMemo)((() => {
        const UU = (0, WU.t)(pU);
        return (0, VU.u)(UU)
      }), [pU, GU, pU.getOwnedCosmeticPacks(), pU.dailyDrop]), {
        keptInPlace: jU,
        closedDrawing: eU,
        closedHighlightSlotIdx: QU,
        faceKey: tU,
        noteOpen: JU,
        noteClose: yU
      } = (0, qU.k)(iU, FU);
      (0, AU.b)("cosmeticsUpdated", (UU => {
        UU.some((UU => UU.local && "emote" === UU.rX)) && SU((UU => UU + 1))
      }));
      const kU = (0, EU.useRef)(!1),
        oU = (0, EU.useCallback)((function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === UU && (0, rU.f)(), kU.current = pU, JU(UU), NU.current = {
            x: 0,
            y: 0
          }, BU(null), MU(UU)
        }), [BU, JU]),
        gU = (0, EU.useCallback)((() => {
          yU(), MU(null), BU(null), NU.current = {
            x: 0,
            y: 0
          }
        }), [BU, yU]),
        mU = (0, EU.useCallback)((UU => {
          if (Date.now() < uU.current) return;
          const pU = (0, hU.g)(UU),
            aU = !!pU.holdUntilMove,
            EU = aU ? 600 : Math.ceil(1e3 * pU.animation.animation_length / hU.d) + 200;
          uU.current = Date.now() + EU, YU.current = UU, vU.gameBridge.send("playEmote", UU), vU.gameBridge.send("applyTemporaryThirdPerson", aU ? {} : {
            durationMs: EU
          })
        }), []);
      (0, dU.c)("requestToggleEmoteWheel", (() => {
        null === aU ? IU() && oU("click") : gU()
      })), (0, dU.c)("requestEmoteWheelHoldOpen", (() => {
        null === aU && IU() && oU((0, bU.d)() ? "hold" : "click")
      })), (0, dU.c)("requestEmoteWheelPadOpen", (UU => {
        null !== aU || !IU() || (0, TU.e)() || (0, fU.t)() || oU("pad", UU)
      })), (0, dU.c)("requestEmoteRepeatLast", (() => {
        if (null !== aU || !IU() || (0, TU.e)() || (0, fU.t)()) return;
        const UU = YU.current;
        null !== UU && iU.includes(UU) ? mU(UU) : oU("pad", !0)
      }));
      const wU = () => {
        const UU = zU.current,
          pU = null !== UU ? iU[UU] : null;
        null !== pU && "pad" === aU && Date.now() < uU.current || (gU(), null !== pU && mU(pU))
      };
      (0, dU.c)("emoteWheelPadAim", (UU => {
        if ("pad" !== aU) return;
        const pU = (0, CU.x)(UU, DU.j, zU.current);
        BU(null !== pU && null !== iU[pU] ? pU : null)
      })), (0, dU.c)("requestEmoteWheelPadCommit", (UU => {
        "pad" !== aU || UU && kU.current || wU()
      })), (0, dU.c)("appManagerUpdated|activeInputDevice", (UU => {
        null !== aU && "pad" === aU !== ("gamepad" === UU) && gU()
      })), (0, EU.useLayoutEffect)((() => (RU = aU, (0, sU.u)("emoteWheel", "pad" === aU), HU.n.Ov(sU.l), () => {
        RU = null, (0, sU.u)("emoteWheel", !1), HU.n.Ov(sU.l)
      })), [aU]), (0, dU.c)("requestEmoteWheelHoldRelease", (() => {
        "hold" === aU && wU()
      })), (0, dU.c)("requestEmoteWheelClose", (() => {
        null !== aU && gU()
      })), (0, dU.c)("appManagerUpdated|gameState", (UU => {
        "inGame" !== UU && gU()
      })), (0, dU.c)("appManagerUpdated|menuStack", (() => {
        (0, KU.s)() && gU()
      })), (0, dU.c)("pointerLockUpdate", (UU => {
        UU || "hold" !== aU || gU()
      })), (0, EU.useEffect)((() => {
        if (null === aU) return;
        const UU = UU => {
          "Escape" === UU.key && (UU.stopImmediatePropagation(), UU.preventDefault(), gU())
        };
        return document.addEventListener("keydown", UU, !0), () => {
          document.removeEventListener("keydown", UU, !0)
        }
      }), [aU, gU]), (0, cU.e)(!0, "click" === aU, "EmoteWheelOverlay"), (0, EU.useEffect)((() => {
        if ("hold" === aU) return vU.gameBridge.send("holdEmoteWheel", !0), () => {
          vU.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [aU]), (0, EU.useEffect)((() => {
        if ("hold" !== aU) return;
        const UU = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          pU = CU.l * UU,
          EU = CU.i * UU,
          cU = UU => {
            let aU = NU.current.x + UU.movementX,
              cU = NU.current.y + UU.movementY;
            const XU = Math.hypot(aU, cU);
            if (XU > pU) {
              const UU = pU / XU;
              aU *= UU, cU *= UU
            }
            NU.current = {
              x: aU,
              y: cU
            }, BU(ZU(aU, cU, EU, iU))
          };
        return document.addEventListener("mousemove", cU), () => {
          document.removeEventListener("mousemove", cU)
        }
      }), [aU, iU, BU]);
      const OU = null === aU,
        Up = !OU || jU;
      if ((0, EU.useLayoutEffect)((() => {
          var UU;
          null === (UU = LU.current) || void 0 === UU || UU.toggleAttribute("inert", OU)
        }), [OU, Up]), !Up) return null;
      const pp = OU ? QU : "hold" === aU || "pad" === aU ? PU : null,
        ap = (0, VU.l)(iU, OU ? QU : PU, UU);
      return (0, lU.jsx)("div", {
        ref: LU,
        className: (0, VU.p)({
          closed: OU,
          closedDrawing: eU,
          closedHighlight: null !== QU,
          pad: "pad" === aU
        }),
        "aria-hidden": !!OU || void 0,
        onMouseDown: OU ? void 0 : UU => {
          UU.target === UU.currentTarget && gU()
        },
        children: (0, lU.jsx)(VU.e, {
          slots: iU,
          highlightedSlotIdx: pp,
          centreLabel: ap,
          onSelect: OU ? void 0 : UU => {
            gU(), mU(UU)
          }
        }, tU)
      })
    }))
  },
  13823: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      f: () => XU
    });
    var EU = aU(2733);
    const cU = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      XU = UU => "string" === typeof UU.icon && "" !== UU.icon && "string" === typeof UU.keycode && cU.test(UU.keycode),
      dU = UU => "Space" === UU ? "_" : EU.f[UU]
  },
  13890: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU
    });
    var EU = aU(28);

    function cU() {
      return !EU.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13914: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => vU,
      c: () => KU,
      e: () => MU,
      f: () => TU,
      g: () => bU,
      j: () => rU,
      n: () => CU
    });
    var EU = aU(76),
      cU = aU(5098),
      XU = aU(31),
      dU = aU(28),
      HU = aU(13921),
      sU = aU(13909),
      hU = aU(979),
      DU = aU(5881);
    const vU = 2e3,
      AU = 2,
      nU = 8;

    function MU(UU, pU) {
      let {
        lowPriority: aU = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EU = UU.map((UU => {
        const pU = new Image;
        return aU && (pU.fetchPriority = "low"), pU.src = UU, pU.decode().catch((() => {}))
      }));
      return new Promise((UU => {
        const aU = setTimeout((() => {
          UU("timed out")
        }), pU);
        Promise.all(EU).then((() => {
          clearTimeout(aU), UU("decoded")
        }))
      }))
    }

    function KU(UU) {
      let pU = 0,
        aU = 0;
      const EU = () => {
        pU++, pU > AU ? UU() : aU = requestAnimationFrame(EU)
      };
      return aU = requestAnimationFrame(EU), () => {
        cancelAnimationFrame(aU)
      }
    }

    function VU(UU, pU) {
      let aU, EU = !1,
        cU = () => {};
      const XU = () => {
        if (EU) return;
        const dU = UU.pollMsUntilIdle();
        dU > 0 ? aU = setTimeout(XU, dU) : cU = (0, hU.i)((aU => {
          EU || (aU.timeRemaining() < nU || UU.pollMsUntilIdle() > 0 ? XU() : pU())
        }))
      };
      return XU(), () => {
        EU = !0, clearTimeout(aU), cU()
      }
    }

    function bU(UU) {
      let pU = () => {};
      const aU = () => {
        pU = (0, hU.i)((pU => {
          pU.timeRemaining() < nU ? aU() : UU()
        }))
      };
      return aU(), () => {
        pU()
      }
    }

    function CU(UU, pU) {
      let aU = () => {},
        EU = null;
      const cU = () => {
        aU = UU((() => {
          const UU = (0, DU.f)();
          null !== UU ? (EU = UU, pU(UU)) : aU = (0, DU.x)(cU)
        }))
      };
      return cU(), () => {
        var UU;
        aU(), null === (UU = EU) || void 0 === UU || UU()
      }
    }

    function rU(UU, pU) {
      return CU((pU => VU(UU, pU)), pU)
    }

    function TU(UU, pU) {
      let {
        drawsOnShow: aU = !1,
        keepsWatching: hU = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const DU = aU || hU,
        vU = (0, cU.k)(),
        [AU, nU] = (0, EU.useState)((() => vU.shown || !DU && dU.e.get("isAppSkipped"))),
        [MU, VU] = (0, EU.useState)(!1);
      return (0, EU.useEffect)((() => {
        if (AU) return;
        let aU, EU = !1,
          cU = () => {},
          MU = performance.now(),
          bU = () => {},
          CU = !DU,
          TU = null,
          fU = null,
          WU = !1,
          qU = null,
          lU = () => {};
        const RU = () => {
            var UU;
            lU(), null === (UU = qU) || void 0 === UU || UU.stop(), qU = null
          },
          FU = pU => {
            EU || (EU = !0, RU(), nU(!0), (0, HU.E)(UU, pU, performance.now() - MU))
          },
          PU = DU ? () => {} : vU.whenShown((() => {
            FU("cut short as the in-game UI showed")
          })),
          IU = XU.n.subscribe("appManagerUpdated|isAppSkipped", (pU => {
            if (pU && CU && hU && null !== fU) aU = fU, CU = !1, WU = !0, cU(), cU = () => {}, RU(), lU = () => {}, VU(!0), TU = aU, (0, HU.E)(UU, "paused by a full-screen prompt", performance.now() - MU);
            else if (pU && CU) FU("cut short by a full-screen prompt");
            else if (!pU && null !== TU) {
              const UU = TU;
              TU = null, UU()
            }
            var aU
          }));
        return CU && dU.e.get("isAppSkipped") && FU("cut short by a full-screen prompt"), EU || pU({
          over: () => EU,
          paused: () => WU,
          afterFrames: UU => {
            WU || (cU = KU((() => {
              EU || WU || UU()
            })))
          },
          whenShown: UU => {
            const pU = () => {
              EU || (CU = !0, WU ? (WU = !1, UU(), VU(!1)) : (MU = performance.now(), UU()))
            };
            hU && (fU = pU), bU = vU.whenShown((() => {
              dU.e.get("isAppSkipped") ? TU = pU : pU()
            }))
          },
          whenIdle: UU => {
            WU || (lU = rU(qU ??= (0, sU.c)(), (pU => {
              EU || WU ? pU() : UU(pU)
            })))
          },
          after: (UU, pU) => {
            aU = setTimeout((() => {
              EU || pU()
            }), UU)
          },
          finish: FU
        }), () => {
          EU = !0, clearTimeout(aU), cU(), RU(), PU(), bU(), XU.n.unsubscribe(IU)
        }
      }), []), !AU && !MU
    }
  },
  11328: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => AU
    });
    var EU = aU(76);
    const cU = "data-tab-swipe-ignore",
      XU = {
        [cU]: ""
      },
      dU = 60,
      HU = 2.5,
      sU = 700,
      hU = 24,
      DU = `input, textarea, select, [contenteditable], [${cU}]`;

    function vU(UU, pU) {
      for (let aU = UU; null !== aU && aU !== pU; aU = aU.parentElement)
        if (aU.scrollWidth > aU.clientWidth + 1) {
          const UU = getComputedStyle(aU).overflowX;
          if ("auto" === UU || "scroll" === UU) return !0
        } return !1
    }

    function AU(UU, pU, aU) {
      const cU = (0, EU.useRef)(aU);
      cU.current = aU, (0, EU.useEffect)((() => {
        const aU = UU.current;
        if (!pU || null === aU) return;
        let EU = null;
        const XU = UU => {
            EU = null;
            const pU = UU.touches[0];
            1 !== UU.touches.length || !(UU.target instanceof Element) || pU.clientX < hU || pU.clientX > window.innerWidth - hU || null !== UU.target.closest(DU) || (EU = {
              x: pU.clientX,
              y: pU.clientY,
              time: UU.timeStamp,
              target: UU.target
            })
          },
          AU = UU => {
            const pU = EU;
            if (EU = null, null === pU || UU.touches.length > 0 || UU.timeStamp - pU.time > sU) return;
            const XU = UU.changedTouches[0],
              hU = XU.clientX - pU.x,
              DU = XU.clientY - pU.y;
            Math.abs(hU) >= dU && Math.abs(hU) >= HU * Math.abs(DU) && !vU(pU.target, aU) && cU.current(hU < 0 ? 1 : -1)
          },
          nU = () => {
            EU = null
          };
        return aU.addEventListener("touchstart", XU, {
          passive: !0
        }), aU.addEventListener("touchend", AU, {
          passive: !0
        }), aU.addEventListener("touchcancel", nU, {
          passive: !0
        }), () => {
          aU.removeEventListener("touchstart", XU), aU.removeEventListener("touchend", AU), aU.removeEventListener("touchcancel", nU)
        }
      }), [UU, pU])
    }
  },
  13888: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      c: () => HU,
      e: () => hU,
      f: () => sU,
      h: () => dU,
      i: () => cU,
      l: () => EU,
      p: () => MU,
      q: () => vU,
      u: () => DU,
      w: () => AU,
      x: () => nU
    });
    const EU = 14,
      cU = 6,
      XU = (EU + cU) / 2,
      dU = 200,
      HU = dU / 2,
      sU = dU / 2 - 1,
      hU = cU / EU * (dU / 2),
      DU = (UU, pU) => -Math.PI / 2 + 2 * UU * Math.PI / pU,
      vU = (UU, pU, aU) => {
        const EU = 2 * Math.PI / aU;
        return (Math.round((Math.atan2(pU, UU) + Math.PI / 2) / EU) % aU + aU) % aU
      },
      AU = .5,
      nU = (UU, pU, aU) => Math.hypot(UU.x, UU.y) < AU ? aU : vU(UU.x, UU.y, pU),
      MU = (UU, pU, aU, EU, cU) => {
        const XU = Math.PI / pU,
          dU = DU(UU, pU),
          HU = dU - XU,
          sU = dU + XU,
          hU = (UU, pU) => `${aU+UU*Math.cos(pU)} ${aU+UU*Math.sin(pU)}`;
        return [`M ${hU(EU,HU)}`, `L ${hU(cU,HU)}`, `A ${cU} ${cU} 0 0 1 ${hU(cU,sU)}`, `L ${hU(EU,sU)}`, `A ${EU} ${EU} 0 0 0 ${hU(EU,HU)}`, "Z"].join(" ")
      }
  },
  13903: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      h: () => nU,
      k: () => MU
    });
    var EU = aU(76),
      cU = aU(28),
      XU = aU(13909),
      dU = aU(13914),
      HU = aU(5881),
      sU = aU(13883),
      hU = aU(13921),
      DU = aU(2387);
    const vU = 150,
      AU = 1e3;

    function nU() {
      const UU = (0, DU.k)("wheelClosedDraw");
      return "zero" === UU || "off" === UU ? UU : "nearZero"
    }

    function MU(UU, pU) {
      const [aU, DU] = (0, EU.useState)(!1), [MU, KU] = (0, EU.useState)(!1), [VU, bU] = (0, EU.useState)(null), [CU, rU] = (0, EU.useState)(0), TU = (0, EU.useRef)(null), fU = (0, EU.useRef)(UU);
      fU.current = UU;
      const WU = (0, EU.useRef)(pU);
      WU.current = pU;
      const qU = (0, EU.useRef)(!1),
        lU = (0, EU.useCallback)((() => {
          qU.current && (qU.current = !1, (0, hU.l)(fU.current))
        }), []);
      (0, EU.useEffect)((() => lU), [lU]);
      const RU = (0, EU.useCallback)((UU => {
        const pU = TU.current;
        qU.current = !0, (0, hU.u)(UU, fU.current, null !== pU), null !== pU && (pU(), rU((UU => UU + 1))), DU(!0)
      }), []);
      return (0, EU.useEffect)((() => {
        const UU = nU();
        if ("off" === UU) return void(0, hU.j)();
        const pU = "nearZero" === UU,
          aU = pU ? "closed draw" : "closed raster at opacity 0",
          EU = (0, XU.c)(),
          MU = performance.now();
        let VU, CU = !1,
          rU = () => {},
          qU = () => {};
        const lU = () => {
            rU(), qU(), clearTimeout(VU)
          },
          RU = UU => {
            CU = !0, EU.stop(), (0, hU.n)(UU, performance.now() - MU, pU ? .004 : 0)
          },
          FU = UU => {
            rU = (0, dU.j)(EU, (pU => {
              if (WU.current() || cU.e.get("isAppSkipped")) return pU(), void(VU = setTimeout((() => {
                FU(UU)
              }), AU));
              UU(pU)
            }))
          },
          PU = () => {
            FU((UU => {
              if ((0, HU.n)("emote wheel highlight")) return UU(), void RU("its highlight drawn in the join's waits");
              const EU = (0, sU.t)(fU.current);
              if (EU < 0) return UU(), void RU("with no emote to highlight");
              const cU = () => {
                TU.current = null, bU(null), KU(!1)
              };
              TU.current = () => {
                lU(), cU(), PU()
              }, KU(pU), bU(EU);
              const XU = (0, HU.q)("emote wheel highlight");
              qU = (0, dU.c)((() => {
                VU = setTimeout((() => {
                  cU(), (0, hU.r)(aU, fU.current), pU && XU(), UU(), RU("with its highlight")
                }), vU)
              }))
            }))
          };
        return FU((UU => {
          DU(!0), KU(pU);
          const EU = (0, HU.q)("emote wheel closed");
          qU = (0, dU.c)((() => {
            KU(!1), (0, hU.r)(aU, fU.current), pU && EU(), UU(), (0, HU.n)("emote wheel highlight") ? RU("its highlight drawn in the join's waits") : (0, dU.e)((0, sU.h)(fU.current), dU.b).then((() => {
              CU || PU()
            }))
          }))
        })), () => {
          CU = !0, lU(), EU.stop(), TU.current = null
        }
      }), []), {
        keptInPlace: aU,
        closedDrawing: MU,
        closedHighlightSlotIdx: VU,
        faceKey: CU,
        noteOpen: RU,
        noteClose: lU
      }
    }
  },
  13960: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(76),
      cU = aU(13855),
      XU = aU(5093);

    function dU() {
      const UU = (0, XU.h)("shopInfo"),
        [, pU] = (0, EU.useState)((() => (0, cU.b)(UU)));
      return (0, XU.g)("shopInfo", (UU => {
        pU((0, cU.b)(UU))
      })), !(0, cU.b)(UU)
    }
  },
  13817: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => dU,
      i: () => HU,
      k: () => cU
    });
    var EU = aU(13823);
    const cU = UU => {
        const pU = [];
        UU.holdingGun && pU.push({
          kind: "reload"
        }), UU.touchscreenActionButton && pU.push({
          kind: "touchButton",
          label: UU.touchscreenActionButton
        });
        for (const XU of null !== (aU = null === (cU = UU.customButtons) || void 0 === cU ? void 0 : cU.filter(EU.f)) && void 0 !== aU ? aU : []) {
          var aU, cU;
          pU.push({
            kind: "customButton",
            id: XU.id,
            icon: XU.icon,
            description: XU.description
          })
        }
        return pU
      },
      XU = UU => UU.length >= 2,
      dU = UU => "specialAction" !== UU.kind,
      HU = (UU, pU) => {
        if (null === UU || null === pU) return UU === pU;
        if (UU.kind !== pU.kind) return !1;
        switch (UU.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return UU.action === pU.action;
          case "customButton":
            return UU.id === pU.id && UU.icon === pU.icon;
          case "touchButton":
            return UU.label === pU.label
        }
      }
  },
  13808: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      f: () => nU,
      g: () => vU,
      h: () => MU
    });
    var EU = aU(76),
      cU = aU(31),
      XU = aU(2010),
      dU = aU(13817),
      HU = aU(13830);
    let sU = null;
    const hU = () => sU,
      DU = UU => {
        (0, dU.i)(sU, UU) || (sU = UU, cU.n.Ov(HU.g, sU))
      },
      vU = () => {
        const [UU, pU] = (0, EU.useState)(hU);
        return (0, XU.c)(HU.g, pU), UU
      };
    let AU = !1;
    const nU = UU => {
        UU !== AU && (AU = UU, cU.n.Ov(HU.i, UU))
      },
      MU = () => {
        const [UU, pU] = (0, EU.useState)(AU);
        return (0, XU.c)(HU.i, pU), UU
      }
  },
  13830: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      g: () => EU,
      i: () => cU,
      j: () => HU,
      k: () => sU,
      l: () => hU,
      n: () => dU
    });
    const EU = "controllerActionHintChanged",
      cU = "controllerActionWheelHintChanged",
      XU = "controllerOpenChat",
      dU = "controllerSneakToggledChanged",
      HU = "controllerAttackLatchedChanged",
      sU = "controllerDropStackHoldChanged",
      hU = "controllerPickBlockHintChanged"
  },
  13760: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      g: () => XU,
      j: () => sU,
      k: () => HU
    });
    var EU = aU(2010),
      cU = aU(1961);
    const XU = "controllerInventoryCursorChanged",
      dU = {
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
      HU = () => {
        var UU, pU;
        return (0, EU.e)(XU, null !== (UU = null === (pU = (0, cU.g)()) || void 0 === pU ? void 0 : pU.getInventoryCursorState()) && void 0 !== UU ? UU : dU)
      },
      sU = () => {
        var UU, pU;
        return null !== (UU = null === (pU = (0, cU.g)()) || void 0 === pU ? void 0 : pU.isPadSteppingSlots()) && void 0 !== UU && UU
      }
  },
  13753: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => AU,
      c: () => HU,
      g: () => sU,
      h: () => dU,
      k: () => XU,
      l: () => DU,
      m: () => vU
    });
    let EU = null;
    const cU = new Set,
      XU = UU => (EU = UU, () => {
        if (EU === UU) {
          EU = null;
          for (const UU of cU) UU()
        }
      }),
      dU = UU => (cU.add(UU), () => {
        cU.delete(UU)
      }),
      HU = () => EU,
      sU = () => null !== EU;
    let hU = null;
    const DU = UU => {
        hU = UU
      },
      vU = () => {
        const UU = hU;
        return hU = null, UU
      },
      AU = (UU, pU) => {
        var aU, EU;
        return null !== (aU = null !== (EU = UU.find((UU => UU.element === pU))) && void 0 !== EU ? EU : UU.find((UU => UU.element.contains(pU)))) && void 0 !== aU ? aU : null
      }
  },
  13765: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      f: () => dU
    });
    var EU = aU(76);
    const cU = new WeakMap,
      XU = UU => {
        var pU, aU;
        return null !== (pU = null === (aU = cU.get(UU)) || void 0 === aU ? void 0 : aU.current) && void 0 !== pU ? pU : null
      },
      dU = (UU, pU) => {
        const aU = (0, EU.useRef)(pU);
        aU.current = pU;
        const XU = (0, EU.useRef)(null);
        (0, EU.useEffect)((() => {
          const pU = UU.current,
            EU = XU.current;
          pU !== EU && (EU && cU.get(EU) === aU && cU.delete(EU), XU.current = pU, pU && cU.set(pU, aU))
        })), (0, EU.useEffect)((() => () => {
          const UU = XU.current;
          UU && cU.get(UU) === aU && cU.delete(UU), XU.current = null
        }), [])
      }
  },
  13949: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      h: () => sU,
      j: () => HU
    });
    aU(31);
    var EU = aU(2751),
      cU = aU(1961),
      XU = aU(1944);
    const dU = UU => {
        var pU, aU;
        return (0, XU.m)() && null !== (pU = null === (aU = (0, cU.g)()) || void 0 === aU ? void 0 : aU.getGlyphForNoaAction(UU)) && void 0 !== pU ? pU : null
      },
      HU = "controllerGlyph:",
      sU = UU => UU.startsWith(HU);
    XU.e, EU.h, EU.d
  },
  13744: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      f: () => EU
    });
    const EU = "controllerOpenKeyboard",
      cU = "controllerKeyboardVisible"
  },
  13875: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => CU,
      f: () => WU,
      g: () => fU,
      j: () => TU,
      n: () => qU,
      r: () => lU
    });
    var EU = aU(153),
      cU = aU(76),
      XU = aU(2010),
      dU = aU(1609),
      HU = aU(31),
      sU = aU(43),
      hU = aU(13872);
    const DU = "quickChatPhrases",
      vU = "quickChatCustomPhrasesChanged",
      AU = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      nU = UU => {
        if ("string" !== typeof UU) return null;
        const pU = UU.trim().slice(0, EU.Vc).trim();
        return "" === pU || pU.startsWith("/") ? null : pU
      },
      MU = UU => {
        const pU = {};
        if (!Array.isArray(UU)) return pU;
        for (const aU of UU) {
          if (!Array.isArray(aU)) continue;
          const UU = hU.f.find((UU => AU[UU] === aU[0])),
            EU = nU(aU[1]);
          void 0 !== UU && null !== EU && (pU[UU] = EU)
        }
        return pU
      },
      KU = UU => hU.f.flatMap((pU => {
        const aU = UU[pU];
        return void 0 === aU ? [] : [
          [AU[pU], aU]
        ]
      }));
    let VU = MU(sU.g.getItem(DU));
    const bU = () => {
      VU = MU(sU.g.getItem(DU))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (UU => {
      UU.key !== sU.g.userKeyToStorageKey(DU) && null !== UU.key || (bU(), HU.n.Ov(vU, VU))
    }));
    const CU = () => VU,
      rU = UU => {
        VU = UU;
        const pU = KU(UU);
        0 === pU.length ? sU.g.removeItem(DU) : sU.g.setItem(DU, pU), HU.n.Ov(vU, UU)
      },
      TU = (UU, pU, aU) => {
        const EU = nU(pU),
          cU = {
            ...VU
          };
        null === EU || EU === aU ? delete cU[UU] : cU[UU] = EU, cU[UU] !== VU[UU] && rU(cU)
      },
      fU = UU => {
        if (void 0 !== VU[UU]) {
          const pU = {
            ...VU
          };
          delete pU[UU], rU(pU)
        }
      },
      WU = () => {
        Object.keys(VU).length > 0 && rU({})
      },
      qU = () => (0, XU.e)(vU, VU),
      lU = () => {
        const {
          t: UU
        } = (0, dU.J)(), pU = qU();
        return (0, cU.useMemo)((() => hU.f.map((aU => {
          var EU;
          return null !== (EU = pU[aU]) && void 0 !== EU ? EU : UU(aU)
        }))), [UU, pU])
      }
  },
  13872: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => EU,
      i: () => cU
    });
    const EU = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const cU = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(UU) {
          return !(UU - this.lastSendMs < 2e3) && (this.lastSendMs = UU, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      XU = (UU, pU, aU) => {
        if (!UU.startsWith("/")) return [];
        const EU = [];
        for (let cU = pU.length - 1; cU >= 0 && EU.length < aU; cU--) {
          const aU = pU[cU].trim();
          aU.startsWith(UU) && aU !== UU && !EU.includes(aU) && EU.push(aU)
        }
        return EU
      }
  },
  13227: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      g: () => sU,
      i: () => XU
    });
    const EU = (UU, pU) => {
        var aU, EU;
        return null !== (aU = UU && (null === (EU = Object.getOwnPropertyDescriptor(UU, pU)) || void 0 === EU ? void 0 : EU.get)) && void 0 !== aU ? aU : null
      },
      cU = UU => {
        const pU = UU.vendorName;
        return "string" === typeof pU ? pU : void 0
      },
      XU = UU => {
        const pU = UU;
        return {
          index: pU.index,
          id: pU.id,
          connected: pU.connected,
          mapping: pU.mapping,
          buttons: Array.from(pU.buttons, (UU => ({
            pressed: UU.pressed,
            value: UU.value
          }))),
          axes: Array.from(pU.axes),
          vendorName: cU(UU)
        }
      },
      dU = ((UU, pU) => {
        const aU = EU(UU, "index"),
          XU = EU(UU, "id"),
          dU = EU(UU, "connected"),
          HU = EU(UU, "mapping"),
          sU = EU(UU, "buttons"),
          hU = EU(UU, "axes"),
          DU = EU(pU, "pressed"),
          vU = EU(pU, "value");
        return aU && XU && dU && HU && sU && hU && DU && vU ? UU => {
          const pU = sU.call(UU),
            EU = hU.call(UU),
            AU = {
              index: Number(aU.call(UU)),
              id: String(XU.call(UU)),
              connected: !0 === dU.call(UU),
              mapping: String(HU.call(UU)),
              buttons: [],
              axes: [],
              vendorName: cU(UU)
            };
          for (let aU = 0; aU < pU.length; aU++) AU.buttons.push({
            pressed: !0 === DU.call(pU[aU]),
            value: Number(vU.call(pU[aU]))
          });
          for (let aU = 0; aU < EU.length; aU++) AU.axes.push(Number(EU[aU]));
          return AU
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      HU = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      sU = () => HU ? HU.call(navigator) : []
  },
  13963: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU
    });
    var EU = aU(28),
      cU = aU(3233),
      XU = aU(1897),
      dU = aU(1944);
    const HU = async () => {
      if ((0, dU.m)()) {
        if (!0 !== await XU.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== EU.e.get("gameState")) return
      }(0, cU.f)()
    }
  },
  13221: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      f: () => EU,
      i: () => XU,
      m: () => cU
    });
    const EU = {
        min: .1,
        max: .3
      },
      cU = 1e3,
      XU = 100;
    class dU {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(UU, pU) {
        const aU = null === this.lastMs ? 0 : Math.min(Math.max(0, pU - this.lastMs), XU);
        this.lastMs = pU;
        const dU = Math.hypot(UU.x, UU.y);
        if (dU >= EU.max) return this.anchor = null, void(this.returning = !0);
        dU >= EU.min || (this.returning = !1);
        const HU = this.anchor;
        if (!HU || Math.hypot(UU.x - HU.x, UU.y - HU.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: UU.x,
          y: UU.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += aU, this.steadyMs < cU) return;
        const sU = Math.max(dU, Math.hypot(HU.x, HU.y));
        sU < EU.min ? this.deadzone = 0 : this.returning && (this.deadzone = sU + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(UU) {
        return Math.hypot(UU.x, UU.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : UU
      }
    }
  },
  13231: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU
    });
    const EU = UU => {
        const pU = 0 !== UU;
        return {
          up: pU && (UU >= -1 && UU < -.7 || UU >= .95 && UU <= 1),
          right: pU && UU >= -.75 && UU < -.1,
          down: pU && UU >= -.2 && UU < .45,
          left: pU && UU >= .4 && UU <= 1
        }
      },
      cU = UU => ({
        pressed: UU,
        value: UU ? 1 : 0
      }),
      XU = UU => {
        const pU = pU => {
            var aU;
            return null !== (aU = UU.buttons[pU]) && void 0 !== aU ? aU : cU(!1)
          },
          aU = pU => {
            var aU;
            return null !== (aU = UU.axes[pU]) && void 0 !== aU ? aU : 0
          },
          XU = UU.axes.length > 9,
          dU = XU ? EU(aU(9)) : {
            up: aU(5) < -.5,
            down: aU(5) > .5,
            left: aU(4) < -.5,
            right: aU(4) > .5
          };
        return {
          ...UU,
          mapping: "standard",
          buttons: [pU(1), pU(2), pU(0), pU(3), pU(4), pU(5), pU(6), pU(7), pU(8), pU(9), pU(10), pU(11), cU(dU.up), cU(dU.down), cU(dU.left), cU(dU.right), pU(12)],
          axes: [aU(0), aU(1), aU(2), aU(XU ? 5 : 3)]
        }
      }
  },
  13782: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => cU
    });
    let EU = null;
    const cU = function(UU) {
        const pU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return EU = pU, () => {
          EU === pU && (EU = null)
        }
      },
      XU = () => {
        var UU;
        return null !== (UU = EU) && void 0 !== UU && UU.canCycle() ? EU.cycle : null
      }
  },
  13896: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      f: () => dU,
      j: () => XU,
      n: () => EU,
      q: () => HU,
      t: () => hU,
      v: () => DU
    });
    const EU = "controllerActionWheelOpen",
      cU = "controllerActionWheelAim",
      XU = "controllerActionWheelCommit",
      dU = "controllerActionWheelClose",
      HU = "controllerActionWheelPick";
    let sU = !1;
    const hU = () => sU,
      DU = UU => {
        sU = UU
      }
  },
  13894: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => cU
    });
    let EU = 0;
    const cU = () => {
        EU++
      },
      XU = () => EU
  },
  13779: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU,
      i: () => cU,
      j: () => dU,
      k: () => XU,
      o: () => EU,
      s: () => hU
    });
    const EU = "controllerQuickChatWheelOpen",
      cU = "controllerQuickChatWheelAim",
      XU = "controllerQuickChatWheelCommit",
      dU = "controllerQuickChatWheelClose";
    let HU = !1;
    const sU = () => HU,
      hU = UU => {
        HU = UU
      }
  },
  13909: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU
    });
    var EU = aU(1705),
      cU = aU(1685),
      XU = aU(13227),
      dU = aU(1963),
      HU = aU(13221),
      sU = aU(1966),
      hU = aU(13231),
      DU = aU(1288);
    const vU = 2e3,
      AU = 300,
      nU = .25,
      MU = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      KU = ["pointermove", "touchmove"];

    function VU() {
      let UU = performance.now();
      const pU = bU((0, dU.d)()),
        aU = new Set,
        XU = new Set,
        HU = pU => {
          UU = performance.now(), pU instanceof KeyboardEvent ? "keyup" === pU.type ? ("Meta" === pU.key && aU.clear(), aU.delete(pU.code)) : pU.metaKey || aU.add(pU.code) : "pointerdown" === pU.type ? XU.add(pU.pointerId) : "pointerup" !== pU.type && "pointercancel" !== pU.type || XU.delete(pU.pointerId)
        },
        sU = () => {
          aU.clear(), XU.clear()
        };
      for (const EU of MU) window.addEventListener(EU, HU, {
        capture: !0,
        passive: !0
      });
      const hU = KU.map((UU => (0, DU.d)(UU, HU)));
      return window.addEventListener("blur", sU), {
        pollMsUntilIdle: () => {
          const dU = performance.now();
          return (aU.size > 0 || XU.size > 0 || "visible" !== document.visibilityState || (0, cU.h)(document.activeElement) || pU()) && (UU = dU), Math.max(0, UU + ((0, EU.n)() ? AU : vU) - dU)
        },
        stop: () => {
          for (const UU of MU) window.removeEventListener(UU, HU, {
            capture: !0
          });
          for (const UU of hU) UU();
          window.removeEventListener("blur", sU)
        }
      }
    }

    function bU(UU) {
      const pU = new Map,
        aU = (aU, EU, cU) => {
          var XU;
          if ("standard" === aU.mapping) return aU.axes.slice(0, 4);
          if (!(0, dU.b)(aU, UU)) return [];
          const sU = `${EU}:${aU.id}`,
            hU = null !== (XU = pU.get(sU)) && void 0 !== XU ? XU : {
              sinceMs: [null, null, null, null],
              counts: [!1, !1, !1, !1]
            };
          return pU.set(sU, hU), aU.axes.slice(0, 4).map(((UU, pU) => {
            if (!hU.counts[pU]) {
              var aU;
              const EU = Math.abs(UU) <= nU ? null !== (aU = hU.sinceMs[pU]) && void 0 !== aU ? aU : cU : null;
              hU.sinceMs[pU] = EU, hU.counts[pU] = null !== EU && cU - EU >= HU.m
            }
            return hU.counts[pU] ? UU : 0
          }))
        };
      return () => CU(aU)
    }

    function CU(UU) {
      let pU = [];
      try {
        pU = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
      } catch {
        return !1
      }
      const aU = performance.now();
      for (const [EU, cU] of Array.from(pU).entries()) {
        if (!cU) continue;
        const pU = (0, XU.i)(cU),
          dU = (0, sU.e)(pU) ? (0, hU.d)(pU) : pU,
          HU = UU(dU, EU, aU);
        if (dU.buttons.some((UU => UU.pressed)) || HU.some((UU => Math.abs(UU) > nU))) return !0
      }
      return !1
    }
  },
  14002: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      f: () => sU
    });
    var EU = aU(28),
      cU = aU(1846),
      XU = aU(106);
    const dU = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function HU() {
      return (0, XU.isMobile)() && "function" === typeof navigator.vibrate
    }
    const sU = new class {
      constructor(UU) {
        this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(UU, pU) {
        var aU;
        if (!this.deps.enabled()) return;
        const EU = dU[UU],
          cU = null !== pU && void 0 !== pU ? pU : EU.pattern;
        if (null === cU) return void console.warn("No vibration pattern for", UU);
        const XU = this.deps.now();
        XU - this.lastAnyAt < 40 && EU.priority < this.playingPriority || XU - (null !== (aU = this.lastAt.get(UU)) && void 0 !== aU ? aU : -1 / 0) < EU.minGapMs || XU < this.playingUntil && EU.priority < this.playingPriority || (this.lastAt.set(UU, XU), this.lastAnyAt = XU, this.playingUntil = XU + cU.reduce(((UU, pU) => UU + pU), 0), this.playingPriority = EU.priority, this.deps.vibrate(cU))
      }
    }({
      vibrate: UU => {
        navigator.vibrate([...UU])
      },
      now: () => performance.now(),
      enabled: () => HU() && EU.e.get("isTouchScreen") && EU.e.get("clientEscMenuOptions").vibration && !(0, cU.f)()
    })
  },
  13855: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(13863),
      cU = aU(455),
      XU = aU(871);

    function dU(UU) {
      var pU, aU;
      if ((0, cU.I)(UU)) return !0;
      const dU = null !== (pU = null === (aU = XU.siteUsedData[XU.siteUsed]) || void 0 === aU ? void 0 : aU.adConfig.showRewardedAds) && void 0 !== pU && pU;
      for (const cU in UU) {
        const pU = UU[cU];
        if (null !== pU && void 0 !== pU && pU.items)
          for (const UU in pU.items)
            if ((0, EU.k)(pU.items[UU], dU)) return !1
      }
      return !0
    }
  },
  13863: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      h: () => XU,
      i: () => HU,
      k: () => cU,
      n: () => vU
    });
    var EU = aU(13869);

    function cU(UU, pU) {
      return !UU.hidden && (pU || !UU.isRewardedAd)
    }

    function XU(UU) {
      return "object" === typeof UU ? UU.option : UU
    }

    function dU(UU, pU) {
      var aU;
      if ("dropdown" === (null === (aU = UU.userInput) || void 0 === aU ? void 0 : aU.type) && "object" === typeof UU.userInput.dropdownOptions[0]) {
        for (const aU of UU.userInput.dropdownOptions)
          if (XU(aU) === pU) return "object" === typeof aU ? aU.cost : UU.cost;
        console.error("Didn't find matching option for dropdown item. Item:", UU, "input:", pU)
      }
      return UU.cost
    }

    function HU(UU, pU, aU) {
      var EU;
      const cU = null !== (EU = aU.excludedPlayers) && void 0 !== EU ? EU : [pU];
      return UU.filter((UU => !cU.includes(UU)))
    }
    const sU = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      hU = 32;

    function DU(UU) {
      return UU.length <= hU && sU.test(UU)
    }

    function vU(UU, pU) {
      var aU, cU, XU, dU;
      return "number" === (null === (aU = UU.userInput) || void 0 === aU ? void 0 : aU.type) && "string" === typeof pU && (!("" !== pU && pU !== UU.userInput.initialValue && !DU(pU)) || "creator" === (null === (cU = UU.smp) || void 0 === cU ? void 0 : cU.kind) && null !== (XU = null === (dU = (0, EU.n)(pU)) || void 0 === dU ? void 0 : dU.every(DU)) && void 0 !== XU && XU)
    }
  },
  13869: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => EU,
      i: () => sU,
      j: () => dU,
      n: () => cU
    });
    const EU = "|";

    function cU(UU) {
      const pU = UU.indexOf(EU);
      return -1 === pU ? null : [UU.slice(0, pU), UU.slice(pU + 1)]
    }
    const XU = "*";

    function dU(UU, pU) {
      const aU = Math.max(0, pU - UU.taxFreeAllowance);
      return Math.ceil(Math.round(aU * UU.rate * 1e6) / 1e6)
    }
    const HU = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function sU(UU) {
      for (const {
          threshold: pU,
          suffix: aU
        }
        of HU)
        if (UU >= pU) {
          const EU = UU / pU;
          return EU >= 100 ? `${Math.floor(EU)}${aU}` : EU >= 10 ? `${EU.toFixed(1).replace(/\.0$/,"")}${aU}` : `${EU.toFixed(2).replace(/\.?0+$/,"")}${aU}`
        } return String(UU)
    }
  },
  13944: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
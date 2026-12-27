export const id = 226;
export const ids = [226];
export const modules = {
  13419: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => zZ,
      d: () => uZ,
      h: () => qZ,
      k: () => vZ,
      m: () => KZ,
      q: () => CZ
    });
    QZ(74);
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(764),
      pZ = QZ(3354),
      yZ = QZ(1509),
      rZ = QZ(5396),
      NZ = QZ(13428),
      gZ = QZ(1395);

    function IZ(ZZ) {
      return (0, NZ.s)(ZZ, GZ.j, NZ.d, NZ.h, NZ.l)
    }

    function CZ(ZZ) {
      const fZ = [];
      for (let aZ = 0; aZ < GZ.j; aZ++) {
        var QZ;
        fZ.push(null !== (QZ = ZZ[aZ]) && void 0 !== QZ ? QZ : null)
      }
      return fZ
    }

    function KZ(ZZ) {
      return ZZ.findIndex((ZZ => null !== ZZ))
    }

    function vZ(ZZ) {
      let {
        closed: fZ,
        closedDrawing: QZ,
        closedHighlight: aZ,
        pad: GZ = !1
      } = ZZ;
      return sZ()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: GZ,
        EmoteWheelOverlayClosed: fZ,
        EmoteWheelOverlayClosedDrawing: fZ && QZ,
        EmoteWheelOverlayClosedHighlight: fZ && aZ
      })
    }

    function uZ(ZZ) {
      return ZZ.flatMap((ZZ => {
        const fZ = null !== ZZ ? (0, rZ.e)("emote", ZZ) : null;
        return null !== fZ ? [fZ] : []
      }))
    }

    function qZ(ZZ, fZ, QZ) {
      const aZ = null !== fZ ? ZZ[fZ] : null;
      return null !== aZ ? (0, pZ.i)(aZ).displayName : QZ("emotes:pickEmote")
    }

    function zZ(ZZ) {
      let {
        slots: fZ,
        highlightedSlotIdx: QZ,
        centreLabel: aZ,
        onSelect: CZ
      } = ZZ;
      const {
        t: KZ
      } = (0, yZ.J)();
      return (0, gZ.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * NZ.p + "rem",
          height: 2 * NZ.p + "rem"
        },
        children: [(0, gZ.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${NZ.n} ${NZ.n}`,
          children: [fZ.map(((ZZ, fZ) => (0, gZ.jsx)("path", {
            d: IZ(fZ),
            className: sZ()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: fZ === QZ,
              EmoteWheelWedgeDisabled: null === ZZ
            }),
            onClick: fZ => {
              fZ.stopPropagation(), null !== ZZ && (null === CZ || void 0 === CZ || CZ(ZZ))
            },
            "aria-label": null !== ZZ ? (0, pZ.i)(ZZ).displayName : KZ("emotes:emptySlot")
          }, fZ))), (0, gZ.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: NZ.d,
            cy: NZ.d,
            r: NZ.l
          }), (0, gZ.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: NZ.d,
            cy: NZ.d,
            r: NZ.h
          }), null !== QZ && (0, gZ.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: IZ(QZ)
          })]
        }), fZ.map(((ZZ, fZ) => {
          const aZ = (0, NZ.v)(fZ, GZ.j),
            pZ = NZ.b * Math.cos(aZ),
            yZ = NZ.b * Math.sin(aZ);
          return (0, gZ.jsx)("div", {
            className: sZ()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: fZ === QZ,
              EmoteWheelSlotIconDisabled: null === ZZ
            }),
            style: {
              left: `calc(50% + ${pZ}rem)`,
              top: `calc(50% + ${yZ}rem)`,
              backgroundImage: null !== ZZ ? `url(${(0,rZ.e)("emote",ZZ)})` : void 0
            },
            "aria-hidden": !0
          }, fZ)
        })), (0, gZ.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: aZ
        })]
      })
    }
  },
  13416: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => MZ,
      g: () => SZ,
      j: () => LZ
    });
    var aZ = QZ(74),
      sZ = QZ(7450),
      GZ = QZ(1422),
      pZ = QZ(1900),
      yZ = QZ(23),
      rZ = QZ(6844),
      NZ = QZ(3354),
      gZ = QZ(764),
      IZ = QZ(2637),
      CZ = QZ(2696),
      KZ = QZ(1509),
      vZ = QZ(20),
      uZ = QZ(2126),
      qZ = QZ(13419),
      zZ = QZ(13432),
      hZ = QZ(13428),
      oZ = QZ(13437),
      nZ = QZ(13322),
      JZ = QZ(13441),
      cZ = QZ(4910),
      bZ = QZ(13449),
      AZ = (QZ(13477), QZ(1395));
    let WZ = null;

    function SZ() {
      return null !== WZ
    }

    function LZ() {
      return "pad" === WZ
    }

    function eZ() {
      return "inGame" === vZ.e.get("gameState") && !(0, uZ.o)()
    }
    const MZ = (0, aZ.memo)((function() {
      const {
        t: ZZ
      } = (0, KZ.J)(), {
        userContext: fZ
      } = (0, GZ.d)(), [QZ, vZ] = (0, aZ.useState)(null), [LZ, MZ] = (0, aZ.useState)(null), XZ = (0, aZ.useRef)(null), dZ = (0, aZ.useCallback)((ZZ => {
        XZ.current = ZZ, MZ(ZZ)
      }), []), EZ = (0, aZ.useRef)(0), tZ = (0, aZ.useRef)(null), iZ = (0, aZ.useRef)({
        x: 0,
        y: 0
      }), HZ = (0, aZ.useRef)(null), [PZ, UZ] = (0, aZ.useState)(0), kZ = (0, aZ.useMemo)((() => {
        const ZZ = (0, cZ.s)(fZ);
        return (0, qZ.q)(ZZ)
      }), [fZ, PZ, fZ.getOwnedCosmeticPacks(), fZ.dailyDrop]), {
        keptInPlace: VZ,
        closedDrawing: DZ,
        closedHighlightSlotIdx: YZ,
        faceKey: OZ,
        noteOpen: FZ,
        noteClose: TZ
      } = (0, bZ.g)(kZ, SZ);
      (0, CZ.c)("cosmeticsUpdated", (ZZ => {
        ZZ.some((ZZ => ZZ.local && "emote" === ZZ.JZ)) && UZ((ZZ => ZZ + 1))
      }));
      const RZ = (0, aZ.useRef)(!1),
        mZ = (0, aZ.useCallback)((function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ZZ && (0, oZ.h)(), RZ.current = fZ, FZ(ZZ), iZ.current = {
            x: 0,
            y: 0
          }, dZ(null), vZ(ZZ)
        }), [dZ, FZ]),
        lZ = (0, aZ.useCallback)((() => {
          TZ(), vZ(null), dZ(null), iZ.current = {
            x: 0,
            y: 0
          }
        }), [dZ, TZ]),
        xZ = (0, aZ.useCallback)((ZZ => {
          if (Date.now() < EZ.current) return;
          const fZ = (0, NZ.i)(ZZ),
            QZ = !!fZ.holdUntilMove,
            aZ = QZ ? 600 : Math.ceil(1e3 * fZ.animation.animation_length / NZ.c) + 200;
          EZ.current = Date.now() + aZ, tZ.current = ZZ, IZ.gameBridge.send("playEmote", ZZ), IZ.gameBridge.send("applyTemporaryThirdPerson", QZ ? {} : {
            durationMs: aZ
          })
        }), []);
      (0, pZ.i)("requestToggleEmoteWheel", (() => {
        null === QZ ? eZ() && mZ("click") : lZ()
      })), (0, pZ.i)("requestEmoteWheelHoldOpen", (() => {
        null === QZ && eZ() && mZ((0, zZ.e)() ? "hold" : "click")
      })), (0, pZ.i)("requestEmoteWheelPadOpen", (ZZ => {
        null !== QZ || !eZ() || (0, nZ.d)() || (0, JZ.o)() || mZ("pad", ZZ)
      })), (0, pZ.i)("requestEmoteRepeatLast", (() => {
        if (null !== QZ || !eZ() || (0, nZ.d)() || (0, JZ.o)()) return;
        const ZZ = tZ.current;
        null !== ZZ && kZ.includes(ZZ) ? xZ(ZZ) : mZ("pad", !0)
      }));
      const wZ = () => {
        const ZZ = XZ.current,
          fZ = null !== ZZ ? kZ[ZZ] : null;
        null !== fZ && "pad" === QZ && Date.now() < EZ.current || (lZ(), null !== fZ && xZ(fZ))
      };
      (0, pZ.i)("emoteWheelPadAim", (ZZ => {
        if ("pad" !== QZ) return;
        const fZ = (0, hZ.y)(ZZ, gZ.j, XZ.current);
        dZ(null !== fZ && null !== kZ[fZ] ? fZ : null)
      })), (0, pZ.i)("requestEmoteWheelPadCommit", (ZZ => {
        "pad" !== QZ || ZZ && RZ.current || wZ()
      })), (0, pZ.i)("appManagerUpdated|activeInputDevice", (ZZ => {
        null !== QZ && "pad" === QZ !== ("gamepad" === ZZ) && lZ()
      })), (0, aZ.useLayoutEffect)((() => (WZ = QZ, (0, rZ.y)("emoteWheel", "pad" === QZ), yZ.l.jI(rZ.o), () => {
        WZ = null, (0, rZ.y)("emoteWheel", !1), yZ.l.jI(rZ.o)
      })), [QZ]), (0, pZ.i)("requestEmoteWheelHoldRelease", (() => {
        "hold" === QZ && wZ()
      })), (0, pZ.i)("requestEmoteWheelClose", (() => {
        null !== QZ && lZ()
      })), (0, pZ.i)("appManagerUpdated|gameState", (ZZ => {
        "inGame" !== ZZ && lZ()
      })), (0, pZ.i)("appManagerUpdated|menuStack", (() => {
        (0, uZ.o)() && lZ()
      })), (0, pZ.i)("pointerLockUpdate", (ZZ => {
        ZZ || "hold" !== QZ || lZ()
      })), (0, aZ.useEffect)((() => {
        if (null === QZ) return;
        const ZZ = ZZ => {
          "Escape" === ZZ.key && (ZZ.stopImmediatePropagation(), ZZ.preventDefault(), lZ())
        };
        return document.addEventListener("keydown", ZZ, !0), () => {
          document.removeEventListener("keydown", ZZ, !0)
        }
      }), [QZ, lZ]), (0, sZ.b)(!0, "click" === QZ, "EmoteWheelOverlay"), (0, aZ.useEffect)((() => {
        if ("hold" === QZ) return IZ.gameBridge.send("holdEmoteWheel", !0), () => {
          IZ.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [QZ]), (0, aZ.useEffect)((() => {
        if ("hold" !== QZ) return;
        const ZZ = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          fZ = hZ.p * ZZ,
          aZ = hZ.o * ZZ,
          sZ = ZZ => {
            let QZ = iZ.current.x + ZZ.movementX,
              sZ = iZ.current.y + ZZ.movementY;
            const GZ = Math.hypot(QZ, sZ);
            if (GZ > fZ) {
              const ZZ = fZ / GZ;
              QZ *= ZZ, sZ *= ZZ
            }
            iZ.current = {
              x: QZ,
              y: sZ
            }, dZ(function(ZZ, fZ, QZ, aZ) {
              if (Math.hypot(ZZ, fZ) < QZ) return null;
              const sZ = (0, hZ.u)(ZZ, fZ, gZ.j);
              return null === aZ[sZ] ? null : sZ
            }(QZ, sZ, aZ, kZ))
          };
        return document.addEventListener("mousemove", sZ), () => {
          document.removeEventListener("mousemove", sZ)
        }
      }), [QZ, kZ, dZ]);
      const jZ = null === QZ,
        BZ = !jZ || VZ;
      if ((0, aZ.useLayoutEffect)((() => {
          var ZZ;
          null === (ZZ = HZ.current) || void 0 === ZZ || ZZ.toggleAttribute("inert", jZ)
        }), [jZ, BZ]), !BZ) return null;
      const Zf = jZ ? YZ : "hold" === QZ || "pad" === QZ ? LZ : null,
        ff = (0, qZ.h)(kZ, jZ ? YZ : LZ, ZZ);
      return (0, AZ.jsx)("div", {
        ref: HZ,
        className: (0, qZ.k)({
          closed: jZ,
          closedDrawing: DZ,
          closedHighlight: null !== YZ,
          pad: "pad" === QZ
        }),
        "aria-hidden": !!jZ || void 0,
        onMouseDown: jZ ? void 0 : ZZ => {
          ZZ.target === ZZ.currentTarget && lZ()
        },
        children: (0, AZ.jsx)(qZ.b, {
          slots: kZ,
          highlightedSlotIdx: Zf,
          centreLabel: ff,
          onSelect: jZ ? void 0 : ZZ => {
            lZ(), xZ(ZZ)
          }
        }, OZ)
      })
    }))
  },
  13371: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      h: () => GZ
    });
    var aZ = QZ(2619);
    const sZ = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      GZ = ZZ => "string" === typeof ZZ.icon && "" !== ZZ.icon && "string" === typeof ZZ.keycode && sZ.test(ZZ.keycode),
      pZ = ZZ => "Space" === ZZ ? "_" : aZ.e[ZZ]
  },
  13432: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ
    });
    var aZ = QZ(20);

    function sZ() {
      return !aZ.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13459: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => IZ,
      f: () => uZ,
      j: () => vZ,
      k: () => oZ,
      m: () => qZ,
      p: () => hZ,
      r: () => zZ
    });
    var aZ = QZ(74),
      sZ = QZ(4579),
      GZ = QZ(23),
      pZ = QZ(20),
      yZ = QZ(13464),
      rZ = QZ(13456),
      NZ = QZ(944),
      gZ = QZ(5363);
    const IZ = 2e3,
      CZ = 2,
      KZ = 8;

    function vZ(ZZ, fZ) {
      let {
        lowPriority: QZ = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const aZ = ZZ.map((ZZ => {
        const fZ = new Image;
        return QZ && (fZ.fetchPriority = "low"), fZ.src = ZZ, fZ.decode().catch((() => {}))
      }));
      return new Promise((ZZ => {
        const QZ = setTimeout((() => {
          ZZ("timed out")
        }), fZ);
        Promise.all(aZ).then((() => {
          clearTimeout(QZ), ZZ("decoded")
        }))
      }))
    }

    function uZ(ZZ) {
      let fZ = 0,
        QZ = 0;
      const aZ = () => {
        fZ++, fZ > CZ ? ZZ() : QZ = requestAnimationFrame(aZ)
      };
      return QZ = requestAnimationFrame(aZ), () => {
        cancelAnimationFrame(QZ)
      }
    }

    function qZ(ZZ) {
      let fZ = () => {};
      const QZ = () => {
        fZ = (0, NZ.i)((fZ => {
          fZ.timeRemaining() < KZ ? QZ() : ZZ()
        }))
      };
      return QZ(), () => {
        fZ()
      }
    }

    function zZ(ZZ, fZ) {
      let QZ = () => {},
        aZ = null;
      const sZ = () => {
        QZ = ZZ((() => {
          const ZZ = (0, gZ.i)();
          null !== ZZ ? (aZ = ZZ, fZ(ZZ)) : QZ = (0, gZ.w)(sZ)
        }))
      };
      return sZ(), () => {
        var ZZ;
        QZ(), null === (ZZ = aZ) || void 0 === ZZ || ZZ()
      }
    }

    function hZ(ZZ, fZ) {
      return zZ((fZ => function(ZZ, fZ) {
        let QZ, aZ = !1,
          sZ = () => {};
        const GZ = () => {
          if (aZ) return;
          const pZ = ZZ.pollMsUntilIdle();
          pZ > 0 ? QZ = setTimeout(GZ, pZ) : sZ = (0, NZ.i)((QZ => {
            aZ || (QZ.timeRemaining() < KZ || ZZ.pollMsUntilIdle() > 0 ? GZ() : fZ())
          }))
        };
        return GZ(), () => {
          aZ = !0, clearTimeout(QZ), sZ()
        }
      }(ZZ, fZ)), fZ)
    }

    function oZ(ZZ, fZ) {
      let {
        drawsOnShow: QZ = !1,
        keepsWatching: NZ = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const gZ = QZ || NZ,
        IZ = (0, sZ.k)(),
        [CZ, KZ] = (0, aZ.useState)((() => IZ.shown || !gZ && pZ.e.get("isAppSkipped"))),
        [vZ, qZ] = (0, aZ.useState)(!1);
      return (0, aZ.useEffect)((() => {
        if (CZ) return;
        let QZ, aZ = !1,
          sZ = () => {},
          vZ = performance.now(),
          zZ = () => {},
          oZ = !gZ,
          nZ = null,
          JZ = null,
          cZ = !1,
          bZ = null,
          AZ = () => {};
        const WZ = () => {
            var ZZ;
            AZ(), null === (ZZ = bZ) || void 0 === ZZ || ZZ.stop(), bZ = null
          },
          SZ = fZ => {
            aZ || (aZ = !0, WZ(), KZ(!0), (0, yZ.v)(ZZ, fZ, performance.now() - vZ))
          },
          LZ = gZ ? () => {} : IZ.whenShown((() => {
            SZ("cut short as the in-game UI showed")
          })),
          eZ = GZ.l.subscribe("appManagerUpdated|isAppSkipped", (fZ => {
            if (fZ && oZ && NZ && null !== JZ) QZ = JZ, oZ = !1, cZ = !0, sZ(), sZ = () => {}, WZ(), AZ = () => {}, qZ(!0), nZ = QZ, (0, yZ.v)(ZZ, "paused by a full-screen prompt", performance.now() - vZ);
            else if (fZ && oZ) SZ("cut short by a full-screen prompt");
            else if (!fZ && null !== nZ) {
              const ZZ = nZ;
              nZ = null, ZZ()
            }
            var QZ
          }));
        return oZ && pZ.e.get("isAppSkipped") && SZ("cut short by a full-screen prompt"), aZ || fZ({
          over: () => aZ,
          paused: () => cZ,
          afterFrames: ZZ => {
            cZ || (sZ = uZ((() => {
              aZ || cZ || ZZ()
            })))
          },
          whenShown: ZZ => {
            const fZ = () => {
              aZ || (oZ = !0, cZ ? (cZ = !1, ZZ(), qZ(!1)) : (vZ = performance.now(), ZZ()))
            };
            NZ && (JZ = fZ), zZ = IZ.whenShown((() => {
              pZ.e.get("isAppSkipped") ? nZ = fZ : fZ()
            }))
          },
          whenIdle: ZZ => {
            cZ || (AZ = hZ(bZ ??= (0, rZ.b)(), (fZ => {
              aZ || cZ ? fZ() : ZZ(fZ)
            })))
          },
          after: (ZZ, fZ) => {
            QZ = setTimeout((() => {
              aZ || fZ()
            }), ZZ)
          },
          finish: SZ
        }), () => {
          aZ = !0, clearTimeout(QZ), sZ(), WZ(), LZ(), zZ(), GZ.l.unsubscribe(eZ)
        }
      }), []), !CZ && !vZ
    }
  },
  13428: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => yZ,
      h: () => NZ,
      l: () => rZ,
      n: () => pZ,
      o: () => sZ,
      p: () => aZ,
      s: () => vZ,
      u: () => IZ,
      v: () => gZ,
      w: () => CZ,
      y: () => KZ
    });
    const aZ = 14,
      sZ = 6,
      GZ = (aZ + sZ) / 2,
      pZ = 200,
      yZ = pZ / 2,
      rZ = pZ / 2 - 1,
      NZ = sZ / aZ * (pZ / 2),
      gZ = (ZZ, fZ) => -Math.PI / 2 + 2 * ZZ * Math.PI / fZ,
      IZ = (ZZ, fZ, QZ) => {
        const aZ = 2 * Math.PI / QZ;
        return (Math.round((Math.atan2(fZ, ZZ) + Math.PI / 2) / aZ) % QZ + QZ) % QZ
      },
      CZ = .5,
      KZ = (ZZ, fZ, QZ) => Math.hypot(ZZ.x, ZZ.y) < CZ ? QZ : IZ(ZZ.x, ZZ.y, fZ),
      vZ = (ZZ, fZ, QZ, aZ, sZ) => {
        const GZ = Math.PI / fZ,
          pZ = gZ(ZZ, fZ),
          yZ = pZ - GZ,
          rZ = pZ + GZ,
          NZ = (ZZ, fZ) => `${QZ+ZZ*Math.cos(fZ)} ${QZ+ZZ*Math.sin(fZ)}`;
        return [`M ${NZ(aZ,yZ)}`, `L ${NZ(sZ,yZ)}`, `A ${sZ} ${sZ} 0 0 1 ${NZ(sZ,rZ)}`, `L ${NZ(aZ,rZ)}`, `A ${aZ} ${aZ} 0 0 0 ${NZ(aZ,yZ)}`, "Z"].join(" ")
      }
  },
  13449: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      c: () => KZ,
      g: () => vZ
    });
    var aZ = QZ(74),
      sZ = QZ(20),
      GZ = QZ(13456),
      pZ = QZ(13459),
      yZ = QZ(5363),
      rZ = QZ(13419),
      NZ = QZ(13464),
      gZ = QZ(2275);
    const IZ = 150,
      CZ = 1e3;

    function KZ() {
      const ZZ = (0, gZ.k)("wheelClosedDraw");
      return "zero" === ZZ || "off" === ZZ ? ZZ : "nearZero"
    }

    function vZ(ZZ, fZ) {
      const [QZ, gZ] = (0, aZ.useState)(!1), [vZ, uZ] = (0, aZ.useState)(!1), [qZ, zZ] = (0, aZ.useState)(null), [hZ, oZ] = (0, aZ.useState)(0), nZ = (0, aZ.useRef)(null), JZ = (0, aZ.useRef)(ZZ);
      JZ.current = ZZ;
      const cZ = (0, aZ.useRef)(fZ);
      cZ.current = fZ;
      const bZ = (0, aZ.useRef)(!1),
        AZ = (0, aZ.useCallback)((() => {
          bZ.current && (bZ.current = !1, (0, NZ.i)(JZ.current))
        }), []);
      (0, aZ.useEffect)((() => AZ), [AZ]);
      const WZ = (0, aZ.useCallback)((ZZ => {
        const fZ = nZ.current;
        bZ.current = !0, (0, NZ.o)(ZZ, JZ.current, null !== fZ), null !== fZ && (fZ(), oZ((ZZ => ZZ + 1))), gZ(!0)
      }), []);
      return (0, aZ.useEffect)((() => {
        const ZZ = KZ();
        if ("off" === ZZ) return void(0, NZ.g)();
        const fZ = "nearZero" === ZZ,
          QZ = fZ ? "closed draw" : "closed raster at opacity 0",
          aZ = (0, GZ.b)(),
          vZ = performance.now();
        let qZ, hZ = !1,
          oZ = () => {},
          bZ = () => {};
        const AZ = () => {
            oZ(), bZ(), clearTimeout(qZ)
          },
          WZ = ZZ => {
            hZ = !0, aZ.stop(), (0, NZ.j)(ZZ, performance.now() - vZ, fZ ? .004 : 0)
          },
          SZ = ZZ => {
            oZ = (0, pZ.p)(aZ, (fZ => {
              if (cZ.current() || sZ.e.get("isAppSkipped")) return fZ(), void(qZ = setTimeout((() => {
                SZ(ZZ)
              }), CZ));
              ZZ(fZ)
            }))
          },
          LZ = () => {
            SZ((ZZ => {
              if ((0, yZ.n)("emote wheel highlight")) return ZZ(), void WZ("its highlight drawn in the join's waits");
              const aZ = (0, rZ.m)(JZ.current);
              if (aZ < 0) return ZZ(), void WZ("with no emote to highlight");
              const sZ = () => {
                nZ.current = null, zZ(null), uZ(!1)
              };
              nZ.current = () => {
                AZ(), sZ(), LZ()
              }, uZ(fZ), zZ(aZ);
              const GZ = (0, yZ.o)("emote wheel highlight");
              bZ = (0, pZ.f)((() => {
                qZ = setTimeout((() => {
                  sZ(), (0, NZ.n)(QZ, JZ.current), fZ && GZ(), ZZ(), WZ("with its highlight")
                }), IZ)
              }))
            }))
          };
        return SZ((ZZ => {
          gZ(!0), uZ(fZ);
          const aZ = (0, yZ.o)("emote wheel closed");
          bZ = (0, pZ.f)((() => {
            uZ(!1), (0, NZ.n)(QZ, JZ.current), fZ && aZ(), ZZ(), (0, yZ.n)("emote wheel highlight") ? WZ("its highlight drawn in the join's waits") : (0, pZ.j)((0, rZ.d)(JZ.current), pZ.d).then((() => {
              hZ || LZ()
            }))
          }))
        })), () => {
          hZ = !0, AZ(), aZ.stop(), nZ.current = null
        }
      }), []), {
        keptInPlace: QZ,
        closedDrawing: vZ,
        closedHighlightSlotIdx: qZ,
        faceKey: hZ,
        noteOpen: WZ,
        noteClose: AZ
      }
    }
  },
  13491: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ
    });
    var aZ = QZ(74),
      sZ = QZ(13394),
      GZ = QZ(4573);

    function pZ() {
      const ZZ = (0, GZ.i)("shopInfo"),
        [, fZ] = (0, aZ.useState)((() => (0, sZ.c)(ZZ)));
      return (0, GZ.g)("shopInfo", (ZZ => {
        fZ((0, sZ.c)(ZZ))
      })), !(0, sZ.c)(ZZ)
    }
  },
  13366: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      f: () => pZ,
      i: () => yZ,
      l: () => sZ
    });
    var aZ = QZ(13371);
    const sZ = ZZ => {
        const fZ = [];
        ZZ.holdingGun && fZ.push({
          kind: "reload"
        }), ZZ.touchscreenActionButton && fZ.push({
          kind: "touchButton",
          label: ZZ.touchscreenActionButton
        });
        for (const GZ of null !== (QZ = null === (sZ = ZZ.customButtons) || void 0 === sZ ? void 0 : sZ.filter(aZ.h)) && void 0 !== QZ ? QZ : []) {
          var QZ, sZ;
          fZ.push({
            kind: "customButton",
            id: GZ.id,
            icon: GZ.icon,
            description: GZ.description
          })
        }
        return fZ
      },
      GZ = ZZ => ZZ.length >= 2,
      pZ = ZZ => "specialAction" !== ZZ.kind,
      yZ = (ZZ, fZ) => {
        if (null === ZZ || null === fZ) return ZZ === fZ;
        if (ZZ.kind !== fZ.kind) return !1;
        switch (ZZ.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ZZ.action === fZ.action;
          case "customButton":
            return ZZ.id === fZ.id && ZZ.icon === fZ.icon;
          case "touchButton":
            return ZZ.label === fZ.label
        }
      }
  },
  13360: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => gZ,
      e: () => KZ,
      i: () => IZ,
      k: () => vZ
    });
    var aZ = QZ(74),
      sZ = QZ(23),
      GZ = QZ(1900),
      pZ = QZ(13366),
      yZ = QZ(13375);
    let rZ = null;
    const NZ = () => rZ,
      gZ = ZZ => {
        (0, pZ.i)(rZ, ZZ) || (rZ = ZZ, sZ.l.jI(yZ.d, rZ))
      },
      IZ = () => {
        const [ZZ, fZ] = (0, aZ.useState)(NZ);
        return (0, GZ.i)(yZ.d, fZ), ZZ
      };
    let CZ = !1;
    const KZ = ZZ => {
        ZZ !== CZ && (CZ = ZZ, sZ.l.jI(yZ.f, ZZ))
      },
      vZ = () => {
        const [ZZ, fZ] = (0, aZ.useState)(CZ);
        return (0, GZ.i)(yZ.f, fZ), ZZ
      }
  },
  13375: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => aZ,
      f: () => sZ,
      i: () => yZ,
      j: () => rZ,
      n: () => NZ,
      r: () => pZ
    });
    const aZ = "controllerActionHintChanged",
      sZ = "controllerActionWheelHintChanged",
      GZ = "controllerOpenChat",
      pZ = "controllerSneakToggledChanged",
      yZ = "controllerAttackLatchedChanged",
      rZ = "controllerDropStackHoldChanged",
      NZ = "controllerPickBlockHintChanged"
  },
  13293: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      e: () => GZ,
      f: () => rZ,
      i: () => yZ
    });
    var aZ = QZ(1900),
      sZ = QZ(1857);
    const GZ = "controllerInventoryCursorChanged",
      pZ = {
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
      yZ = () => {
        var ZZ, fZ;
        return (0, aZ.k)(GZ, null !== (ZZ = null === (fZ = (0, sZ.e)()) || void 0 === fZ ? void 0 : fZ.getInventoryCursorState()) && void 0 !== ZZ ? ZZ : pZ)
      },
      rZ = () => {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = (0, sZ.e)()) || void 0 === fZ ? void 0 : fZ.isPadSteppingSlots()) && void 0 !== ZZ && ZZ
      }
  },
  13285: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => CZ,
      e: () => yZ,
      g: () => rZ,
      j: () => pZ,
      n: () => GZ,
      r: () => gZ,
      s: () => IZ
    });
    let aZ = null;
    const sZ = new Set,
      GZ = ZZ => (aZ = ZZ, () => {
        if (aZ === ZZ) {
          aZ = null;
          for (const ZZ of sZ) ZZ()
        }
      }),
      pZ = ZZ => (sZ.add(ZZ), () => {
        sZ.delete(ZZ)
      }),
      yZ = () => aZ,
      rZ = () => null !== aZ;
    let NZ = null;
    const gZ = ZZ => {
        NZ = ZZ
      },
      IZ = () => {
        const ZZ = NZ;
        return NZ = null, ZZ
      },
      CZ = (ZZ, fZ) => {
        var QZ, aZ;
        return null !== (QZ = null !== (aZ = ZZ.find((ZZ => ZZ.element === fZ))) && void 0 !== aZ ? aZ : ZZ.find((ZZ => ZZ.element.contains(fZ)))) && void 0 !== QZ ? QZ : null
      }
  },
  13302: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => pZ
    });
    var aZ = QZ(74);
    const sZ = new WeakMap,
      GZ = ZZ => {
        var fZ, QZ;
        return null !== (fZ = null === (QZ = sZ.get(ZZ)) || void 0 === QZ ? void 0 : QZ.current) && void 0 !== fZ ? fZ : null
      },
      pZ = (ZZ, fZ) => {
        const QZ = (0, aZ.useRef)(fZ);
        QZ.current = fZ;
        const GZ = (0, aZ.useRef)(null);
        (0, aZ.useEffect)((() => {
          const fZ = ZZ.current,
            aZ = GZ.current;
          fZ !== aZ && (aZ && sZ.get(aZ) === QZ && sZ.delete(aZ), GZ.current = fZ, fZ && sZ.set(fZ, QZ))
        })), (0, aZ.useEffect)((() => () => {
          const ZZ = GZ.current;
          ZZ && sZ.get(ZZ) === QZ && sZ.delete(ZZ), GZ.current = null
        }), [])
      }
  },
  13483: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      i: () => rZ,
      m: () => yZ
    });
    QZ(23);
    var aZ = QZ(2631),
      sZ = QZ(1857),
      GZ = QZ(1845);
    const pZ = ZZ => {
        var fZ, QZ;
        return (0, GZ.k)() && null !== (fZ = null === (QZ = (0, sZ.e)()) || void 0 === QZ ? void 0 : QZ.getGlyphForNoaAction(ZZ)) && void 0 !== fZ ? fZ : null
      },
      yZ = "controllerGlyph:",
      rZ = ZZ => ZZ.startsWith(yZ);
    GZ.d, aZ.e, aZ.c
  },
  12786: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      c: () => rZ,
      d: () => GZ
    });
    const aZ = (ZZ, fZ) => {
        var QZ, aZ;
        return null !== (QZ = ZZ && (null === (aZ = Object.getOwnPropertyDescriptor(ZZ, fZ)) || void 0 === aZ ? void 0 : aZ.get)) && void 0 !== QZ ? QZ : null
      },
      sZ = ZZ => {
        const fZ = ZZ.vendorName;
        return "string" === typeof fZ ? fZ : void 0
      },
      GZ = ZZ => {
        const fZ = ZZ;
        return {
          index: fZ.index,
          id: fZ.id,
          connected: fZ.connected,
          mapping: fZ.mapping,
          buttons: Array.from(fZ.buttons, (ZZ => ({
            pressed: ZZ.pressed,
            value: ZZ.value
          }))),
          axes: Array.from(fZ.axes),
          vendorName: sZ(ZZ)
        }
      },
      pZ = ((ZZ, fZ) => {
        const QZ = aZ(ZZ, "index"),
          GZ = aZ(ZZ, "id"),
          pZ = aZ(ZZ, "connected"),
          yZ = aZ(ZZ, "mapping"),
          rZ = aZ(ZZ, "buttons"),
          NZ = aZ(ZZ, "axes"),
          gZ = aZ(fZ, "pressed"),
          IZ = aZ(fZ, "value");
        return QZ && GZ && pZ && yZ && rZ && NZ && gZ && IZ ? ZZ => {
          const fZ = rZ.call(ZZ),
            aZ = NZ.call(ZZ),
            CZ = {
              index: Number(QZ.call(ZZ)),
              id: String(GZ.call(ZZ)),
              connected: !0 === pZ.call(ZZ),
              mapping: String(yZ.call(ZZ)),
              buttons: [],
              axes: [],
              vendorName: sZ(ZZ)
            };
          for (let QZ = 0; QZ < fZ.length; QZ++) CZ.buttons.push({
            pressed: !0 === gZ.call(fZ[QZ]),
            value: Number(IZ.call(fZ[QZ]))
          });
          for (let QZ = 0; QZ < aZ.length; QZ++) CZ.axes.push(Number(aZ[QZ]));
          return CZ
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      yZ = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      rZ = () => yZ ? yZ.call(navigator) : []
  },
  12783: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      g: () => aZ,
      h: () => GZ,
      l: () => sZ
    });
    const aZ = {
        min: .1,
        max: .3
      },
      sZ = 1e3,
      GZ = 100;
    class pZ {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ZZ, fZ) {
        const QZ = null === this.lastMs ? 0 : Math.min(Math.max(0, fZ - this.lastMs), GZ);
        this.lastMs = fZ;
        const pZ = Math.hypot(ZZ.x, ZZ.y);
        if (pZ >= aZ.max) return this.anchor = null, void(this.returning = !0);
        pZ >= aZ.min || (this.returning = !1);
        const yZ = this.anchor;
        if (!yZ || Math.hypot(ZZ.x - yZ.x, ZZ.y - yZ.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ZZ.x,
          y: ZZ.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += QZ, this.steadyMs < sZ) return;
        const rZ = Math.max(pZ, Math.hypot(yZ.x, yZ.y));
        rZ < aZ.min ? this.deadzone = 0 : this.returning && (this.deadzone = rZ + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(ZZ) {
        return Math.hypot(ZZ.x, ZZ.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : ZZ
      }
    }
  },
  12793: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    const aZ = ZZ => ({
        pressed: ZZ,
        value: ZZ ? 1 : 0
      }),
      sZ = ZZ => {
        const fZ = fZ => {
            var QZ;
            return null !== (QZ = ZZ.buttons[fZ]) && void 0 !== QZ ? QZ : aZ(!1)
          },
          QZ = fZ => {
            var QZ;
            return null !== (QZ = ZZ.axes[fZ]) && void 0 !== QZ ? QZ : 0
          },
          sZ = ZZ.axes.length > 9,
          GZ = sZ ? (ZZ => {
            const fZ = 0 !== ZZ;
            return {
              up: fZ && (ZZ >= -1 && ZZ < -.7 || ZZ >= .95 && ZZ <= 1),
              right: fZ && ZZ >= -.75 && ZZ < -.1,
              down: fZ && ZZ >= -.2 && ZZ < .45,
              left: fZ && ZZ >= .4 && ZZ <= 1
            }
          })(QZ(9)) : {
            up: QZ(5) < -.5,
            down: QZ(5) > .5,
            left: QZ(4) < -.5,
            right: QZ(4) > .5
          };
        return {
          ...ZZ,
          mapping: "standard",
          buttons: [fZ(1), fZ(2), fZ(0), fZ(3), fZ(4), fZ(5), fZ(6), fZ(7), fZ(8), fZ(9), fZ(10), fZ(11), aZ(GZ.up), aZ(GZ.down), aZ(GZ.left), aZ(GZ.right), fZ(12)],
          axes: [QZ(0), QZ(1), QZ(2), QZ(sZ ? 5 : 3)]
        }
      }
  },
  13327: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      e: () => sZ
    });
    let aZ = null;
    const sZ = function(ZZ) {
        const fZ = {
          cycle: ZZ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return aZ = fZ, () => {
          aZ === fZ && (aZ = null)
        }
      },
      GZ = () => {
        var ZZ;
        return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.canCycle() ? aZ.cycle : null
      }
  },
  13441: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      c: () => pZ,
      e: () => GZ,
      h: () => aZ,
      k: () => yZ,
      o: () => NZ,
      p: () => gZ
    });
    const aZ = "controllerActionWheelOpen",
      sZ = "controllerActionWheelAim",
      GZ = "controllerActionWheelCommit",
      pZ = "controllerActionWheelClose",
      yZ = "controllerActionWheelPick";
    let rZ = !1;
    const NZ = () => rZ,
      gZ = ZZ => {
        rZ = ZZ
      }
  },
  13437: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      h: () => sZ
    });
    let aZ = 0;
    const sZ = () => {
        aZ++
      },
      GZ = () => aZ
  },
  13322: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      h: () => sZ,
      l: () => pZ,
      n: () => GZ,
      p: () => aZ,
      r: () => NZ
    });
    const aZ = "controllerQuickChatWheelOpen",
      sZ = "controllerQuickChatWheelAim",
      GZ = "controllerQuickChatWheelCommit",
      pZ = "controllerQuickChatWheelClose";
    let yZ = !1;
    const rZ = () => yZ,
      NZ = ZZ => {
        yZ = ZZ
      }
  },
  13456: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => qZ
    });
    var aZ = QZ(1608),
      sZ = QZ(7364),
      GZ = QZ(12786),
      pZ = QZ(1864),
      yZ = QZ(12783),
      rZ = QZ(1872),
      NZ = QZ(12793),
      gZ = QZ(1241);
    const IZ = 2e3,
      CZ = 300,
      KZ = .25,
      vZ = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      uZ = ["pointermove", "touchmove"];

    function qZ() {
      let ZZ = performance.now();
      const fZ = function(ZZ) {
          const fZ = new Map,
            QZ = (QZ, aZ, sZ) => {
              var GZ;
              if ("standard" === QZ.mapping) return QZ.axes.slice(0, 4);
              if (!(0, pZ.c)(QZ, ZZ)) return [];
              const rZ = `${aZ}:${QZ.id}`,
                NZ = null !== (GZ = fZ.get(rZ)) && void 0 !== GZ ? GZ : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return fZ.set(rZ, NZ), QZ.axes.slice(0, 4).map(((ZZ, fZ) => {
                if (!NZ.counts[fZ]) {
                  var QZ;
                  const aZ = Math.abs(ZZ) <= KZ ? null !== (QZ = NZ.sinceMs[fZ]) && void 0 !== QZ ? QZ : sZ : null;
                  NZ.sinceMs[fZ] = aZ, NZ.counts[fZ] = null !== aZ && sZ - aZ >= yZ.l
                }
                return NZ.counts[fZ] ? ZZ : 0
              }))
            };
          return () => function(ZZ) {
            let fZ = [];
            try {
              fZ = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const QZ = performance.now();
            for (const [aZ, sZ] of Array.from(fZ).entries()) {
              if (!sZ) continue;
              const fZ = (0, GZ.d)(sZ),
                pZ = (0, rZ.f)(fZ) ? (0, NZ.d)(fZ) : fZ,
                yZ = ZZ(pZ, aZ, QZ);
              if (pZ.buttons.some((ZZ => ZZ.pressed)) || yZ.some((ZZ => Math.abs(ZZ) > KZ))) return !0
            }
            return !1
          }(QZ)
        }((0, pZ.e)()),
        QZ = new Set,
        qZ = new Set,
        zZ = fZ => {
          ZZ = performance.now(), fZ instanceof KeyboardEvent ? "keyup" === fZ.type ? ("Meta" === fZ.key && QZ.clear(), QZ.delete(fZ.code)) : fZ.metaKey || QZ.add(fZ.code) : "pointerdown" === fZ.type ? qZ.add(fZ.pointerId) : "pointerup" !== fZ.type && "pointercancel" !== fZ.type || qZ.delete(fZ.pointerId)
        },
        hZ = () => {
          QZ.clear(), qZ.clear()
        };
      for (const aZ of vZ) window.addEventListener(aZ, zZ, {
        capture: !0,
        passive: !0
      });
      const oZ = uZ.map((ZZ => (0, gZ.c)(ZZ, zZ)));
      return window.addEventListener("blur", hZ), {
        pollMsUntilIdle: () => {
          const GZ = performance.now();
          return (QZ.size > 0 || qZ.size > 0 || "visible" !== document.visibilityState || (0, sZ.g)(document.activeElement) || fZ()) && (ZZ = GZ), Math.max(0, ZZ + ((0, aZ.j)() ? CZ : IZ) - GZ)
        },
        stop: () => {
          for (const ZZ of vZ) window.removeEventListener(ZZ, zZ, {
            capture: !0
          });
          for (const ZZ of oZ) ZZ();
          window.removeEventListener("blur", hZ)
        }
      }
    }
  },
  13394: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ
    });
    var aZ = QZ(13401),
      sZ = QZ(472),
      GZ = QZ(826);

    function pZ(ZZ) {
      var fZ, QZ;
      if ((0, sZ.I)(ZZ)) return !0;
      const pZ = null !== (fZ = null === (QZ = GZ.siteUsedData[GZ.siteUsed]) || void 0 === QZ ? void 0 : QZ.adConfig.showRewardedAds) && void 0 !== fZ && fZ;
      for (const sZ in ZZ) {
        const fZ = ZZ[sZ];
        if (null !== fZ && void 0 !== fZ && fZ.items)
          for (const ZZ in fZ.items)
            if ((0, aZ.g)(fZ.items[ZZ], pZ)) return !1
      }
      return !0
    }
  },
  13477: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
export const id = 229;
export const ids = [229];
export const modules = {
  13695: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => VD,
      e: () => FD,
      h: () => jD,
      k: () => CD,
      l: () => SD,
      p: () => yD
    });
    aD(70);
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(727),
      TD = aD(3786),
      vD = aD(1522),
      nD = aD(5801),
      sD = aD(13697),
      ID = aD(1435);

    function uD(DD) {
      return (0, sD.C)(DD, kD.n, sD.i, sD.k, sD.o)
    }

    function yD(DD) {
      const ED = [];
      for (let cD = 0; cD < kD.n; cD++) {
        var aD;
        ED.push(null !== (aD = DD[cD]) && void 0 !== aD ? aD : null)
      }
      return ED
    }

    function SD(DD) {
      return DD.findIndex((DD => null !== DD))
    }

    function CD(DD) {
      let {
        closed: ED,
        closedDrawing: aD,
        closedHighlight: cD,
        pad: kD = !1
      } = DD;
      return mD()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: kD,
        EmoteWheelOverlayClosed: ED,
        EmoteWheelOverlayClosedDrawing: ED && aD,
        EmoteWheelOverlayClosedHighlight: ED && cD
      })
    }

    function FD(DD) {
      return DD.flatMap((DD => {
        const ED = null !== DD ? (0, nD.f)("emote", DD) : null;
        return null !== ED ? [ED] : []
      }))
    }

    function jD(DD, ED, aD) {
      const cD = null !== ED ? DD[ED] : null;
      return null !== cD ? (0, TD.e)(cD).displayName : aD("emotes:pickEmote")
    }

    function VD(DD) {
      let {
        slots: ED,
        highlightedSlotIdx: aD,
        centreLabel: cD,
        onSelect: yD
      } = DD;
      const {
        t: SD
      } = (0, vD.H)();
      return (0, ID.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * sD.z + "rem",
          height: 2 * sD.z + "rem"
        },
        children: [(0, ID.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${sD.r} ${sD.r}`,
          children: [ED.map(((DD, ED) => (0, ID.jsx)("path", {
            d: uD(ED),
            "data-click-sound": yD && null !== DD ? "on" : void 0,
            className: mD()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: ED === aD,
              EmoteWheelWedgeDisabled: null === DD
            }),
            onClick: ED => {
              ED.stopPropagation(), null !== DD && (null === yD || void 0 === yD || yD(DD))
            },
            "aria-label": null !== DD ? (0, TD.e)(DD).displayName : SD("emotes:emptySlot")
          }, ED))), (0, ID.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: sD.i,
            cy: sD.i,
            r: sD.o
          }), (0, ID.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: sD.i,
            cy: sD.i,
            r: sD.k
          }), null !== aD && (0, ID.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: uD(aD)
          })]
        }), ED.map(((DD, ED) => {
          const cD = (0, sD.K)(ED, kD.n),
            TD = sD.e * Math.cos(cD),
            vD = sD.e * Math.sin(cD);
          return (0, ID.jsx)("div", {
            className: mD()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: ED === aD,
              EmoteWheelSlotIconDisabled: null === DD
            }),
            style: {
              left: `calc(50% + ${TD}rem)`,
              top: `calc(50% + ${vD}rem)`,
              backgroundImage: null !== DD ? `url(${(0,nD.f)("emote",DD)})` : void 0
            },
            "aria-hidden": !0
          }, ED)
        })), (0, ID.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: cD
        })]
      })
    }
  },
  13687: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => HD,
      e: () => GD,
      f: () => tD
    });
    var cD = aD(70),
      mD = aD(7689),
      kD = aD(1454),
      TD = aD(2e3),
      vD = aD(28),
      nD = aD(7131),
      sD = aD(3786),
      ID = aD(727),
      uD = aD(2772),
      yD = aD(2820),
      SD = aD(1522),
      CD = aD(25),
      FD = aD(2238),
      jD = aD(13695),
      VD = aD(13704),
      eD = aD(13697),
      bD = aD(13713),
      WD = aD(13600),
      wD = aD(13721),
      MD = aD(5362),
      AD = aD(13725),
      PD = (aD(13754), aD(1435));
    let ND = null;

    function GD() {
      return null !== ND
    }

    function tD() {
      return "pad" === ND
    }

    function KD() {
      return "inGame" === CD.d.get("gameState") && !(0, FD.t)()
    }
    const HD = (0, cD.memo)((function() {
      const {
        t: DD
      } = (0, SD.H)(), {
        userContext: ED
      } = (0, kD.d)(), [aD, CD] = (0, cD.useState)(null), [tD, HD] = (0, cD.useState)(null), QD = (0, cD.useRef)(null), rD = (0, cD.useCallback)((DD => {
        QD.current = DD, HD(DD)
      }), []), qD = (0, cD.useRef)(0), BD = (0, cD.useRef)(null), JD = (0, cD.useRef)({
        x: 0,
        y: 0
      }), RD = (0, cD.useRef)(null), [XD, oD] = (0, cD.useState)(0), LD = (0, cD.useMemo)((() => {
        const DD = (0, MD.v)(ED);
        return (0, jD.p)(DD)
      }), [ED, XD, ED.getOwnedCosmeticPacks(), ED.dailyDrop]), {
        keptInPlace: xD,
        closedDrawing: iD,
        closedHighlightSlotIdx: zD,
        faceKey: fD,
        noteOpen: lD,
        noteClose: hD
      } = (0, AD.k)(LD, GD);
      (0, yD.e)("cosmeticsUpdated", (DD => {
        DD.some((DD => DD.local && "emote" === DD.La)) && oD((DD => DD + 1))
      }));
      const YD = (0, cD.useRef)(!1),
        UD = (0, cD.useCallback)((function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === DD && (0, bD.c)(), YD.current = ED, lD(DD), JD.current = {
            x: 0,
            y: 0
          }, rD(null), CD(DD)
        }), [rD, lD]),
        pD = (0, cD.useCallback)((() => {
          hD(), CD(null), rD(null), JD.current = {
            x: 0,
            y: 0
          }
        }), [rD, hD]),
        gD = (0, cD.useCallback)((DD => {
          if (Date.now() < qD.current) return;
          const ED = (0, sD.e)(DD),
            aD = !!ED.holdUntilMove,
            cD = aD ? 600 : Math.ceil(1e3 * ED.animation.animation_length / sD.c) + 200;
          qD.current = Date.now() + cD, BD.current = DD, uD.gameBridge.send("playEmote", DD), uD.gameBridge.send("applyTemporaryThirdPerson", aD ? {} : {
            durationMs: cD
          })
        }), []);
      (0, TD.e)("requestToggleEmoteWheel", (() => {
        null === aD ? KD() && UD("click") : pD()
      })), (0, TD.e)("requestEmoteWheelHoldOpen", (() => {
        null === aD && KD() && UD((0, VD.e)() ? "hold" : "click")
      })), (0, TD.e)("requestEmoteWheelPadOpen", (DD => {
        null !== aD || !KD() || (0, WD.c)() || (0, wD.m)() || UD("pad", DD)
      })), (0, TD.e)("requestEmoteRepeatLast", (() => {
        if (null !== aD || !KD() || (0, WD.c)() || (0, wD.m)()) return;
        const DD = BD.current;
        null !== DD && LD.includes(DD) ? gD(DD) : UD("pad", !0)
      }));
      const ZD = () => {
        const DD = QD.current,
          ED = null !== DD ? LD[DD] : null;
        null !== ED && "pad" === aD && Date.now() < qD.current || (pD(), null !== ED && gD(ED))
      };
      (0, TD.e)("emoteWheelPadAim", (DD => {
        if ("pad" !== aD) return;
        const ED = (0, eD.Q)(DD, ID.n, QD.current);
        rD(null !== ED && null !== LD[ED] ? ED : null)
      })), (0, TD.e)("requestEmoteWheelPadCommit", (DD => {
        "pad" !== aD || DD && YD.current || ZD()
      })), (0, TD.e)("appManagerUpdated|activeInputDevice", (DD => {
        null !== aD && "pad" === aD !== ("gamepad" === DD) && pD()
      })), (0, cD.useLayoutEffect)((() => (ND = aD, (0, nD.q)("emoteWheel", "pad" === aD), vD.l.Ou(nD.m), () => {
        ND = null, (0, nD.q)("emoteWheel", !1), vD.l.Ou(nD.m)
      })), [aD]), (0, TD.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === aD && ZD()
      })), (0, TD.e)("requestEmoteWheelClose", (() => {
        null !== aD && pD()
      })), (0, TD.e)("appManagerUpdated|gameState", (DD => {
        "inGame" !== DD && pD()
      })), (0, TD.e)("appManagerUpdated|menuStack", (() => {
        (0, FD.t)() && pD()
      })), (0, TD.e)("pointerLockUpdate", (DD => {
        DD || "hold" !== aD || pD()
      })), (0, cD.useEffect)((() => {
        if (null === aD) return;
        const DD = DD => {
          "Escape" === DD.key && (DD.stopImmediatePropagation(), DD.preventDefault(), pD())
        };
        return document.addEventListener("keydown", DD, !0), () => {
          document.removeEventListener("keydown", DD, !0)
        }
      }), [aD, pD]), (0, mD.c)(!0, "click" === aD, "EmoteWheelOverlay"), (0, cD.useEffect)((() => {
        if ("hold" === aD) return uD.gameBridge.send("holdEmoteWheel", !0), () => {
          uD.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [aD]), (0, cD.useEffect)((() => {
        if ("hold" !== aD) return;
        const DD = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          ED = eD.z * DD,
          cD = eD.v * DD,
          mD = DD => {
            let aD = JD.current.x + DD.movementX,
              mD = JD.current.y + DD.movementY;
            const kD = Math.hypot(aD, mD);
            if (kD > ED) {
              const DD = ED / kD;
              aD *= DD, mD *= DD
            }
            JD.current = {
              x: aD,
              y: mD
            }, rD(function(DD, ED, aD, cD) {
              if (Math.hypot(DD, ED) < aD) return null;
              const mD = (0, eD.G)(DD, ED, ID.n);
              return null === cD[mD] ? null : mD
            }(aD, mD, cD, LD))
          };
        return document.addEventListener("mousemove", mD), () => {
          document.removeEventListener("mousemove", mD)
        }
      }), [aD, LD, rD]);
      const OD = null === aD,
        dD = !OD || xD;
      if ((0, cD.useLayoutEffect)((() => {
          var DD;
          null === (DD = RD.current) || void 0 === DD || DD.toggleAttribute("inert", OD)
        }), [OD, dD]), !dD) return null;
      const DE = OD ? zD : "hold" === aD || "pad" === aD ? tD : null,
        EE = (0, jD.h)(LD, OD ? zD : tD, DD);
      return (0, PD.jsx)("div", {
        ref: RD,
        className: (0, jD.k)({
          closed: OD,
          closedDrawing: iD,
          closedHighlight: null !== zD,
          pad: "pad" === aD
        }),
        "aria-hidden": !!OD || void 0,
        onMouseDown: OD ? void 0 : DD => {
          DD.target === DD.currentTarget && pD()
        },
        children: (0, PD.jsx)(jD.c, {
          slots: LD,
          highlightedSlotIdx: DE,
          centreLabel: EE,
          onSelect: OD ? void 0 : DD => {
            pD(), gD(DD)
          }
        }, fD)
      })
    }))
  },
  13637: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      f: () => kD
    });
    var cD = aD(2748);
    const mD = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      kD = DD => "string" === typeof DD.icon && "" !== DD.icon && "string" === typeof DD.keycode && mD.test(DD.keycode),
      TD = DD => "Space" === DD ? "_" : cD.j[DD]
  },
  13704: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(25);

    function mD() {
      return !cD.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13737: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => uD,
      c: () => FD,
      e: () => CD,
      h: () => bD,
      l: () => jD,
      m: () => eD,
      p: () => VD
    });
    var cD = aD(70),
      mD = aD(4969),
      kD = aD(28),
      TD = aD(25),
      vD = aD(13739),
      nD = aD(13731),
      sD = aD(905),
      ID = aD(5769);
    const uD = 2e3,
      yD = 2,
      SD = 8;

    function CD(DD, ED) {
      let {
        lowPriority: aD = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const cD = DD.map((DD => {
        const ED = new Image;
        return aD && (ED.fetchPriority = "low"), ED.src = DD, ED.decode().catch((() => {}))
      }));
      return new Promise((DD => {
        const aD = setTimeout((() => {
          DD("timed out")
        }), ED);
        Promise.all(cD).then((() => {
          clearTimeout(aD), DD("decoded")
        }))
      }))
    }

    function FD(DD) {
      let ED = 0,
        aD = 0;
      const cD = () => {
        ED++, ED > yD ? DD() : aD = requestAnimationFrame(cD)
      };
      return aD = requestAnimationFrame(cD), () => {
        cancelAnimationFrame(aD)
      }
    }

    function jD(DD) {
      let ED = () => {};
      const aD = () => {
        ED = (0, sD.f)((ED => {
          ED.timeRemaining() < SD ? aD() : DD()
        }))
      };
      return aD(), () => {
        ED()
      }
    }

    function VD(DD, ED) {
      let aD = () => {},
        cD = null;
      const mD = () => {
        aD = DD((() => {
          const DD = (0, ID.d)();
          null !== DD ? (cD = DD, ED(DD)) : aD = (0, ID.w)(mD)
        }))
      };
      return mD(), () => {
        var DD;
        aD(), null === (DD = cD) || void 0 === DD || DD()
      }
    }

    function eD(DD, ED) {
      return VD((ED => function(DD, ED) {
        let aD, cD = !1,
          mD = () => {};
        const kD = () => {
          if (cD) return;
          const TD = DD.pollMsUntilIdle();
          TD > 0 ? aD = setTimeout(kD, TD) : mD = (0, sD.f)((aD => {
            cD || (aD.timeRemaining() < SD || DD.pollMsUntilIdle() > 0 ? kD() : ED())
          }))
        };
        return kD(), () => {
          cD = !0, clearTimeout(aD), mD()
        }
      }(DD, ED)), ED)
    }

    function bD(DD, ED) {
      let {
        drawsOnShow: aD = !1,
        keepsWatching: sD = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ID = aD || sD,
        uD = (0, mD.l)(),
        [yD, SD] = (0, cD.useState)((() => uD.shown || !ID && TD.d.get("isAppSkipped"))),
        [CD, jD] = (0, cD.useState)(!1);
      return (0, cD.useEffect)((() => {
        if (yD) return;
        let aD, cD = !1,
          mD = () => {},
          CD = performance.now(),
          VD = () => {},
          bD = !ID,
          WD = null,
          wD = null,
          MD = !1,
          AD = null,
          PD = () => {};
        const ND = () => {
            var DD;
            PD(), null === (DD = AD) || void 0 === DD || DD.stop(), AD = null
          },
          GD = ED => {
            cD || (cD = !0, ND(), SD(!0), (0, vD.G)(DD, ED, performance.now() - CD))
          },
          tD = ID ? () => {} : uD.whenShown((() => {
            GD("cut short as the in-game UI showed")
          })),
          KD = kD.l.subscribe("appManagerUpdated|isAppSkipped", (ED => {
            if (ED && bD && sD && null !== wD) aD = wD, bD = !1, MD = !0, mD(), mD = () => {}, ND(), PD = () => {}, jD(!0), WD = aD, (0, vD.G)(DD, "paused by a full-screen prompt", performance.now() - CD);
            else if (ED && bD) GD("cut short by a full-screen prompt");
            else if (!ED && null !== WD) {
              const DD = WD;
              WD = null, DD()
            }
            var aD
          }));
        return bD && TD.d.get("isAppSkipped") && GD("cut short by a full-screen prompt"), cD || ED({
          over: () => cD,
          paused: () => MD,
          afterFrames: DD => {
            MD || (mD = FD((() => {
              cD || MD || DD()
            })))
          },
          whenShown: DD => {
            const ED = () => {
              cD || (bD = !0, MD ? (MD = !1, DD(), jD(!1)) : (CD = performance.now(), DD()))
            };
            sD && (wD = ED), VD = uD.whenShown((() => {
              TD.d.get("isAppSkipped") ? WD = ED : ED()
            }))
          },
          whenIdle: DD => {
            MD || (PD = eD(AD ??= (0, nD.b)(), (ED => {
              cD || MD ? ED() : DD(ED)
            })))
          },
          after: (DD, ED) => {
            aD = setTimeout((() => {
              cD || ED()
            }), DD)
          },
          finish: GD
        }), () => {
          cD = !0, clearTimeout(aD), mD(), ND(), tD(), VD(), kD.l.unsubscribe(KD)
        }
      }), []), !yD && !CD
    }
  },
  13697: (DD, ED, aD) => {
    aD.d(ED, {
      C: () => CD,
      G: () => uD,
      K: () => ID,
      M: () => yD,
      Q: () => SD,
      e: () => kD,
      i: () => vD,
      k: () => sD,
      o: () => nD,
      r: () => TD,
      v: () => mD,
      z: () => cD
    });
    const cD = 14,
      mD = 6,
      kD = (cD + mD) / 2,
      TD = 200,
      vD = TD / 2,
      nD = TD / 2 - 1,
      sD = mD / cD * (TD / 2),
      ID = (DD, ED) => -Math.PI / 2 + 2 * DD * Math.PI / ED,
      uD = (DD, ED, aD) => {
        const cD = 2 * Math.PI / aD;
        return (Math.round((Math.atan2(ED, DD) + Math.PI / 2) / cD) % aD + aD) % aD
      },
      yD = .5,
      SD = (DD, ED, aD) => Math.hypot(DD.x, DD.y) < yD ? aD : uD(DD.x, DD.y, ED),
      CD = (DD, ED, aD, cD, mD) => {
        const kD = Math.PI / ED,
          TD = ID(DD, ED),
          vD = TD - kD,
          nD = TD + kD,
          sD = (DD, ED) => `${aD+DD*Math.cos(ED)} ${aD+DD*Math.sin(ED)}`;
        return [`M ${sD(cD,vD)}`, `L ${sD(mD,vD)}`, `A ${mD} ${mD} 0 0 1 ${sD(mD,nD)}`, `L ${sD(cD,nD)}`, `A ${cD} ${cD} 0 0 0 ${sD(cD,vD)}`, "Z"].join(" ")
      }
  },
  13725: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => uD,
      h: () => SD,
      k: () => CD
    });
    var cD = aD(70),
      mD = aD(25),
      kD = aD(13731),
      TD = aD(13737),
      vD = aD(5769),
      nD = aD(13695),
      sD = aD(13739),
      ID = aD(2381);
    const uD = 150,
      yD = 1e3;

    function SD() {
      const DD = (0, ID.l)("wheelClosedDraw");
      return "zero" === DD || "off" === DD ? DD : "nearZero"
    }

    function CD(DD, ED) {
      const [aD, ID] = (0, cD.useState)(!1), [CD, FD] = (0, cD.useState)(!1), [jD, VD] = (0, cD.useState)(null), [eD, bD] = (0, cD.useState)(0), WD = (0, cD.useRef)(null), wD = (0, cD.useRef)(DD);
      wD.current = DD;
      const MD = (0, cD.useRef)(ED);
      MD.current = ED;
      const AD = (0, cD.useRef)(!1),
        PD = (0, cD.useCallback)((() => {
          AD.current && (AD.current = !1, (0, sD.p)(wD.current))
        }), []);
      (0, cD.useEffect)((() => PD), [PD]);
      const ND = (0, cD.useCallback)((DD => {
        const ED = WD.current;
        AD.current = !0, (0, sD.u)(DD, wD.current, null !== ED), null !== ED && (ED(), bD((DD => DD + 1))), ID(!0)
      }), []);
      return (0, cD.useEffect)((() => {
        const DD = SD();
        if ("off" === DD) return void(0, sD.l)();
        const ED = "nearZero" === DD,
          aD = ED ? "closed draw" : "closed raster at opacity 0",
          cD = (0, kD.b)(),
          CD = performance.now();
        let jD, eD = !1,
          bD = () => {},
          AD = () => {};
        const PD = () => {
            bD(), AD(), clearTimeout(jD)
          },
          ND = DD => {
            eD = !0, cD.stop(), (0, sD.q)(DD, performance.now() - CD, ED ? .004 : 0)
          },
          GD = DD => {
            bD = (0, TD.m)(cD, (ED => {
              if (MD.current() || mD.d.get("isAppSkipped")) return ED(), void(jD = setTimeout((() => {
                GD(DD)
              }), yD));
              DD(ED)
            }))
          },
          tD = () => {
            GD((DD => {
              if ((0, vD.m)("emote wheel highlight")) return DD(), void ND("its highlight drawn in the join's waits");
              const cD = (0, nD.l)(wD.current);
              if (cD < 0) return DD(), void ND("with no emote to highlight");
              const mD = () => {
                WD.current = null, VD(null), FD(!1)
              };
              WD.current = () => {
                PD(), mD(), tD()
              }, FD(ED), VD(cD);
              const kD = (0, vD.q)("emote wheel highlight");
              AD = (0, TD.c)((() => {
                jD = setTimeout((() => {
                  mD(), (0, sD.r)(aD, wD.current), ED && kD(), DD(), ND("with its highlight")
                }), uD)
              }))
            }))
          };
        return GD((DD => {
          ID(!0), FD(ED);
          const cD = (0, vD.q)("emote wheel closed");
          AD = (0, TD.c)((() => {
            FD(!1), (0, sD.r)(aD, wD.current), ED && cD(), DD(), (0, vD.m)("emote wheel highlight") ? ND("its highlight drawn in the join's waits") : (0, TD.e)((0, nD.e)(wD.current), TD.b).then((() => {
              eD || tD()
            }))
          }))
        })), () => {
          eD = !0, PD(), cD.stop(), WD.current = null
        }
      }), []), {
        keptInPlace: aD,
        closedDrawing: CD,
        closedHighlightSlotIdx: jD,
        faceKey: eD,
        noteOpen: ND,
        noteClose: PD
      }
    }
  },
  13775: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(70),
      mD = aD(13664),
      kD = aD(4967);

    function TD() {
      const DD = (0, kD.l)("shopInfo"),
        [, ED] = (0, cD.useState)((() => (0, mD.e)(DD)));
      return (0, kD.k)("shopInfo", (DD => {
        ED((0, mD.e)(DD))
      })), !(0, mD.e)(DD)
    }
  },
  13635: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      i: () => TD,
      j: () => vD,
      n: () => mD
    });
    var cD = aD(13637);
    const mD = DD => {
        const ED = [];
        DD.holdingGun && ED.push({
          kind: "reload"
        }), DD.touchscreenActionButton && ED.push({
          kind: "touchButton",
          label: DD.touchscreenActionButton
        });
        for (const kD of null !== (aD = null === (mD = DD.customButtons) || void 0 === mD ? void 0 : mD.filter(cD.f)) && void 0 !== aD ? aD : []) {
          var aD, mD;
          ED.push({
            kind: "customButton",
            id: kD.id,
            icon: kD.icon,
            description: kD.description
          })
        }
        return ED
      },
      kD = DD => DD.length >= 2,
      TD = DD => "specialAction" !== DD.kind,
      vD = (DD, ED) => {
        if (null === DD || null === ED) return DD === ED;
        if (DD.kind !== ED.kind) return !1;
        switch (DD.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return DD.action === ED.action;
          case "customButton":
            return DD.id === ED.id && DD.icon === ED.icon;
          case "touchButton":
            return DD.label === ED.label
        }
      }
  },
  13631: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      i: () => SD,
      l: () => uD,
      n: () => CD
    });
    var cD = aD(70),
      mD = aD(28),
      kD = aD(2e3),
      TD = aD(13635),
      vD = aD(13640);
    let nD = null;
    const sD = () => nD,
      ID = DD => {
        (0, TD.j)(nD, DD) || (nD = DD, mD.l.Ou(vD.d, nD))
      },
      uD = () => {
        const [DD, ED] = (0, cD.useState)(sD);
        return (0, kD.e)(vD.d, ED), DD
      };
    let yD = !1;
    const SD = DD => {
        DD !== yD && (yD = DD, mD.l.Ou(vD.e, DD))
      },
      CD = () => {
        const [DD, ED] = (0, cD.useState)(yD);
        return (0, kD.e)(vD.e, ED), DD
      }
  },
  13640: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      d: () => cD,
      e: () => mD,
      f: () => vD,
      g: () => nD,
      i: () => sD,
      k: () => TD
    });
    const cD = "controllerActionHintChanged",
      mD = "controllerActionWheelHintChanged",
      kD = "controllerOpenChat",
      TD = "controllerSneakToggledChanged",
      vD = "controllerAttackLatchedChanged",
      nD = "controllerDropStackHoldChanged",
      sD = "controllerPickBlockHintChanged"
  },
  13584: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => kD,
      f: () => nD,
      h: () => vD
    });
    var cD = aD(2e3),
      mD = aD(1953);
    const kD = "controllerInventoryCursorChanged",
      TD = {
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
      vD = () => {
        var DD, ED;
        return (0, cD.i)(kD, null !== (DD = null === (ED = (0, mD.d)()) || void 0 === ED ? void 0 : ED.getInventoryCursorState()) && void 0 !== DD ? DD : TD)
      },
      nD = () => {
        var DD, ED;
        return null !== (DD = null === (ED = (0, mD.d)()) || void 0 === ED ? void 0 : ED.isPadSteppingSlots()) && void 0 !== DD && DD
      }
  },
  13581: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD,
      f: () => vD,
      g: () => nD,
      h: () => TD,
      l: () => kD,
      p: () => ID,
      t: () => uD
    });
    let cD = null;
    const mD = new Set,
      kD = DD => (cD = DD, () => {
        if (cD === DD) {
          cD = null;
          for (const DD of mD) DD()
        }
      }),
      TD = DD => (mD.add(DD), () => {
        mD.delete(DD)
      }),
      vD = () => cD,
      nD = () => null !== cD;
    let sD = null;
    const ID = DD => {
        sD = DD
      },
      uD = () => {
        const DD = sD;
        return sD = null, DD
      },
      yD = (DD, ED) => {
        var aD, cD;
        return null !== (aD = null !== (cD = DD.find((DD => DD.element === ED))) && void 0 !== cD ? cD : DD.find((DD => DD.element.contains(ED)))) && void 0 !== aD ? aD : null
      }
  },
  13586: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      h: () => TD
    });
    var cD = aD(70);
    const mD = new WeakMap,
      kD = DD => {
        var ED, aD;
        return null !== (ED = null === (aD = mD.get(DD)) || void 0 === aD ? void 0 : aD.current) && void 0 !== ED ? ED : null
      },
      TD = (DD, ED) => {
        const aD = (0, cD.useRef)(ED);
        aD.current = ED;
        const kD = (0, cD.useRef)(null);
        (0, cD.useEffect)((() => {
          const ED = DD.current,
            cD = kD.current;
          ED !== cD && (cD && mD.get(cD) === aD && mD.delete(cD), kD.current = ED, ED && mD.set(ED, aD))
        })), (0, cD.useEffect)((() => () => {
          const DD = kD.current;
          DD && mD.get(DD) === aD && mD.delete(DD), kD.current = null
        }), [])
      }
  },
  13760: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => nD,
      h: () => vD
    });
    aD(28);
    var cD = aD(2765),
      mD = aD(1953),
      kD = aD(1934);
    const TD = DD => {
        var ED, aD;
        return (0, kD.j)() && null !== (ED = null === (aD = (0, mD.d)()) || void 0 === aD ? void 0 : aD.getGlyphForNoaAction(DD)) && void 0 !== ED ? ED : null
      },
      vD = "controllerGlyph:",
      nD = DD => DD.startsWith(vD);
    kD.c, cD.e, cD.d
  },
  13084: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => nD,
      g: () => kD
    });
    const cD = (DD, ED) => {
        var aD, cD;
        return null !== (aD = DD && (null === (cD = Object.getOwnPropertyDescriptor(DD, ED)) || void 0 === cD ? void 0 : cD.get)) && void 0 !== aD ? aD : null
      },
      mD = DD => {
        const ED = DD.vendorName;
        return "string" === typeof ED ? ED : void 0
      },
      kD = DD => {
        const ED = DD;
        return {
          index: ED.index,
          id: ED.id,
          connected: ED.connected,
          mapping: ED.mapping,
          buttons: Array.from(ED.buttons, (DD => ({
            pressed: DD.pressed,
            value: DD.value
          }))),
          axes: Array.from(ED.axes),
          vendorName: mD(DD)
        }
      },
      TD = ((DD, ED) => {
        const aD = cD(DD, "index"),
          kD = cD(DD, "id"),
          TD = cD(DD, "connected"),
          vD = cD(DD, "mapping"),
          nD = cD(DD, "buttons"),
          sD = cD(DD, "axes"),
          ID = cD(ED, "pressed"),
          uD = cD(ED, "value");
        return aD && kD && TD && vD && nD && sD && ID && uD ? DD => {
          const ED = nD.call(DD),
            cD = sD.call(DD),
            yD = {
              index: Number(aD.call(DD)),
              id: String(kD.call(DD)),
              connected: !0 === TD.call(DD),
              mapping: String(vD.call(DD)),
              buttons: [],
              axes: [],
              vendorName: mD(DD)
            };
          for (let aD = 0; aD < ED.length; aD++) yD.buttons.push({
            pressed: !0 === ID.call(ED[aD]),
            value: Number(uD.call(ED[aD]))
          });
          for (let aD = 0; aD < cD.length; aD++) yD.axes.push(Number(cD[aD]));
          return yD
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      vD = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      nD = () => vD ? vD.call(navigator) : []
  },
  13076: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      d: () => cD,
      g: () => kD,
      j: () => mD
    });
    const cD = {
        min: .1,
        max: .3
      },
      mD = 1e3,
      kD = 100;
    class TD {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(DD, ED) {
        const aD = null === this.lastMs ? 0 : Math.min(Math.max(0, ED - this.lastMs), kD);
        this.lastMs = ED;
        const TD = Math.hypot(DD.x, DD.y);
        if (TD >= cD.max) return this.anchor = null, void(this.returning = !0);
        TD >= cD.min || (this.returning = !1);
        const vD = this.anchor;
        if (!vD || Math.hypot(DD.x - vD.x, DD.y - vD.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: DD.x,
          y: DD.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += aD, this.steadyMs < mD) return;
        const nD = Math.max(TD, Math.hypot(vD.x, vD.y));
        nD < cD.min ? this.deadzone = 0 : this.returning && (this.deadzone = nD + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(DD) {
        return Math.hypot(DD.x, DD.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : DD
      }
    }
  },
  13093: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD
    });
    const cD = DD => ({
        pressed: DD,
        value: DD ? 1 : 0
      }),
      mD = DD => {
        const ED = ED => {
            var aD;
            return null !== (aD = DD.buttons[ED]) && void 0 !== aD ? aD : cD(!1)
          },
          aD = ED => {
            var aD;
            return null !== (aD = DD.axes[ED]) && void 0 !== aD ? aD : 0
          },
          mD = DD.axes.length > 9,
          kD = mD ? (DD => {
            const ED = 0 !== DD;
            return {
              up: ED && (DD >= -1 && DD < -.7 || DD >= .95 && DD <= 1),
              right: ED && DD >= -.75 && DD < -.1,
              down: ED && DD >= -.2 && DD < .45,
              left: ED && DD >= .4 && DD <= 1
            }
          })(aD(9)) : {
            up: aD(5) < -.5,
            down: aD(5) > .5,
            left: aD(4) < -.5,
            right: aD(4) > .5
          };
        return {
          ...DD,
          mapping: "standard",
          buttons: [ED(1), ED(2), ED(0), ED(3), ED(4), ED(5), ED(6), ED(7), ED(8), ED(9), ED(10), ED(11), cD(kD.up), cD(kD.down), cD(kD.left), cD(kD.right), ED(12)],
          axes: [aD(0), aD(1), aD(2), aD(mD ? 5 : 3)]
        }
      }
  },
  13602: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => mD
    });
    let cD = null;
    const mD = function(DD) {
        const ED = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return cD = ED, () => {
          cD === ED && (cD = null)
        }
      },
      kD = () => {
        var DD;
        return null !== (DD = cD) && void 0 !== DD && DD.canCycle() ? cD.cycle : null
      }
  },
  13721: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      g: () => TD,
      i: () => kD,
      j: () => cD,
      l: () => vD,
      m: () => sD,
      o: () => ID
    });
    const cD = "controllerActionWheelOpen",
      mD = "controllerActionWheelAim",
      kD = "controllerActionWheelCommit",
      TD = "controllerActionWheelClose",
      vD = "controllerActionWheelPick";
    let nD = !1;
    const sD = () => nD,
      ID = DD => {
        nD = DD
      }
  },
  13713: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      c: () => mD
    });
    let cD = 0;
    const mD = () => {
        cD++
      },
      kD = () => cD
  },
  13600: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      g: () => mD,
      j: () => TD,
      n: () => kD,
      r: () => cD,
      v: () => sD
    });
    const cD = "controllerQuickChatWheelOpen",
      mD = "controllerQuickChatWheelAim",
      kD = "controllerQuickChatWheelCommit",
      TD = "controllerQuickChatWheelClose";
    let vD = !1;
    const nD = () => vD,
      sD = DD => {
        vD = DD
      }
  },
  13731: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD
    });
    var cD = aD(1645),
      mD = aD(1618),
      kD = aD(13084),
      TD = aD(1960),
      vD = aD(13076),
      nD = aD(1965),
      sD = aD(13093),
      ID = aD(1268);
    const uD = 2e3,
      yD = 300,
      SD = .25,
      CD = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      FD = ["pointermove", "touchmove"];

    function jD() {
      let DD = performance.now();
      const ED = function(DD) {
          const ED = new Map,
            aD = (aD, cD, mD) => {
              var kD;
              if ("standard" === aD.mapping) return aD.axes.slice(0, 4);
              if (!(0, TD.e)(aD, DD)) return [];
              const nD = `${cD}:${aD.id}`,
                sD = null !== (kD = ED.get(nD)) && void 0 !== kD ? kD : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return ED.set(nD, sD), aD.axes.slice(0, 4).map(((DD, ED) => {
                if (!sD.counts[ED]) {
                  var aD;
                  const cD = Math.abs(DD) <= SD ? null !== (aD = sD.sinceMs[ED]) && void 0 !== aD ? aD : mD : null;
                  sD.sinceMs[ED] = cD, sD.counts[ED] = null !== cD && mD - cD >= vD.j
                }
                return sD.counts[ED] ? DD : 0
              }))
            };
          return () => function(DD) {
            let ED = [];
            try {
              ED = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const aD = performance.now();
            for (const [cD, mD] of Array.from(ED).entries()) {
              if (!mD) continue;
              const ED = (0, kD.g)(mD),
                TD = (0, nD.f)(ED) ? (0, sD.b)(ED) : ED,
                vD = DD(TD, cD, aD);
              if (TD.buttons.some((DD => DD.pressed)) || vD.some((DD => Math.abs(DD) > SD))) return !0
            }
            return !1
          }(aD)
        }((0, TD.f)()),
        aD = new Set,
        jD = new Set,
        VD = ED => {
          DD = performance.now(), ED instanceof KeyboardEvent ? "keyup" === ED.type ? ("Meta" === ED.key && aD.clear(), aD.delete(ED.code)) : ED.metaKey || aD.add(ED.code) : "pointerdown" === ED.type ? jD.add(ED.pointerId) : "pointerup" !== ED.type && "pointercancel" !== ED.type || jD.delete(ED.pointerId)
        },
        eD = () => {
          aD.clear(), jD.clear()
        };
      for (const cD of CD) window.addEventListener(cD, VD, {
        capture: !0,
        passive: !0
      });
      const bD = FD.map((DD => (0, ID.d)(DD, VD)));
      return window.addEventListener("blur", eD), {
        pollMsUntilIdle: () => {
          const kD = performance.now();
          return (aD.size > 0 || jD.size > 0 || "visible" !== document.visibilityState || (0, mD.e)(document.activeElement) || ED()) && (DD = kD), Math.max(0, DD + ((0, cD.j)() ? yD : uD) - kD)
        },
        stop: () => {
          for (const DD of CD) window.removeEventListener(DD, VD, {
            capture: !0
          });
          for (const DD of bD) DD();
          window.removeEventListener("blur", eD)
        }
      }
    }
  },
  13664: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD
    });
    var cD = aD(13670),
      mD = aD(433),
      kD = aD(806);

    function TD(DD) {
      var ED, aD;
      if ((0, mD.L)(DD)) return !0;
      const TD = null !== (ED = null === (aD = kD.siteUsedData[kD.siteUsed]) || void 0 === aD ? void 0 : aD.adConfig.showRewardedAds) && void 0 !== ED && ED;
      for (const mD in DD) {
        const ED = DD[mD];
        if (null !== ED && void 0 !== ED && ED.items)
          for (const DD in ED.items)
            if ((0, cD.m)(ED.items[DD], TD)) return !1
      }
      return !0
    }
  },
  13754: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
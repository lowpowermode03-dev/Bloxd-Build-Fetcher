export const id = 121;
export const ids = [121];
export const modules = {
  8565: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => tw,
      f: () => Mw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(1567),
      Ow = xw(8573),
      Ww = xw(2797),
      Sw = xw(4993),
      Cw = xw(8580),
      Hw = xw(1446);
    const bw = new WeakMap;
    let mw = 0;

    function Dw(ww) {
      let dw = bw.get(ww);
      return void 0 === dw && (dw = mw++, bw.set(ww, dw)), dw
    }

    function Yw(ww) {
      let {
        piece: dw
      } = ww;
      return "space" === dw.kind ? (0, Hw.jsx)(Hw.Fragment, {
        children: dw.text
      }) : (0, Hw.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${dw.delayMs}ms`
        },
        children: (0, Hw.jsx)(Ow.b, {
          text: "icon" === dw.kind ? `[[${dw.icon}]]` : dw.text
        })
      })
    }

    function tw(ww) {
      let {
        display: dw
      } = ww;
      const {
        selectedLanguage: xw
      } = (0, vw.I)(), sw = (0, ow.useMemo)((() => (0, Cw.c)((0, Cw.e)(dw).plan.pieces)), [dw, xw.code]);
      return (0, Hw.jsxs)("div", {
        className: Kw()("Dialogue", {
          DialogueAnimateIn: !1 !== dw.animateIn
        }),
        children: [dw.speakerName && (0, Hw.jsx)(Ww.c, {
          text: dw.speakerName,
          className: "DialogueSpeaker"
        }), (0, Hw.jsx)("p", {
          className: "DialogueLine",
          children: sw.map(((ww, dw) => 1 === ww.length && "space" === ww[0].kind ? ww[0].text : (0, Hw.jsx)("span", {
            className: "DialogueGlue",
            children: ww.map(((ww, dw) => (0, Hw.jsx)(Yw, {
              piece: ww
            }, dw)))
          }, dw)))
        })]
      })
    }
    const Mw = (0, ow.memo)((function() {
      const ww = (0, Sw.l)("dialogue");
      return (0, Hw.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ww && (0, Hw.jsx)(tw, {
          display: ww
        }, Dw(ww))
      })
    }))
  },
  8573: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow
    });
    var sw = xw(66),
      Kw = xw(486),
      ow = xw(2991),
      vw = xw(1446);

    function Ow(ww) {
      let {
        text: dw
      } = ww;
      const xw = [];
      let Ow = "";
      return (0, Kw._c)(dw).forEach(((ww, dw) => {
        if ("string" === typeof ww || !(0, ow.g)(ww.icon)) return void(Ow += "string" === typeof ww ? ww : ww.icon);
        const Kw = Math.max(0, Ow.trimEnd().search(/\S{1,12}$/));
        xw.push((0, vw.jsxs)(sw.Fragment, {
          children: [Ow.slice(0, Kw), (0, vw.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Ow.slice(Kw), (0, vw.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ww.icon,
              children: (0, vw.jsx)(ow.e, {
                itemName: ww.icon,
                amount: 0
              })
            })]
          })]
        }, dw)), Ow = ""
      })), xw.push(Ow), (0, vw.jsx)(vw.Fragment, {
        children: xw
      })
    }
  },
  8490: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => nw,
      c: () => Mw
    });
    var sw = xw(66),
      Kw = xw(2038),
      ow = xw(2797),
      vw = xw(8496),
      Ow = xw(1446);
    const Ww = (0, sw.memo)((function(ww) {
      let {
        initialParameters: dw
      } = ww;
      const xw = (0, sw.useRef)(null),
        Kw = (0, sw.useRef)(null),
        Ww = (0, sw.useRef)(0),
        Sw = (0, sw.useRef)(null),
        Cw = dw.description,
        Hw = dw.zK,
        {
          scale: bw,
          rotation: mw
        } = null !== dw && void 0 !== dw ? dw : {},
        Dw = (0, vw.d)();
      return (0, sw.useEffect)((() => {
        const ww = Dw.onFrame((() => {
          const ww = Dw.getState();
          if (!ww.isActive || !xw.current || !Kw.current) return;
          const dw = ww.state;
          if (xw.current.value = dw.progress, dw.clickCount > Ww.current) {
            Ww.current = dw.clickCount;
            const ww = Kw.current;
            ww.classList.add("pulse"), Sw.current = setTimeout((() => {
              ww.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(Sw.current), ww()
        }
      }), [Dw]), (0, Ow.jsx)(Ow.Fragment, {
        children: (0, Ow.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== bw && {
              "--scale": bw
            },
            ...null !== mw && {
              "--rotation": `${mw}deg`
            }
          },
          children: [(0, Ow.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: xw
          }), (0, Ow.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: Kw,
            children: (0, Ow.jsx)(ow.c, {
              text: [{
                icon: Hw
              }]
            })
          }), (0, Ow.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, Ow.jsx)(ow.c, {
              text: Cw
            })
          })]
        })
      })
    }));
    var Sw = xw(1412),
      Cw = xw.n(Sw);
    const Hw = 2 * Math.PI * 90,
      bw = (0, sw.memo)((function(ww) {
        let {
          initialParameters: dw
        } = ww;
        const xw = (0, sw.useRef)(null),
          Kw = (0, sw.useRef)(null),
          Ww = (0, sw.useRef)(null),
          Sw = dw.label,
          bw = dw.icon,
          mw = dw.FK,
          {
            scale: Dw,
            rotation: Yw,
            ZK: tw
          } = null !== dw && void 0 !== dw ? dw : {},
          Mw = (0, vw.d)();
        return (0, sw.useEffect)((() => {
          const ww = Mw.onFrame((() => {
            var ww, dw;
            const sw = Mw.getState();
            if (!sw.isActive || !Kw.current) return;
            const ow = sw.state,
              vw = null !== (ww = ow.timeRemaining) && void 0 !== ww ? ww : 0,
              Ow = null !== (dw = ow.GK) && void 0 !== dw ? dw : 1,
              Sw = Hw * (1 - vw / Ow);
            Kw.current.style.strokeDashoffset = `${Sw}`, xw.current && (xw.current.style.opacity = vw > 0 ? "1" : "0"), Ww.current && mw && (Ww.current.textContent = `${(vw/1e3).toFixed(1)}s`)
          }));
          return () => {
            ww()
          }
        }), [Mw, mw]), (0, Ow.jsxs)("div", {
          className: "QTETimedClick",
          ref: xw,
          style: {
            ...null !== Dw && {
              "--scale": Dw
            },
            ...null !== Yw && {
              "--rotation": `${Yw}deg`
            }
          },
          children: [(0, Ow.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, Ow.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, Ow.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, Ow.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: Hw,
                ref: Kw
              })]
            }), (0, Ow.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, Ow.jsx)(ow.c, {
                text: [{
                  icon: bw
                }],
                className: Cw()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: tw
                })
              })
            })]
          }), (0, Ow.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, Ow.jsx)(ow.c, {
              text: Sw,
              className: "QTETimedClickLabelText"
            }), mw && (0, Ow.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: Ww
            })]
          })]
        })
      })),
      mw = (0, sw.memo)((function(ww) {
        let {
          initialParameters: dw
        } = ww;
        const xw = (0, sw.useRef)(null),
          Kw = (0, sw.useRef)(null),
          Ww = (0, sw.useRef)(null),
          Sw = (0, sw.useRef)(!1),
          Cw = dw.description,
          Hw = null === dw || void 0 === dw ? void 0 : dw.icon,
          bw = (0, vw.d)();
        return (0, sw.useEffect)((() => {
          const ww = bw.onFrame((() => {
            const ww = bw.getState();
            if (!ww.isActive) return;
            const dw = ww.state;
            if (xw.current) {
              const ww = 100 * (dw.catchZonePosition - dw.BK / 2);
              xw.current.style.left = `${ww}%`, xw.current.style.width = 100 * dw.BK + "%", dw.isCatching !== Sw.current && (Sw.current = dw.isCatching, dw.isCatching ? xw.current.classList.add("catching") : xw.current.classList.remove("catching"))
            }
            Kw.current && (Kw.current.style.left = 100 * dw.moverPosition + "%"), Ww.current && (Ww.current.value = dw.progress)
          }));
          return () => {
            ww()
          }
        }), [bw]), (0, Ow.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, Ow.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, Ow.jsx)(ow.c, {
              text: Cw
            })
          }), (0, Ow.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: Ww
          }), (0, Ow.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, Ow.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: xw
            }), (0, Ow.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: Kw,
              children: (0, Ow.jsx)("span", {
                children: Hw && (0, Ow.jsx)(ow.c, {
                  text: [{
                    icon: Hw,
                    style: {
                      fontSize: "4rem"
                    }
                  }]
                })
              })
            })]
          })]
        })
      }));
    var Dw = xw(476);
    const Yw = (0, sw.memo)((function(ww) {
        let {
          initialParameters: dw
        } = ww;
        const xw = (0, sw.useRef)(null),
          Kw = dw.label,
          Ww = dw.vo,
          {
            icon: Sw,
            scale: Cw,
            rotation: Hw
          } = null !== dw && void 0 !== dw ? dw : {},
          bw = 100 * (.5 - Ww / 2),
          mw = 100 * Ww,
          Yw = (0, vw.d)();
        return (0, sw.useEffect)((() => {
          const ww = Yw.onFrame((() => {
            const ww = Yw.getState();
            if (!ww.isActive || !xw.current) return;
            const dw = ww.state;
            xw.current.style.left = 100 * dw.markerPosition + "%"
          }));
          return () => {
            ww()
          }
        }), [Yw]), (0, Ow.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, Dw.J)(Cw) && {
              "--scale": Cw
            },
            ...!(0, Dw.J)(Hw) && {
              "--rotation": `${Hw}deg`
            }
          },
          children: [Sw && (0, Ow.jsx)(ow.c, {
            text: [{
              icon: Sw
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, Ow.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, Ow.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${bw}%`,
                width: `${mw}%`
              }
            }), (0, Ow.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: xw
            })]
          }), (0, Ow.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, Ow.jsx)(ow.c, {
              text: Kw
            })
          })]
        })
      })),
      tw = (0, sw.memo)((function(ww) {
        let {
          initialParameters: dw
        } = ww;
        const xw = (0, sw.useRef)(null),
          [Kw, Ww] = (0, sw.useState)((() => new Array(dw.Wo).fill("pending"))),
          [Sw, Cw] = (0, sw.useState)((() => {
            const ww = dw.bo;
            return (0, Dw.J)(ww) || ww <= 0 ? [] : new Array(ww).fill("pending")
          })),
          Hw = dw.label,
          {
            icon: bw
          } = dw,
          mw = (0, sw.useRef)(0),
          Yw = (0, sw.useRef)(0),
          tw = (0, sw.useRef)([]),
          Mw = (0, vw.d)();
        return (0, sw.useEffect)((() => {
          const ww = Mw.onFrame((() => {
            const ww = Mw.getState();
            if (!ww.isActive || !xw.current) return;
            const dw = ww.state,
              sw = 30 + 60 * dw.outerCircleProgress;
            if (xw.current.setAttribute("r", String(sw)), !0 === dw.lastClickResult && dw.successes > mw.current) {
              xw.current.classList.remove("QTERhythmClickOuterCircle--miss"), xw.current.classList.add("QTERhythmClickOuterCircle--hit");
              const ww = setTimeout((() => {
                var ww;
                null === (ww = xw.current) || void 0 === ww || ww.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              tw.current.push(ww)
            } else if (!1 === dw.lastClickResult && dw.misses > Yw.current) {
              xw.current.classList.remove("QTERhythmClickOuterCircle--hit"), xw.current.classList.add("QTERhythmClickOuterCircle--miss");
              const ww = setTimeout((() => {
                var ww;
                null === (ww = xw.current) || void 0 === ww || ww.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              tw.current.push(ww)
            }
            dw.successes === mw.current && dw.misses === Yw.current || (mw.current = dw.successes, Yw.current = dw.misses, Ww((ww => {
              const xw = [...ww];
              for (let sw = 0; sw < dw.Wo; sw++) xw[sw] = sw < dw.successes ? "success" : "pending";
              return xw
            })), Cw((ww => {
              if (0 === ww.length) return ww;
              const xw = [...ww];
              for (let sw = 0; sw < xw.length; sw++) xw[sw] = sw < dw.misses ? "miss" : "pending";
              return xw
            })))
          }));
          return () => {
            ww();
            for (const ww of tw.current) clearTimeout(ww);
            tw.current = []
          }
        }), [Mw]), (0, Ow.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, Ow.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Kw.map(((ww, dw) => (0, Ow.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === ww ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, dw)))
          }), (0, Ow.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, Ow.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, Ow.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, Ow.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: xw
              })]
            }), bw && (0, Ow.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, Ow.jsx)(ow.c, {
                text: [{
                  icon: bw
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), Sw.length > 0 && (0, Ow.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Sw.map(((ww, dw) => (0, Ow.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === ww ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, dw)))
          }), (0, Ow.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, Ow.jsx)(ow.c, {
              text: Hw
            })
          })]
        })
      }));

    function Mw(ww) {
      let {
        qte: dw
      } = ww;
      switch (dw.type) {
        case "progressBar":
          return (0, Ow.jsx)(Ww, {
            initialParameters: dw.parameters
          });
        case "timedClick":
          return (0, Ow.jsx)(bw, {
            initialParameters: dw.parameters
          });
        case "gravityBar":
          return (0, Ow.jsx)(mw, {
            initialParameters: dw.parameters
          });
        case "precisionBar":
          return (0, Ow.jsx)(Yw, {
            initialParameters: dw.parameters
          });
        case "rhythmClick":
          return (0, Ow.jsx)(tw, {
            initialParameters: dw.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const nw = (0, sw.memo)((function() {
      const [ww, dw] = (0, sw.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, Kw.h)("qteStateUpdated", (ww => {
        dw(ww)
      })), ww.isActive && ww.type ? (0, Ow.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, Ow.jsx)(Mw, {
          qte: ww
        })
      }) : null
    }))
  },
  8496: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      d: () => Ww
    });
    var sw = xw(66),
      Kw = xw(1693),
      ow = xw(8500);
    const vw = {
        getState: () => ow.c.getCurrentState(),
        onFrame: Kw.jb
      },
      Ow = (0, sw.createContext)(vw);

    function Ww() {
      return (0, sw.useContext)(Ow)
    }
  },
  8580: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => jw,
      e: () => Aw
    });
    var sw = xw(8585),
      Kw = xw(486);
    const ow = 120,
      vw = 260,
      Ow = 1.15,
      Ww = 1.2,
      Sw = 2,
      Cw = 1.08,
      Hw = .8,
      bw = .95,
      mw = 8,
      Dw = "[\"')\\]\u300d\u300f\uff09]*",
      Yw = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Dw}$`),
      tw = new RegExp(`[?\uff1f]${Dw}$`),
      Mw = new RegExp(`[!\uff01]${Dw}$`),
      nw = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Vw = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Iw = new RegExp(`[${Vw}]`),
      Nw = new RegExp(`[${Vw}]|[^${Vw}]+`, "g"),
      Pw = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function yw(ww) {
      let dw = 2166136261;
      for (let xw = 0; xw < ww.length; xw++) dw ^= ww.charCodeAt(xw), dw = Math.imul(dw, 16777619);
      return (dw >>> 0) / 4294967295 * 2 - 1
    }

    function Ew(ww) {
      var dw;
      if (Iw.test(ww)) return 1;
      const xw = ww.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        sw = xw.replace(/[^0-9]/g, "");
      if (sw.length > 0 && !/\p{L}/u.test(xw)) return Math.min(sw.length, 4);
      const Kw = null !== (dw = xw.match(Pw)) && void 0 !== dw ? dw : [];
      if (0 === Kw.length) {
        var ow, vw;
        const ww = null !== (ow = null === (vw = xw.match(/\p{L}/gu)) || void 0 === vw ? void 0 : vw.length) && void 0 !== ow ? ow : 0;
        return 0 === ww ? 0 : Math.min(Math.max(1, Math.round(ww / 2.5)), mw)
      }
      const Ow = xw.replace(/[^\p{L}]/gu, ""),
        Ww = Kw.length > 1 && "e" === Kw.at(-1) && Ow.endsWith("e") && !Ow.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ww.replace(/[^\p{L}]/gu, ""));
      return Math.min(Kw.length - (Ww ? 1 : 0), mw)
    }

    function fw(ww) {
      return ww.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Jw(ww) {
      const dw = ww.replace(/[^\p{L}]/gu, "");
      return dw.length >= 2 && dw === dw.toUpperCase() && dw !== dw.toLowerCase()
    }

    function pw(ww, dw) {
      var xw;
      const mw = dw && (0, sw.k)(dw),
        Dw = null !== (xw = null === mw || void 0 === mw ? void 0 : mw.syllableMs) && void 0 !== xw ? xw : sw.c,
        Vw = function(ww) {
          const dw = [];
          for (const sw of (0, Kw._c)(ww))
            if ("string" === typeof sw)
              for (const ww of sw.split(/(\s+)/)) {
                if ("" === ww) continue;
                if (/^\s+$/.test(ww)) {
                  dw.push({
                    kind: "space",
                    text: ww
                  });
                  continue
                }
                if (!Iw.test(ww)) {
                  dw.push({
                    kind: "word",
                    text: ww,
                    delayMs: 0
                  });
                  continue
                }
                let sw = !0;
                for (const Kw of null !== (xw = ww.match(Nw)) && void 0 !== xw ? xw : []) {
                  var xw;
                  const ww = dw.at(-1);
                  sw || "word" !== (null === ww || void 0 === ww ? void 0 : ww.kind) || Iw.test(Kw) || /[\p{L}\p{N}]/u.test(Kw) ? (sw || dw.push({
                    kind: "space",
                    text: "\u200b"
                  }), dw.push({
                    kind: "word",
                    text: Kw,
                    delayMs: 0
                  }), sw = !1) : ww.text += Kw
                }
              } else dw.push({
                kind: "icon",
                text: sw.icon,
                delayMs: 0
              });
          return dw
        }(ww),
        Pw = [];
      let pw = [];
      for (const sw of Vw) "space" !== sw.kind && (pw.push(sw), Yw.test(sw.text) && (Pw.push(pw), pw = []));
      Pw.push(pw);
      const Tw = [];
      let Uw = 0;
      for (const sw of Pw) {
        var iw, aw;
        const ww = null !== (iw = null === (aw = sw.at(-1)) || void 0 === aw ? void 0 : aw.text) && void 0 !== iw ? iw : "",
          dw = tw.test(ww),
          xw = Mw.test(ww),
          Kw = sw.map((ww => "word" === ww.kind ? Ew(ww.text) : 1)),
          Vw = Kw.findLastIndex((ww => ww > 0));
        for (const [tw, Mw] of sw.entries()) {
          const ww = "word" === Mw.kind,
            sw = Kw[tw];
          Mw.delayMs = Uw;
          for (let Kw = 0; mw && Kw < sw; Kw++) {
            const {
              intonation: ow
            } = mw;
            let vw = Vw > 0 ? -ow.declineSemitones * (tw / Vw) : 0;
            vw += yw(`${fw(Mw.text)}|${Kw}`) * ow.variationSemitones;
            const Yw = Math.min(1, ow.variationSemitones);
            let nw = mw.glideSemitones,
              Iw = 1;
            xw && (vw += ow.exclaimLiftSemitones, Iw *= Ow), dw && tw === Vw && (vw += ow.questionRiseSemitones * (sw > 1 ? .5 + .5 * Kw / (sw - 1) : 1), Kw === sw - 1 && (nw = Math.abs(nw) + ow.questionRiseSemitones / 2)), ww && Jw(Mw.text) && (vw += Sw * Yw, Iw *= Ww), sw > 1 && 0 === Kw && (vw += Hw * Yw, Iw *= Cw), Tw.push({
              atMs: Uw + Kw * Dw,
              semitones: vw,
              glideSemitones: nw,
              durationMs: Kw < sw - 1 ? Math.min(mw.durationMs, Dw * bw) : mw.durationMs,
              level: Iw
            })
          }
          Uw += sw * Dw + (Yw.test(Mw.text) ? vw : nw.test(Mw.text) ? ow : 0)
        }
      }
      return {
        pieces: Vw.map((ww => "space" === ww.kind ? ww : "icon" === ww.kind ? {
          kind: "icon",
          icon: ww.text,
          delayMs: ww.delayMs
        } : {
          kind: "word",
          text: ww.text,
          delayMs: ww.delayMs
        })),
        blips: Tw
      }
    }
    var Tw = xw(1567),
      Uw = xw(1619),
      iw = xw(2831);

    function aw(ww) {
      if ("string" === typeof ww) return ww;
      const dw = Uw.f.get().getCurrentLanguageCode();
      return (0, Tw.B)(dw, ww.translationKey, (0, Tw.x)(ww.params, iw.d.shown))
    }

    function Aw(ww) {
      const dw = void 0 === ww.voice ? null : (0, sw.m)(ww.voice),
        xw = dw && (0, sw.k)(dw);
      return {
        plan: pw(aw(ww.line), xw),
        synth: xw
      }
    }

    function jw(ww) {
      const dw = [];
      let xw = [];
      for (const [Kw, ow] of ww.entries()) {
        var sw;
        "space" === ow.kind && (" " !== ow.text || "icon" !== (null === (sw = ww[Kw + 1]) || void 0 === sw ? void 0 : sw.kind)) ? (xw.length > 0 && dw.push(xw), dw.push([ow]), xw = []) : xw.push(ow)
      }
      return xw.length > 0 && dw.push(xw), dw
    }
  },
  8500: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Iw,
      f: () => Mw
    });
    var sw = xw(1825),
      Kw = xw(17);
    var ow = xw(161);
    var vw = xw(476);
    var Ow = xw(4964),
      Ww = xw(8507),
      Sw = xw(8531),
      Cw = xw(8301);
    class Hw {
      constructor(ww, dw, xw, sw, Kw, ow) {
        this.id = ww, this.type = dw, this.parameters = xw, this.tearDownNotification = sw, this.onDonePromise = Kw, this.resolveRequest = ow
      }
    }
    const bw = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class mw {
      constructor(ww, dw, xw, sw, Kw, ow) {
        this.id = ww, this.type = dw, this.parameters = xw, this.resolveRequest = sw, this.onDonePromise = Kw, this.tearDownNotification = ow, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const vw = Mw[dw];
        if (!vw) throw console.error(`No QTE implementation registered for type: ${dw}`), new Error(`No QTE implementation registered for type: ${dw}`);
        this.implementation = new vw(xw, (ww => {
          this.isCompleted = !0, this.resolveRequest(ww)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Kw.m.subscribe("QTEMouseState", (ww => {
          let {
            isDown: dw
          } = ww;
          this.isCompleted || this.implementation.handleMouseInput(dw)
        })), this.stopInputActions = (0, Sw.i)((ww => {
          this.isCompleted || !bw.has(ww.action) && !(0, Sw.e)(ww) || this.implementation.handleMouseInput(ww.down)
        })), this.tickSub = Kw.m.subscribe("noaTick", (ww => {
          if (this.isCompleted) return;
          const dw = ww / 1e3;
          this.implementation.handleTick(dw)
        })), this.stopShellTicks = (0, Ww.z)((() => {
          this.isCompleted || this.implementation.handleTick(Ow.r / 1e3)
        }))
      }
      cleanup() {
        var ww, dw;
        this.mouseSub && (Kw.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ww = this.stopInputActions) || void 0 === ww || ww.call(this), this.stopInputActions = null, null === (dw = this.stopShellTicks) || void 0 === dw || dw.call(this), this.stopShellTicks = null, this.tickSub && (Kw.m.unsubscribe(this.tickSub), this.tickSub = null)
      }
      async waitUntilDone() {
        await this.onDonePromise
      }
      getState() {
        return this.implementation.getState()
      }
      tearDown() {
        this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
      }
    }
    const Dw = new sw.b,
      Yw = new Map;
    let tw = null;
    const Mw = {
      progressBar: class {
        constructor(ww, dw, xw) {
          var sw, Kw, ow, vw;
          this.resolveRequest = dw, this.tearDownNotification = xw, this.progress = 0, this.kK = void 0, this.QK = void 0, this.RK = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Ow = ww;
          this.kK = null !== (sw = Ow.kK) && void 0 !== sw ? sw : .075, this.QK = null !== (Kw = Ow.QK) && void 0 !== Kw ? Kw : 1, this.progress = null !== (ow = Ow.lK) && void 0 !== ow ? ow : 30, this.RK = null !== (vw = Ow.RK) && void 0 !== vw && vw, this.parameters = Ow
        }
        handleMouseInput(ww) {
          ww && !this.isCompleted && (this.clickCount++, this.progress += this.QK, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.kK, this.RK && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              progress: this.progress,
              clickCount: this.clickCount
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      timedClick: class {
        constructor(ww, dw, xw) {
          var sw;
          this.resolveRequest = dw, this.tearDownNotification = xw, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ww, this.timeWindowMs = null !== (sw = this.parameters.GK) && void 0 !== sw ? sw : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ww) {
          if (!ww || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          const ww = Date.now() - this.startTime,
            dw = Math.max(0, this.timeWindowMs - ww);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: dw,
              GK: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ww, dw, xw) {
          var sw;
          this.resolveRequest = dw, this.tearDownNotification = xw, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Kw = ww;
          this.parameters = {
            ...Kw,
            BK: ow.d.clamp(Kw.BK, .05, 1)
          }, this.progress = null !== (sw = Kw.lK) && void 0 !== sw ? sw : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ww) {
          this.isMouseDown = ww
        }
        handleTick(ww) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ww))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ww = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ww * this.parameters.LK * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ww = ow.d.clamp(1 - .7 * this.parameters.gK, 0, 1.4);
          return Math.floor(60 * ww + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.wo : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = ow.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ww = this.parameters.BK / 2,
            dw = ww,
            xw = 1 - ww;
          this.catchZonePosition <= dw ? (this.catchZonePosition = dw, this.catchZoneVelocity = 0) : this.catchZonePosition >= xw && (this.catchZonePosition = xw, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ww = this.parameters.BK / 2;
          return this.moverPosition >= this.catchZonePosition - ww && this.moverPosition <= this.catchZonePosition + ww
        }
        updateProgress(ww) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.xo * ww : this.progress -= this.parameters.Ko * ww, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.RK && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              BK: this.parameters.BK,
              moverPosition: this.moverPosition,
              progress: this.progress,
              isCatching: this.isMoverInCatchZone()
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      precisionBar: class {
        constructor(ww, dw, xw) {
          var sw, Kw, vw, Ow, Ww;
          this.resolveRequest = dw, this.tearDownNotification = xw, this.startTime = void 0, this.speed = void 0, this.vo = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Sw = ww;
          this.parameters = {
            ...Sw,
            speed: null !== (sw = Sw.speed) && void 0 !== sw ? sw : .5,
            vo: ow.d.clamp(Sw.vo, .05, 1),
            label: null !== (Kw = Sw.label) && void 0 !== Kw ? Kw : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (vw = Sw.icon) && void 0 !== vw ? vw : null,
            scale: null !== (Ow = Sw.scale) && void 0 !== Ow ? Ow : 1,
            rotation: null !== (Ww = Sw.rotation) && void 0 !== Ww ? Ww : 0
          }, this.speed = this.parameters.speed, this.vo = this.parameters.vo, this.startTime = Date.now()
        }
        handleMouseInput(ww) {
          if (ww) {
            this.updateMarkerPosition();
            const ww = Math.abs(this.markerPosition - .5) <= this.vo / 2;
            this.complete(ww)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ww = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ww <= .5 ? 2 * ww : 2 - 2 * ww
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          return this.updateMarkerPosition(), {
            type: this.type,
            parameters: this.parameters,
            state: {
              markerPosition: this.markerPosition
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      rhythmClick: class {
        constructor(ww, dw, xw) {
          this.resolveRequest = dw, this.tearDownNotification = xw, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ww, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ww) {
          if (!ww || this.isCompleted) return;
          const dw = this.getOuterCircleProgress();
          if (dw <= this.parameters.Ho && dw >= -this.parameters.Ho) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Wo) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, vw.J)(this.parameters.bo) && this.misses > this.parameters.bo ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Ho && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Co
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Wo: this.parameters.Wo,
              misses: this.misses,
              lastClickResult: this.lastClickResult
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      }
    };

    function nw() {
      (0, Cw.j)(Ow.v.Qte, tw ? Ow.v.Qte : 0), tw ? Kw.m.Mb("qteStateUpdated", tw.getState()) : Kw.m.Mb("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Vw {
      constructor(ww, dw) {
        this.resultPromise = ww, this.tearDownQTE = dw
      }
      static create(ww, dw, xw) {
        const sw = Promise.race([ww, dw]);
        return new Vw(sw, xw)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Iw {
      static queueQTE(ww, dw, xw) {
        let sw, Kw;
        const ow = new Promise((ww => {
            sw = ww
          })),
          vw = new Promise((ww => {
            Kw = () => {
              ww("qteTornDown")
            }
          })),
          Ow = Promise.race([ow, vw]).then((() => {})),
          Ww = new Hw(ww, dw, xw, Kw, Ow, sw);
        return Yw.set(ww, Ww), Dw.enqueue(Ww), tw || this.processNextQTE(), Vw.create(ow, vw, Kw)
      }
      static async processNextQTE() {
        if (tw || Dw.isEmpty()) return void(Dw.isEmpty() && tw && (tw = null, nw()));
        const ww = await Dw.dequeue();
        if (!Yw.has(ww.id)) return void await this.processNextQTE();
        Yw.delete(ww.id);
        const dw = new mw(ww.id, ww.type, ww.parameters, ww.resolveRequest, ww.onDonePromise, ww.tearDownNotification);
        tw = dw, nw();
        try {
          await dw.waitUntilDone()
        } catch (xw) {
          console.error("Error while waiting for QTE to resolve:", xw.stack)
        }
        tw === dw && (tw.cleanup(), tw = null, nw()), await this.processNextQTE()
      }
      static cancelQTE(ww) {
        if (tw && tw.id === ww) return tw.tearDown(), tw = null, nw(), void this.processNextQTE();
        const dw = Yw.get(ww);
        dw && (Yw.delete(ww), dw.tearDownNotification())
      }
      static getCurrentState() {
        return tw ? tw.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        tw && (tw.tearDown(), tw = null), Yw.forEach(((ww, dw) => {
          this.cancelQTE(dw)
        })), Dw.emptyQueue(), Yw.clear(), nw()
      }
    }
  },
  8585: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => sw,
      h: () => ow,
      k: () => Ww,
      m: () => vw
    });
    const sw = ["sine", "triangle", "square", "sawtooth"],
      Kw = 55,
      ow = {
        soft: {
          waveform: "sine",
          pitchHz: 300,
          glideSemitones: -.5,
          durationMs: 80,
          attackMs: 6,
          releaseMs: 18,
          lowpassHz: null,
          volume: .6,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 1.5,
            questionRiseSemitones: 3.5,
            exclaimLiftSemitones: 1.5
          },
          syllableMs: 60
        },
        regular: {
          waveform: "triangle",
          pitchHz: 195,
          glideSemitones: -.6,
          durationMs: 70,
          attackMs: 2,
          releaseMs: 12,
          lowpassHz: null,
          volume: 1,
          intonation: {
            variationSemitones: 1.5,
            declineSemitones: 2,
            questionRiseSemitones: 4,
            exclaimLiftSemitones: 2
          },
          syllableMs: 52
        },
        dark: {
          waveform: "sawtooth",
          pitchHz: 80,
          glideSemitones: -.6,
          durationMs: 85,
          attackMs: 6,
          releaseMs: 16,
          lowpassHz: 420,
          volume: 1.05,
          intonation: {
            variationSemitones: 1,
            declineSemitones: 3.5,
            questionRiseSemitones: 2.5,
            exclaimLiftSemitones: 1
          },
          syllableMs: 64
        },
        "high-pitched": {
          waveform: "triangle",
          pitchHz: 300,
          glideSemitones: -.8,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: null,
          volume: .8,
          intonation: {
            variationSemitones: 2.2,
            declineSemitones: 2,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3
          },
          syllableMs: 44
        },
        gruff: {
          waveform: "sawtooth",
          pitchHz: 105,
          glideSemitones: -.8,
          durationMs: 75,
          attackMs: 4,
          releaseMs: 14,
          lowpassHz: 900,
          volume: .85,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 3,
            questionRiseSemitones: 3,
            exclaimLiftSemitones: 2
          },
          syllableMs: 58
        },
        lively: {
          waveform: "square",
          pitchHz: 230,
          glideSemitones: .6,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: 2400,
          volume: .5,
          intonation: {
            variationSemitones: 2.6,
            declineSemitones: 1.5,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3.5
          },
          syllableMs: 44
        },
        posh: {
          waveform: "triangle",
          pitchHz: 175,
          glideSemitones: 1.2,
          durationMs: 90,
          attackMs: 6,
          releaseMs: 20,
          lowpassHz: 2e3,
          volume: 1,
          intonation: {
            variationSemitones: 2,
            declineSemitones: 4,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 2.5
          },
          syllableMs: 60
        },
        mechanical: {
          waveform: "square",
          pitchHz: 140,
          glideSemitones: 0,
          durationMs: 60,
          attackMs: 0,
          releaseMs: 4,
          lowpassHz: 1400,
          volume: .55,
          intonation: {
            variationSemitones: 0,
            declineSemitones: 0,
            questionRiseSemitones: 0,
            exclaimLiftSemitones: 0
          },
          syllableMs: 62
        }
      };

    function vw(ww) {
      return "string" !== typeof ww ? ww : Object.hasOwn(ow, ww) ? ow[ww] : null
    }

    function Ow(ww, dw, xw) {
      return Math.min(xw, Math.max(dw, ww))
    }

    function Ww(ww) {
      const dw = Ow(ww.durationMs, 10, 500),
        xw = Ow(ww.attackMs, 0, dw),
        {
          intonation: Kw
        } = ww;
      return {
        waveform: sw.includes(ww.waveform) ? ww.waveform : "sine",
        pitchHz: Ow(ww.pitchHz, 20, 4e3),
        glideSemitones: Ow(ww.glideSemitones, -24, 24),
        durationMs: dw,
        attackMs: xw,
        releaseMs: Ow(ww.releaseMs, 0, dw - xw),
        lowpassHz: null === ww.lowpassHz ? null : Ow(ww.lowpassHz, 20, 2e4),
        volume: Ow(ww.volume, 0, 2),
        intonation: {
          variationSemitones: Ow(Kw.variationSemitones, 0, 6),
          declineSemitones: Ow(Kw.declineSemitones, 0, 12),
          questionRiseSemitones: Ow(Kw.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Ow(Kw.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Ow(ww.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
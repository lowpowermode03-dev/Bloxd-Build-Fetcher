export const id = 120;
export const ids = [120];
export const modules = {
  8162: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      d: () => zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(1470),
      li = Ui(8168),
      Gi = Ui(2579),
      Ii = Ui(4538),
      vi = Ui(8176),
      Si = Ui(1366);
    const Pi = new WeakMap;
    let Di = 0;

    function Zi(ii) {
      let ui = Pi.get(ii);
      return void 0 === ui && (ui = Di++, Pi.set(ii, ui)), ui
    }

    function Xi(ii) {
      let {
        piece: ui
      } = ii;
      return "space" === ui.kind ? (0, Si.jsx)(Si.Fragment, {
        children: ui.text
      }) : (0, Si.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${ui.delayMs}ms`
        },
        children: (0, Si.jsx)(li.c, {
          text: "icon" === ui.kind ? `[[${ui.icon}]]` : ui.text
        })
      })
    }

    function Qi(ii) {
      let {
        display: ui
      } = ii;
      const {
        selectedLanguage: Ui
      } = (0, mi.H)(), ei = (0, Wi.useMemo)((() => (0, vi.b)((0, vi.c)(ui).plan.pieces)), [ui, Ui.code]);
      return (0, Si.jsxs)("div", {
        className: Ri()("Dialogue", {
          DialogueAnimateIn: !1 !== ui.animateIn
        }),
        children: [ui.speakerName && (0, Si.jsx)(Gi.b, {
          text: ui.speakerName,
          className: "DialogueSpeaker"
        }), (0, Si.jsx)("p", {
          className: "DialogueLine",
          children: ei.map(((ii, ui) => 1 === ii.length && "space" === ii[0].kind ? ii[0].text : (0, Si.jsx)("span", {
            className: "DialogueGlue",
            children: ii.map(((ii, ui) => (0, Si.jsx)(Xi, {
              piece: ii
            }, ui)))
          }, ui)))
        })]
      })
    }
    const zi = (0, Wi.memo)((function() {
      const ii = (0, Ii.o)("dialogue");
      return (0, Si.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ii && (0, Si.jsx)(Qi, {
          display: ii
        }, Zi(ii))
      })
    }))
  },
  8168: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li
    });
    var ei = Ui(80),
      Ri = Ui(476),
      Wi = Ui(2778),
      mi = Ui(1366);

    function li(ii) {
      let {
        text: ui
      } = ii;
      const Ui = [];
      let li = "";
      return (0, Ri.Qc)(ui).forEach(((ii, ui) => {
        if ("string" === typeof ii || !(0, Wi.e)(ii.icon)) return void(li += "string" === typeof ii ? ii : ii.icon);
        const Ri = Math.max(0, li.trimEnd().search(/\S{1,12}$/));
        Ui.push((0, mi.jsxs)(ei.Fragment, {
          children: [li.slice(0, Ri), (0, mi.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [li.slice(Ri), (0, mi.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ii.icon,
              children: (0, mi.jsx)(Wi.c, {
                itemName: ii.icon,
                amount: 0
              })
            })]
          })]
        }, ui)), li = ""
      })), Ui.push(li), (0, mi.jsx)(mi.Fragment, {
        children: Ui
      })
    }
  },
  8078: (ii, ui, Ui) => {
    Ui.d(ui, {
      g: () => Yi,
      d: () => zi
    });
    var ei = Ui(80),
      Ri = Ui(1928),
      Wi = Ui(2579),
      mi = Ui(8087),
      li = Ui(1366);
    const Gi = (0, ei.memo)((function(ii) {
      let {
        initialParameters: ui
      } = ii;
      const Ui = (0, ei.useRef)(null),
        Ri = (0, ei.useRef)(null),
        Gi = (0, ei.useRef)(0),
        Ii = (0, ei.useRef)(null),
        vi = ui.description,
        Si = ui.cW,
        {
          scale: Pi,
          rotation: Di
        } = null !== ui && void 0 !== ui ? ui : {},
        Zi = (0, mi.d)();
      return (0, ei.useEffect)((() => {
        const ii = Zi.onFrame((() => {
          const ii = Zi.getState();
          if (!ii.isActive || !Ui.current || !Ri.current) return;
          const ui = ii.state;
          if (Ui.current.value = ui.progress, ui.clickCount > Gi.current) {
            Gi.current = ui.clickCount;
            const ii = Ri.current;
            ii.classList.add("pulse"), Ii.current = setTimeout((() => {
              ii.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(Ii.current), ii()
        }
      }), [Zi]), (0, li.jsx)(li.Fragment, {
        children: (0, li.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== Pi && {
              "--scale": Pi
            },
            ...null !== Di && {
              "--rotation": `${Di}deg`
            }
          },
          children: [(0, li.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: Ui
          }), (0, li.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: Ri,
            children: (0, li.jsx)(Wi.b, {
              text: [{
                icon: Si
              }]
            })
          }), (0, li.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, li.jsx)(Wi.b, {
              text: vi
            })
          })]
        })
      })
    }));
    var Ii = Ui(1320),
      vi = Ui.n(Ii);
    const Si = 2 * Math.PI * 90,
      Pi = (0, ei.memo)((function(ii) {
        let {
          initialParameters: ui
        } = ii;
        const Ui = (0, ei.useRef)(null),
          Ri = (0, ei.useRef)(null),
          Gi = (0, ei.useRef)(null),
          Ii = ui.label,
          Pi = ui.icon,
          Di = ui.xW,
          {
            scale: Zi,
            rotation: Xi,
            aW: Qi
          } = null !== ui && void 0 !== ui ? ui : {},
          zi = (0, mi.d)();
        return (0, ei.useEffect)((() => {
          const ii = zi.onFrame((() => {
            var ii, ui;
            const ei = zi.getState();
            if (!ei.isActive || !Ri.current) return;
            const Wi = ei.state,
              mi = null !== (ii = Wi.timeRemaining) && void 0 !== ii ? ii : 0,
              li = null !== (ui = Wi.FW) && void 0 !== ui ? ui : 1,
              Ii = Si * (1 - mi / li);
            Ri.current.style.strokeDashoffset = `${Ii}`, Ui.current && (Ui.current.style.opacity = mi > 0 ? "1" : "0"), Gi.current && Di && (Gi.current.textContent = `${(mi/1e3).toFixed(1)}s`)
          }));
          return () => {
            ii()
          }
        }), [zi, Di]), (0, li.jsxs)("div", {
          className: "QTETimedClick",
          ref: Ui,
          style: {
            ...null !== Zi && {
              "--scale": Zi
            },
            ...null !== Xi && {
              "--rotation": `${Xi}deg`
            }
          },
          children: [(0, li.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, li.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, li.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, li.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: Si,
                ref: Ri
              })]
            }), (0, li.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, li.jsx)(Wi.b, {
                text: [{
                  icon: Pi
                }],
                className: vi()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: Qi
                })
              })
            })]
          }), (0, li.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, li.jsx)(Wi.b, {
              text: Ii,
              className: "QTETimedClickLabelText"
            }), Di && (0, li.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: Gi
            })]
          })]
        })
      })),
      Di = (0, ei.memo)((function(ii) {
        let {
          initialParameters: ui
        } = ii;
        const Ui = (0, ei.useRef)(null),
          Ri = (0, ei.useRef)(null),
          Gi = (0, ei.useRef)(null),
          Ii = (0, ei.useRef)(!1),
          vi = ui.description,
          Si = null === ui || void 0 === ui ? void 0 : ui.icon,
          Pi = (0, mi.d)();
        return (0, ei.useEffect)((() => {
          const ii = Pi.onFrame((() => {
            const ii = Pi.getState();
            if (!ii.isActive) return;
            const ui = ii.state;
            if (Ui.current) {
              const ii = 100 * (ui.catchZonePosition - ui.MW / 2);
              Ui.current.style.left = `${ii}%`, Ui.current.style.width = 100 * ui.MW + "%", ui.isCatching !== Ii.current && (Ii.current = ui.isCatching, ui.isCatching ? Ui.current.classList.add("catching") : Ui.current.classList.remove("catching"))
            }
            Ri.current && (Ri.current.style.left = 100 * ui.moverPosition + "%"), Gi.current && (Gi.current.value = ui.progress)
          }));
          return () => {
            ii()
          }
        }), [Pi]), (0, li.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, li.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, li.jsx)(Wi.b, {
              text: vi
            })
          }), (0, li.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: Gi
          }), (0, li.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, li.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: Ui
            }), (0, li.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: Ri,
              children: (0, li.jsx)("span", {
                children: Si && (0, li.jsx)(Wi.b, {
                  text: [{
                    icon: Si,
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
    var Zi = Ui(458);
    const Xi = (0, ei.memo)((function(ii) {
        let {
          initialParameters: ui
        } = ii;
        const Ui = (0, ei.useRef)(null),
          Ri = ui.label,
          Gi = ui.im,
          {
            icon: Ii,
            scale: vi,
            rotation: Si
          } = null !== ui && void 0 !== ui ? ui : {},
          Pi = 100 * (.5 - Gi / 2),
          Di = 100 * Gi,
          Xi = (0, mi.d)();
        return (0, ei.useEffect)((() => {
          const ii = Xi.onFrame((() => {
            const ii = Xi.getState();
            if (!ii.isActive || !Ui.current) return;
            const ui = ii.state;
            Ui.current.style.left = 100 * ui.markerPosition + "%"
          }));
          return () => {
            ii()
          }
        }), [Xi]), (0, li.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, Zi.C)(vi) && {
              "--scale": vi
            },
            ...!(0, Zi.C)(Si) && {
              "--rotation": `${Si}deg`
            }
          },
          children: [Ii && (0, li.jsx)(Wi.b, {
            text: [{
              icon: Ii
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, li.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, li.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${Pi}%`,
                width: `${Di}%`
              }
            }), (0, li.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: Ui
            })]
          }), (0, li.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, li.jsx)(Wi.b, {
              text: Ri
            })
          })]
        })
      })),
      Qi = (0, ei.memo)((function(ii) {
        let {
          initialParameters: ui
        } = ii;
        const Ui = (0, ei.useRef)(null),
          [Ri, Gi] = (0, ei.useState)((() => new Array(ui.Um).fill("pending"))),
          [Ii, vi] = (0, ei.useState)((() => {
            const ii = ui.lm;
            return (0, Zi.C)(ii) || ii <= 0 ? [] : new Array(ii).fill("pending")
          })),
          Si = ui.label,
          {
            icon: Pi
          } = ui,
          Di = (0, ei.useRef)(0),
          Xi = (0, ei.useRef)(0),
          Qi = (0, ei.useRef)([]),
          zi = (0, mi.d)();
        return (0, ei.useEffect)((() => {
          const ii = zi.onFrame((() => {
            const ii = zi.getState();
            if (!ii.isActive || !Ui.current) return;
            const ui = ii.state,
              ei = 30 + 60 * ui.outerCircleProgress;
            if (Ui.current.setAttribute("r", String(ei)), !0 === ui.lastClickResult && ui.successes > Di.current) {
              Ui.current.classList.remove("QTERhythmClickOuterCircle--miss"), Ui.current.classList.add("QTERhythmClickOuterCircle--hit");
              const ii = setTimeout((() => {
                var ii;
                null === (ii = Ui.current) || void 0 === ii || ii.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              Qi.current.push(ii)
            } else if (!1 === ui.lastClickResult && ui.misses > Xi.current) {
              Ui.current.classList.remove("QTERhythmClickOuterCircle--hit"), Ui.current.classList.add("QTERhythmClickOuterCircle--miss");
              const ii = setTimeout((() => {
                var ii;
                null === (ii = Ui.current) || void 0 === ii || ii.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              Qi.current.push(ii)
            }
            ui.successes === Di.current && ui.misses === Xi.current || (Di.current = ui.successes, Xi.current = ui.misses, Gi((ii => {
              const Ui = [...ii];
              for (let ei = 0; ei < ui.Um; ei++) Ui[ei] = ei < ui.successes ? "success" : "pending";
              return Ui
            })), vi((ii => {
              if (0 === ii.length) return ii;
              const Ui = [...ii];
              for (let ei = 0; ei < Ui.length; ei++) Ui[ei] = ei < ui.misses ? "miss" : "pending";
              return Ui
            })))
          }));
          return () => {
            ii();
            for (const ii of Qi.current) clearTimeout(ii);
            Qi.current = []
          }
        }), [zi]), (0, li.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, li.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Ri.map(((ii, ui) => (0, li.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === ii ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, ui)))
          }), (0, li.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, li.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, li.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, li.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: Ui
              })]
            }), Pi && (0, li.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, li.jsx)(Wi.b, {
                text: [{
                  icon: Pi
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), Ii.length > 0 && (0, li.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Ii.map(((ii, ui) => (0, li.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === ii ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, ui)))
          }), (0, li.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, li.jsx)(Wi.b, {
              text: Si
            })
          })]
        })
      }));

    function zi(ii) {
      let {
        qte: ui
      } = ii;
      switch (ui.type) {
        case "progressBar":
          return (0, li.jsx)(Gi, {
            initialParameters: ui.parameters
          });
        case "timedClick":
          return (0, li.jsx)(Pi, {
            initialParameters: ui.parameters
          });
        case "gravityBar":
          return (0, li.jsx)(Di, {
            initialParameters: ui.parameters
          });
        case "precisionBar":
          return (0, li.jsx)(Xi, {
            initialParameters: ui.parameters
          });
        case "rhythmClick":
          return (0, li.jsx)(Qi, {
            initialParameters: ui.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const Yi = (0, ei.memo)((function() {
      const [ii, ui] = (0, ei.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, Ri.h)("qteStateUpdated", (ii => {
        ui(ii)
      })), ii.isActive && ii.type ? (0, li.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, li.jsx)(zi, {
          qte: ii
        })
      }) : null
    }))
  },
  8087: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      d: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(1609),
      Wi = Ui(8095);
    const mi = {
        getState: () => Wi.c.getCurrentState(),
        onFrame: Ri._
      },
      li = (0, ei.createContext)(mi);

    function Gi() {
      return (0, ei.useContext)(li)
    }
  },
  8176: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => fi,
      c: () => Ei
    });
    var ei = Ui(8182),
      Ri = Ui(476);
    const Wi = 120,
      mi = 260,
      li = 1.15,
      Gi = 1.2,
      Ii = 2,
      vi = 1.08,
      Si = .8,
      Pi = .95,
      Di = 8,
      Zi = "[\"')\\]\u300d\u300f\uff09]*",
      Xi = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Zi}$`),
      Qi = new RegExp(`[?\uff1f]${Zi}$`),
      zi = new RegExp(`[!\uff01]${Zi}$`),
      Yi = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      di = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      si = new RegExp(`[${di}]`),
      Oi = new RegExp(`[${di}]|[^${di}]+`, "g"),
      ti = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Ti(ii) {
      let ui = 2166136261;
      for (let Ui = 0; Ui < ii.length; Ui++) ui ^= ii.charCodeAt(Ui), ui = Math.imul(ui, 16777619);
      return (ui >>> 0) / 4294967295 * 2 - 1
    }

    function qi(ii) {
      var ui;
      if (si.test(ii)) return 1;
      const Ui = ii.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        ei = Ui.replace(/[^0-9]/g, "");
      if (ei.length > 0 && !/\p{L}/u.test(Ui)) return Math.min(ei.length, 4);
      const Ri = null !== (ui = Ui.match(ti)) && void 0 !== ui ? ui : [];
      if (0 === Ri.length) {
        var Wi, mi;
        const ii = null !== (Wi = null === (mi = Ui.match(/\p{L}/gu)) || void 0 === mi ? void 0 : mi.length) && void 0 !== Wi ? Wi : 0;
        return 0 === ii ? 0 : Math.min(Math.max(1, Math.round(ii / 2.5)), Di)
      }
      const li = Ui.replace(/[^\p{L}]/gu, ""),
        Gi = Ri.length > 1 && "e" === Ri.at(-1) && li.endsWith("e") && !li.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ii.replace(/[^\p{L}]/gu, ""));
      return Math.min(Ri.length - (Gi ? 1 : 0), Di)
    }

    function gi(ii) {
      return ii.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ri(ii) {
      const ui = ii.replace(/[^\p{L}]/gu, "");
      return ui.length >= 2 && ui === ui.toUpperCase() && ui !== ui.toLowerCase()
    }

    function ki(ii, ui) {
      var Ui;
      const Di = ui && (0, ei.m)(ui),
        Zi = null !== (Ui = null === Di || void 0 === Di ? void 0 : Di.syllableMs) && void 0 !== Ui ? Ui : ei.e,
        di = function(ii) {
          const ui = [];
          for (const ei of (0, Ri.Qc)(ii))
            if ("string" === typeof ei)
              for (const ii of ei.split(/(\s+)/)) {
                if ("" === ii) continue;
                if (/^\s+$/.test(ii)) {
                  ui.push({
                    kind: "space",
                    text: ii
                  });
                  continue
                }
                if (!si.test(ii)) {
                  ui.push({
                    kind: "word",
                    text: ii,
                    delayMs: 0
                  });
                  continue
                }
                let ei = !0;
                for (const Ri of null !== (Ui = ii.match(Oi)) && void 0 !== Ui ? Ui : []) {
                  var Ui;
                  const ii = ui.at(-1);
                  ei || "word" !== (null === ii || void 0 === ii ? void 0 : ii.kind) || si.test(Ri) || /[\p{L}\p{N}]/u.test(Ri) ? (ei || ui.push({
                    kind: "space",
                    text: "\u200b"
                  }), ui.push({
                    kind: "word",
                    text: Ri,
                    delayMs: 0
                  }), ei = !1) : ii.text += Ri
                }
              } else ui.push({
                kind: "icon",
                text: ei.icon,
                delayMs: 0
              });
          return ui
        }(ii),
        ti = [];
      let ki = [];
      for (const ei of di) "space" !== ei.kind && (ki.push(ei), Xi.test(ei.text) && (ti.push(ki), ki = []));
      ti.push(ki);
      const ji = [];
      let ni = 0;
      for (const ei of ti) {
        var Vi, Hi;
        const ii = null !== (Vi = null === (Hi = ei.at(-1)) || void 0 === Hi ? void 0 : Hi.text) && void 0 !== Vi ? Vi : "",
          ui = Qi.test(ii),
          Ui = zi.test(ii),
          Ri = ei.map((ii => "word" === ii.kind ? qi(ii.text) : 1)),
          di = Ri.findLastIndex((ii => ii > 0));
        for (const [Qi, zi] of ei.entries()) {
          const ii = "word" === zi.kind,
            ei = Ri[Qi];
          zi.delayMs = ni;
          for (let Ri = 0; Di && Ri < ei; Ri++) {
            const {
              intonation: Wi
            } = Di;
            let mi = di > 0 ? -Wi.declineSemitones * (Qi / di) : 0;
            mi += Ti(`${gi(zi.text)}|${Ri}`) * Wi.variationSemitones;
            const Xi = Math.min(1, Wi.variationSemitones);
            let Yi = Di.glideSemitones,
              si = 1;
            Ui && (mi += Wi.exclaimLiftSemitones, si *= li), ui && Qi === di && (mi += Wi.questionRiseSemitones * (ei > 1 ? .5 + .5 * Ri / (ei - 1) : 1), Ri === ei - 1 && (Yi = Math.abs(Yi) + Wi.questionRiseSemitones / 2)), ii && ri(zi.text) && (mi += Ii * Xi, si *= Gi), ei > 1 && 0 === Ri && (mi += Si * Xi, si *= vi), ji.push({
              atMs: ni + Ri * Zi,
              semitones: mi,
              glideSemitones: Yi,
              durationMs: Ri < ei - 1 ? Math.min(Di.durationMs, Zi * Pi) : Di.durationMs,
              level: si
            })
          }
          ni += ei * Zi + (Xi.test(zi.text) ? mi : Yi.test(zi.text) ? Wi : 0)
        }
      }
      return {
        pieces: di.map((ii => "space" === ii.kind ? ii : "icon" === ii.kind ? {
          kind: "icon",
          icon: ii.text,
          delayMs: ii.delayMs
        } : {
          kind: "word",
          text: ii.text,
          delayMs: ii.delayMs
        })),
        blips: ji
      }
    }
    var ji = Ui(1470),
      ni = Ui(1521),
      Vi = Ui(2618);

    function Hi(ii) {
      if ("string" === typeof ii) return ii;
      const ui = ni.d.get().getCurrentLanguageCode();
      return (0, ji.w)(ui, ii.translationKey, (0, ji.t)(ii.params, Vi.d.shown))
    }

    function Ei(ii) {
      const ui = void 0 === ii.voice ? null : (0, ei.n)(ii.voice),
        Ui = ui && (0, ei.m)(ui);
      return {
        plan: ki(Hi(ii.line), Ui),
        synth: Ui
      }
    }

    function fi(ii) {
      const ui = [];
      let Ui = [];
      for (const [Ri, Wi] of ii.entries()) {
        var ei;
        "space" === Wi.kind && (" " !== Wi.text || "icon" !== (null === (ei = ii[Ri + 1]) || void 0 === ei ? void 0 : ei.kind)) ? (Ui.length > 0 && ui.push(Ui), ui.push([Wi]), Ui = []) : Ui.push(Wi)
      }
      return Ui.length > 0 && ui.push(Ui), ui
    }
  },
  8095: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => si,
      g: () => zi
    });
    var ei = Ui(1737),
      Ri = Ui(31);
    var Wi = Ui(171);
    var mi = Ui(458);
    var li = Ui(4500),
      Gi = Ui(8104),
      Ii = Ui(8131),
      vi = Ui(7912);
    class Si {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        this.id = ii, this.type = ui, this.parameters = Ui, this.tearDownNotification = ei, this.onDonePromise = Ri, this.resolveRequest = Wi
      }
    }
    const Pi = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Di {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        this.id = ii, this.type = ui, this.parameters = Ui, this.resolveRequest = ei, this.onDonePromise = Ri, this.tearDownNotification = Wi, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const mi = zi[ui];
        if (!mi) throw console.error(`No QTE implementation registered for type: ${ui}`), new Error(`No QTE implementation registered for type: ${ui}`);
        this.implementation = new mi(Ui, (ii => {
          this.isCompleted = !0, this.resolveRequest(ii)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Ri.h.subscribe("QTEMouseState", (ii => {
          let {
            isDown: ui
          } = ii;
          this.isCompleted || this.implementation.handleMouseInput(ui)
        })), this.stopInputActions = (0, Ii.f)((ii => {
          this.isCompleted || !Pi.has(ii.action) && !(0, Ii.c)(ii) || this.implementation.handleMouseInput(ii.down)
        })), this.tickSub = Ri.h.subscribe("noaTick", (ii => {
          if (this.isCompleted) return;
          const ui = ii / 1e3;
          this.implementation.handleTick(ui)
        })), this.stopShellTicks = (0, Gi.A)((() => {
          this.isCompleted || this.implementation.handleTick(li.r / 1e3)
        }))
      }
      cleanup() {
        var ii, ui;
        this.mouseSub && (Ri.h.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ii = this.stopInputActions) || void 0 === ii || ii.call(this), this.stopInputActions = null, null === (ui = this.stopShellTicks) || void 0 === ui || ui.call(this), this.stopShellTicks = null, this.tickSub && (Ri.h.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Zi = new ei.b,
      Xi = new Map;
    let Qi = null;
    const zi = {
      progressBar: class {
        constructor(ii, ui, Ui) {
          var ei, Ri, Wi, mi;
          this.resolveRequest = ui, this.tearDownNotification = Ui, this.progress = 0, this.NW = void 0, this.yW = void 0, this.KW = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const li = ii;
          this.NW = null !== (ei = li.NW) && void 0 !== ei ? ei : .075, this.yW = null !== (Ri = li.yW) && void 0 !== Ri ? Ri : 1, this.progress = null !== (Wi = li.fW) && void 0 !== Wi ? Wi : 30, this.KW = null !== (mi = li.KW) && void 0 !== mi && mi, this.parameters = li
        }
        handleMouseInput(ii) {
          ii && !this.isCompleted && (this.clickCount++, this.progress += this.yW, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.NW, this.KW && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ii) {
          this.isCompleted = !0, this.resolveRequest(ii)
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
        constructor(ii, ui, Ui) {
          var ei;
          this.resolveRequest = ui, this.tearDownNotification = Ui, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ii, this.timeWindowMs = null !== (ei = this.parameters.FW) && void 0 !== ei ? ei : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ii) {
          if (!ii || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ii) {
          this.isCompleted = !0, this.resolveRequest(ii)
        }
        getState() {
          const ii = Date.now() - this.startTime,
            ui = Math.max(0, this.timeWindowMs - ii);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: ui,
              FW: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ii, ui, Ui) {
          var ei;
          this.resolveRequest = ui, this.tearDownNotification = Ui, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Ri = ii;
          this.parameters = {
            ...Ri,
            MW: Wi.c.clamp(Ri.MW, .05, 1)
          }, this.progress = null !== (ei = Ri.fW) && void 0 !== ei ? ei : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ii) {
          this.isMouseDown = ii
        }
        handleTick(ii) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ii))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ii = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ii * this.parameters.bW * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ii = Wi.c.clamp(1 - .7 * this.parameters.JW, 0, 1.4);
          return Math.floor(60 * ii + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.wW : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Wi.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ii = this.parameters.MW / 2,
            ui = ii,
            Ui = 1 - ii;
          this.catchZonePosition <= ui ? (this.catchZonePosition = ui, this.catchZoneVelocity = 0) : this.catchZonePosition >= Ui && (this.catchZonePosition = Ui, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ii = this.parameters.MW / 2;
          return this.moverPosition >= this.catchZonePosition - ii && this.moverPosition <= this.catchZonePosition + ii
        }
        updateProgress(ii) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.BW * ii : this.progress -= this.parameters.pW * ii, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.KW && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ii) {
          this.isCompleted = !0, this.resolveRequest(ii)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              MW: this.parameters.MW,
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
        constructor(ii, ui, Ui) {
          var ei, Ri, mi, li, Gi;
          this.resolveRequest = ui, this.tearDownNotification = Ui, this.startTime = void 0, this.speed = void 0, this.im = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Ii = ii;
          this.parameters = {
            ...Ii,
            speed: null !== (ei = Ii.speed) && void 0 !== ei ? ei : .5,
            im: Wi.c.clamp(Ii.im, .05, 1),
            label: null !== (Ri = Ii.label) && void 0 !== Ri ? Ri : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (mi = Ii.icon) && void 0 !== mi ? mi : null,
            scale: null !== (li = Ii.scale) && void 0 !== li ? li : 1,
            rotation: null !== (Gi = Ii.rotation) && void 0 !== Gi ? Gi : 0
          }, this.speed = this.parameters.speed, this.im = this.parameters.im, this.startTime = Date.now()
        }
        handleMouseInput(ii) {
          if (ii) {
            this.updateMarkerPosition();
            const ii = Math.abs(this.markerPosition - .5) <= this.im / 2;
            this.complete(ii)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ii = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ii <= .5 ? 2 * ii : 2 - 2 * ii
        }
        complete(ii) {
          this.isCompleted = !0, this.resolveRequest(ii)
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
        constructor(ii, ui, Ui) {
          this.resolveRequest = ui, this.tearDownNotification = Ui, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ii, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ii) {
          if (!ii || this.isCompleted) return;
          const ui = this.getOuterCircleProgress();
          if (ui <= this.parameters.Wm && ui >= -this.parameters.Wm) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Um) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, mi.C)(this.parameters.lm) && this.misses > this.parameters.lm ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Wm && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Rm
        }
        complete(ii) {
          this.isCompleted = !0, this.resolveRequest(ii)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Um: this.parameters.Um,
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

    function Yi() {
      (0, vi.g)(li.x.Qte, Qi ? li.x.Qte : 0), Qi ? Ri.h.dS("qteStateUpdated", Qi.getState()) : Ri.h.dS("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class di {
      constructor(ii, ui) {
        this.resultPromise = ii, this.tearDownQTE = ui
      }
      static create(ii, ui, Ui) {
        const ei = Promise.race([ii, ui]);
        return new di(ei, Ui)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class si {
      static queueQTE(ii, ui, Ui) {
        let ei, Ri;
        const Wi = new Promise((ii => {
            ei = ii
          })),
          mi = new Promise((ii => {
            Ri = () => {
              ii("qteTornDown")
            }
          })),
          li = Promise.race([Wi, mi]).then((() => {})),
          Gi = new Si(ii, ui, Ui, Ri, li, ei);
        return Xi.set(ii, Gi), Zi.enqueue(Gi), Qi || this.processNextQTE(), di.create(Wi, mi, Ri)
      }
      static async processNextQTE() {
        if (Qi || Zi.isEmpty()) return void(Zi.isEmpty() && Qi && (Qi = null, Yi()));
        const ii = await Zi.dequeue();
        if (!Xi.has(ii.id)) return void await this.processNextQTE();
        Xi.delete(ii.id);
        const ui = new Di(ii.id, ii.type, ii.parameters, ii.resolveRequest, ii.onDonePromise, ii.tearDownNotification);
        Qi = ui, Yi();
        try {
          await ui.waitUntilDone()
        } catch (Ui) {
          console.error("Error while waiting for QTE to resolve:", Ui.stack)
        }
        Qi === ui && (Qi.cleanup(), Qi = null, Yi()), await this.processNextQTE()
      }
      static cancelQTE(ii) {
        if (Qi && Qi.id === ii) return Qi.tearDown(), Qi = null, Yi(), void this.processNextQTE();
        const ui = Xi.get(ii);
        ui && (Xi.delete(ii), ui.tearDownNotification())
      }
      static getCurrentState() {
        return Qi ? Qi.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Qi && (Qi.tearDown(), Qi = null), Xi.forEach(((ii, ui) => {
          this.cancelQTE(ui)
        })), Zi.emptyQueue(), Xi.clear(), Yi()
      }
    }
  },
  8182: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      h: () => ei,
      l: () => Wi,
      m: () => Gi,
      n: () => mi
    });
    const ei = ["sine", "triangle", "square", "sawtooth"],
      Ri = 55,
      Wi = {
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

    function mi(ii) {
      return "string" !== typeof ii ? ii : Object.hasOwn(Wi, ii) ? Wi[ii] : null
    }

    function li(ii, ui, Ui) {
      return Math.min(Ui, Math.max(ui, ii))
    }

    function Gi(ii) {
      const ui = li(ii.durationMs, 10, 500),
        Ui = li(ii.attackMs, 0, ui),
        {
          intonation: Ri
        } = ii;
      return {
        waveform: ei.includes(ii.waveform) ? ii.waveform : "sine",
        pitchHz: li(ii.pitchHz, 20, 4e3),
        glideSemitones: li(ii.glideSemitones, -24, 24),
        durationMs: ui,
        attackMs: Ui,
        releaseMs: li(ii.releaseMs, 0, ui - Ui),
        lowpassHz: null === ii.lowpassHz ? null : li(ii.lowpassHz, 20, 2e4),
        volume: li(ii.volume, 0, 2),
        intonation: {
          variationSemitones: li(Ri.variationSemitones, 0, 6),
          declineSemitones: li(Ri.declineSemitones, 0, 12),
          questionRiseSemitones: li(Ri.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: li(Ri.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: li(ii.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
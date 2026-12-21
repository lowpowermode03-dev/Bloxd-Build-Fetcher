export const id = 118;
export const ids = [118];
export const modules = {
  7895: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => AE,
      g: () => PE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(1530),
      UE = XE(7900),
      DE = XE(2599),
      qE = XE(4247),
      CE = XE(7904),
      IE = XE(1412);
    const cE = new WeakMap;
    let LE = 0;

    function ME(EE) {
      let mE = cE.get(EE);
      return void 0 === mE && (mE = LE++, cE.set(EE, mE)), mE
    }

    function eE(EE) {
      let {
        piece: mE
      } = EE;
      return "space" === mE.kind ? (0, IE.jsx)(IE.Fragment, {
        children: mE.text
      }) : (0, IE.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${mE.delayMs}ms`
        },
        children: (0, IE.jsx)(UE.c, {
          text: "icon" === mE.kind ? `[[${mE.icon}]]` : mE.text
        })
      })
    }

    function AE(EE) {
      let {
        display: mE
      } = EE;
      const {
        selectedLanguage: XE
      } = (0, lE.F)(), uE = (0, pE.useMemo)((() => (0, CE.d)((0, CE.f)(mE).plan.pieces)), [mE, XE.code]);
      return (0, IE.jsxs)("div", {
        className: OE()("Dialogue", {
          DialogueAnimateIn: !1 !== mE.animateIn
        }),
        children: [mE.speakerName && (0, IE.jsx)(DE.c, {
          text: mE.speakerName,
          className: "DialogueSpeaker"
        }), (0, IE.jsx)("p", {
          className: "DialogueLine",
          children: uE.map(((EE, mE) => 1 === EE.length && "space" === EE[0].kind ? EE[0].text : (0, IE.jsx)("span", {
            className: "DialogueGlue",
            children: EE.map(((EE, mE) => (0, IE.jsx)(eE, {
              piece: EE
            }, mE)))
          }, mE)))
        })]
      })
    }
    const PE = (0, pE.memo)((function() {
      const EE = (0, qE.l)("dialogue");
      return (0, IE.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: EE && (0, IE.jsx)(AE, {
          display: EE
        }, ME(EE))
      })
    }))
  },
  7900: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE
    });
    var uE = XE(86),
      OE = XE(452),
      pE = XE(2778),
      lE = XE(1412);

    function UE(EE) {
      let {
        text: mE
      } = EE;
      const XE = [];
      let UE = "";
      return (0, OE.Jc)(mE).forEach(((EE, mE) => {
        if ("string" === typeof EE || !(0, pE.f)(EE.icon)) return void(UE += "string" === typeof EE ? EE : EE.icon);
        const OE = Math.max(0, UE.trimEnd().search(/\S{1,12}$/));
        XE.push((0, lE.jsxs)(uE.Fragment, {
          children: [UE.slice(0, OE), (0, lE.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [UE.slice(OE), (0, lE.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": EE.icon,
              children: (0, lE.jsx)(pE.e, {
                itemName: EE.icon,
                amount: 0
              })
            })]
          })]
        }, mE)), UE = ""
      })), XE.push(UE), (0, lE.jsx)(lE.Fragment, {
        children: XE
      })
    }
  },
  7816: (EE, mE, XE) => {
    XE.d(mE, {
      h: () => oE,
      e: () => PE
    });
    var uE = XE(86),
      OE = XE(1979),
      pE = XE(2599),
      lE = XE(7819),
      UE = XE(1412);
    const DE = (0, uE.memo)((function(EE) {
      let {
        initialParameters: mE
      } = EE;
      const XE = (0, uE.useRef)(null),
        OE = (0, uE.useRef)(null),
        DE = (0, uE.useRef)(0),
        qE = (0, uE.useRef)(null),
        CE = mE.description,
        IE = mE.ku,
        {
          scale: cE,
          rotation: LE
        } = null !== mE && void 0 !== mE ? mE : {},
        ME = (0, lE.h)();
      return (0, uE.useEffect)((() => {
        const EE = ME.onFrame((() => {
          const EE = ME.getState();
          if (!EE.isActive || !XE.current || !OE.current) return;
          const mE = EE.state;
          if (XE.current.value = mE.progress, mE.clickCount > DE.current) {
            DE.current = mE.clickCount;
            const EE = OE.current;
            EE.classList.add("pulse"), qE.current = setTimeout((() => {
              EE.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(qE.current), EE()
        }
      }), [ME]), (0, UE.jsx)(UE.Fragment, {
        children: (0, UE.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== cE && {
              "--scale": cE
            },
            ...null !== LE && {
              "--rotation": `${LE}deg`
            }
          },
          children: [(0, UE.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: XE
          }), (0, UE.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: OE,
            children: (0, UE.jsx)(pE.c, {
              text: [{
                icon: IE
              }]
            })
          }), (0, UE.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, UE.jsx)(pE.c, {
              text: CE
            })
          })]
        })
      })
    }));
    var qE = XE(1392),
      CE = XE.n(qE);
    const IE = 2 * Math.PI * 90,
      cE = (0, uE.memo)((function(EE) {
        let {
          initialParameters: mE
        } = EE;
        const XE = (0, uE.useRef)(null),
          OE = (0, uE.useRef)(null),
          DE = (0, uE.useRef)(null),
          qE = mE.label,
          cE = mE.icon,
          LE = mE.du,
          {
            scale: ME,
            rotation: eE,
            au: AE
          } = null !== mE && void 0 !== mE ? mE : {},
          PE = (0, lE.h)();
        return (0, uE.useEffect)((() => {
          const EE = PE.onFrame((() => {
            var EE, mE;
            const uE = PE.getState();
            if (!uE.isActive || !OE.current) return;
            const pE = uE.state,
              lE = null !== (EE = pE.timeRemaining) && void 0 !== EE ? EE : 0,
              UE = null !== (mE = pE.Zu) && void 0 !== mE ? mE : 1,
              qE = IE * (1 - lE / UE);
            OE.current.style.strokeDashoffset = `${qE}`, XE.current && (XE.current.style.opacity = lE > 0 ? "1" : "0"), DE.current && LE && (DE.current.textContent = `${(lE/1e3).toFixed(1)}s`)
          }));
          return () => {
            EE()
          }
        }), [PE, LE]), (0, UE.jsxs)("div", {
          className: "QTETimedClick",
          ref: XE,
          style: {
            ...null !== ME && {
              "--scale": ME
            },
            ...null !== eE && {
              "--rotation": `${eE}deg`
            }
          },
          children: [(0, UE.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, UE.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, UE.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, UE.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: IE,
                ref: OE
              })]
            }), (0, UE.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, UE.jsx)(pE.c, {
                text: [{
                  icon: cE
                }],
                className: CE()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: AE
                })
              })
            })]
          }), (0, UE.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, UE.jsx)(pE.c, {
              text: qE,
              className: "QTETimedClickLabelText"
            }), LE && (0, UE.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: DE
            })]
          })]
        })
      })),
      LE = (0, uE.memo)((function(EE) {
        let {
          initialParameters: mE
        } = EE;
        const XE = (0, uE.useRef)(null),
          OE = (0, uE.useRef)(null),
          DE = (0, uE.useRef)(null),
          qE = (0, uE.useRef)(!1),
          CE = mE.description,
          IE = null === mE || void 0 === mE ? void 0 : mE.icon,
          cE = (0, lE.h)();
        return (0, uE.useEffect)((() => {
          const EE = cE.onFrame((() => {
            const EE = cE.getState();
            if (!EE.isActive) return;
            const mE = EE.state;
            if (XE.current) {
              const EE = 100 * (mE.catchZonePosition - mE.EO / 2);
              XE.current.style.left = `${EE}%`, XE.current.style.width = 100 * mE.EO + "%", mE.isCatching !== qE.current && (qE.current = mE.isCatching, mE.isCatching ? XE.current.classList.add("catching") : XE.current.classList.remove("catching"))
            }
            OE.current && (OE.current.style.left = 100 * mE.moverPosition + "%"), DE.current && (DE.current.value = mE.progress)
          }));
          return () => {
            EE()
          }
        }), [cE]), (0, UE.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, UE.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, UE.jsx)(pE.c, {
              text: CE
            })
          }), (0, UE.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: DE
          }), (0, UE.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, UE.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: XE
            }), (0, UE.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: OE,
              children: (0, UE.jsx)("span", {
                children: IE && (0, UE.jsx)(pE.c, {
                  text: [{
                    icon: IE,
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
    var ME = XE(756);
    const eE = (0, uE.memo)((function(EE) {
        let {
          initialParameters: mE
        } = EE;
        const XE = (0, uE.useRef)(null),
          OE = mE.label,
          DE = mE.UO,
          {
            icon: qE,
            scale: CE,
            rotation: IE
          } = null !== mE && void 0 !== mE ? mE : {},
          cE = 100 * (.5 - DE / 2),
          LE = 100 * DE,
          eE = (0, lE.h)();
        return (0, uE.useEffect)((() => {
          const EE = eE.onFrame((() => {
            const EE = eE.getState();
            if (!EE.isActive || !XE.current) return;
            const mE = EE.state;
            XE.current.style.left = 100 * mE.markerPosition + "%"
          }));
          return () => {
            EE()
          }
        }), [eE]), (0, UE.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, ME.H)(CE) && {
              "--scale": CE
            },
            ...!(0, ME.H)(IE) && {
              "--rotation": `${IE}deg`
            }
          },
          children: [qE && (0, UE.jsx)(pE.c, {
            text: [{
              icon: qE
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, UE.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, UE.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${cE}%`,
                width: `${LE}%`
              }
            }), (0, UE.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: XE
            })]
          }), (0, UE.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, UE.jsx)(pE.c, {
              text: OE
            })
          })]
        })
      })),
      AE = (0, uE.memo)((function(EE) {
        let {
          initialParameters: mE
        } = EE;
        const XE = (0, uE.useRef)(null),
          [OE, DE] = (0, uE.useState)((() => new Array(mE.qO).fill("pending"))),
          [qE, CE] = (0, uE.useState)((() => {
            const EE = mE.cO;
            return (0, ME.H)(EE) || EE <= 0 ? [] : new Array(EE).fill("pending")
          })),
          IE = mE.label,
          {
            icon: cE
          } = mE,
          LE = (0, uE.useRef)(0),
          eE = (0, uE.useRef)(0),
          AE = (0, uE.useRef)([]),
          PE = (0, lE.h)();
        return (0, uE.useEffect)((() => {
          const EE = PE.onFrame((() => {
            const EE = PE.getState();
            if (!EE.isActive || !XE.current) return;
            const mE = EE.state,
              uE = 30 + 60 * mE.outerCircleProgress;
            if (XE.current.setAttribute("r", String(uE)), !0 === mE.lastClickResult && mE.successes > LE.current) {
              XE.current.classList.remove("QTERhythmClickOuterCircle--miss"), XE.current.classList.add("QTERhythmClickOuterCircle--hit");
              const EE = setTimeout((() => {
                var EE;
                null === (EE = XE.current) || void 0 === EE || EE.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              AE.current.push(EE)
            } else if (!1 === mE.lastClickResult && mE.misses > eE.current) {
              XE.current.classList.remove("QTERhythmClickOuterCircle--hit"), XE.current.classList.add("QTERhythmClickOuterCircle--miss");
              const EE = setTimeout((() => {
                var EE;
                null === (EE = XE.current) || void 0 === EE || EE.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              AE.current.push(EE)
            }
            mE.successes === LE.current && mE.misses === eE.current || (LE.current = mE.successes, eE.current = mE.misses, DE((EE => {
              const XE = [...EE];
              for (let uE = 0; uE < mE.qO; uE++) XE[uE] = uE < mE.successes ? "success" : "pending";
              return XE
            })), CE((EE => {
              if (0 === EE.length) return EE;
              const XE = [...EE];
              for (let uE = 0; uE < XE.length; uE++) XE[uE] = uE < mE.misses ? "miss" : "pending";
              return XE
            })))
          }));
          return () => {
            EE();
            for (const EE of AE.current) clearTimeout(EE);
            AE.current = []
          }
        }), [PE]), (0, UE.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, UE.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: OE.map(((EE, mE) => (0, UE.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === EE ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, mE)))
          }), (0, UE.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, UE.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, UE.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, UE.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: XE
              })]
            }), cE && (0, UE.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, UE.jsx)(pE.c, {
                text: [{
                  icon: cE
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), qE.length > 0 && (0, UE.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: qE.map(((EE, mE) => (0, UE.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === EE ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, mE)))
          }), (0, UE.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, UE.jsx)(pE.c, {
              text: IE
            })
          })]
        })
      }));

    function PE(EE) {
      let {
        qte: mE
      } = EE;
      switch (mE.type) {
        case "progressBar":
          return (0, UE.jsx)(DE, {
            initialParameters: mE.parameters
          });
        case "timedClick":
          return (0, UE.jsx)(cE, {
            initialParameters: mE.parameters
          });
        case "gravityBar":
          return (0, UE.jsx)(LE, {
            initialParameters: mE.parameters
          });
        case "precisionBar":
          return (0, UE.jsx)(eE, {
            initialParameters: mE.parameters
          });
        case "rhythmClick":
          return (0, UE.jsx)(AE, {
            initialParameters: mE.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const oE = (0, uE.memo)((function() {
      const [EE, mE] = (0, uE.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, OE.c)("qteStateUpdated", (EE => {
        mE(EE)
      })), EE.isActive && EE.type ? (0, UE.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, UE.jsx)(PE, {
          qte: EE
        })
      }) : null
    }))
  },
  7819: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      h: () => DE
    });
    var uE = XE(86),
      OE = XE(1661),
      pE = XE(7828);
    const lE = {
        getState: () => pE.b.getCurrentState(),
        onFrame: OE.V
      },
      UE = (0, uE.createContext)(lE);

    function DE() {
      return (0, uE.useContext)(UE)
    }
  },
  7904: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => fE,
      f: () => BE
    });
    var uE = XE(7912),
      OE = XE(452);
    const pE = 120,
      lE = 260,
      UE = 1.15,
      DE = 1.2,
      qE = 2,
      CE = 1.08,
      IE = .8,
      cE = .95,
      LE = 8,
      ME = "[\"')\\]\u300d\u300f\uff09]*",
      eE = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${ME}$`),
      AE = new RegExp(`[?\uff1f]${ME}$`),
      PE = new RegExp(`[!\uff01]${ME}$`),
      oE = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      JE = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      TE = new RegExp(`[${JE}]`),
      yE = new RegExp(`[${JE}]|[^${JE}]+`, "g"),
      bE = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function HE(EE) {
      let mE = 2166136261;
      for (let XE = 0; XE < EE.length; XE++) mE ^= EE.charCodeAt(XE), mE = Math.imul(mE, 16777619);
      return (mE >>> 0) / 4294967295 * 2 - 1
    }

    function hE(EE) {
      var mE;
      if (TE.test(EE)) return 1;
      const XE = EE.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        uE = XE.replace(/[^0-9]/g, "");
      if (uE.length > 0 && !/\p{L}/u.test(XE)) return Math.min(uE.length, 4);
      const OE = null !== (mE = XE.match(bE)) && void 0 !== mE ? mE : [];
      if (0 === OE.length) {
        var pE, lE;
        const EE = null !== (pE = null === (lE = XE.match(/\p{L}/gu)) || void 0 === lE ? void 0 : lE.length) && void 0 !== pE ? pE : 0;
        return 0 === EE ? 0 : Math.min(Math.max(1, Math.round(EE / 2.5)), LE)
      }
      const UE = XE.replace(/[^\p{L}]/gu, ""),
        DE = OE.length > 1 && "e" === OE.at(-1) && UE.endsWith("e") && !UE.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(EE.replace(/[^\p{L}]/gu, ""));
      return Math.min(OE.length - (DE ? 1 : 0), LE)
    }

    function jE(EE) {
      return EE.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function zE(EE) {
      const mE = EE.replace(/[^\p{L}]/gu, "");
      return mE.length >= 2 && mE === mE.toUpperCase() && mE !== mE.toLowerCase()
    }

    function QE(EE, mE) {
      var XE;
      const LE = mE && (0, uE.k)(mE),
        ME = null !== (XE = null === LE || void 0 === LE ? void 0 : LE.syllableMs) && void 0 !== XE ? XE : uE.c,
        JE = function(EE) {
          const mE = [];
          for (const uE of (0, OE.Jc)(EE))
            if ("string" === typeof uE)
              for (const EE of uE.split(/(\s+)/)) {
                if ("" === EE) continue;
                if (/^\s+$/.test(EE)) {
                  mE.push({
                    kind: "space",
                    text: EE
                  });
                  continue
                }
                if (!TE.test(EE)) {
                  mE.push({
                    kind: "word",
                    text: EE,
                    delayMs: 0
                  });
                  continue
                }
                let uE = !0;
                for (const OE of null !== (XE = EE.match(yE)) && void 0 !== XE ? XE : []) {
                  var XE;
                  const EE = mE.at(-1);
                  uE || "word" !== (null === EE || void 0 === EE ? void 0 : EE.kind) || TE.test(OE) || /[\p{L}\p{N}]/u.test(OE) ? (uE || mE.push({
                    kind: "space",
                    text: "\u200b"
                  }), mE.push({
                    kind: "word",
                    text: OE,
                    delayMs: 0
                  }), uE = !1) : EE.text += OE
                }
              } else mE.push({
                kind: "icon",
                text: uE.icon,
                delayMs: 0
              });
          return mE
        }(EE),
        bE = [];
      let QE = [];
      for (const uE of JE) "space" !== uE.kind && (QE.push(uE), eE.test(uE.text) && (bE.push(QE), QE = []));
      bE.push(QE);
      const SE = [];
      let iE = 0;
      for (const uE of bE) {
        var sE, RE;
        const EE = null !== (sE = null === (RE = uE.at(-1)) || void 0 === RE ? void 0 : RE.text) && void 0 !== sE ? sE : "",
          mE = AE.test(EE),
          XE = PE.test(EE),
          OE = uE.map((EE => "word" === EE.kind ? hE(EE.text) : 1)),
          JE = OE.findLastIndex((EE => EE > 0));
        for (const [AE, PE] of uE.entries()) {
          const EE = "word" === PE.kind,
            uE = OE[AE];
          PE.delayMs = iE;
          for (let OE = 0; LE && OE < uE; OE++) {
            const {
              intonation: pE
            } = LE;
            let lE = JE > 0 ? -pE.declineSemitones * (AE / JE) : 0;
            lE += HE(`${jE(PE.text)}|${OE}`) * pE.variationSemitones;
            const eE = Math.min(1, pE.variationSemitones);
            let oE = LE.glideSemitones,
              TE = 1;
            XE && (lE += pE.exclaimLiftSemitones, TE *= UE), mE && AE === JE && (lE += pE.questionRiseSemitones * (uE > 1 ? .5 + .5 * OE / (uE - 1) : 1), OE === uE - 1 && (oE = Math.abs(oE) + pE.questionRiseSemitones / 2)), EE && zE(PE.text) && (lE += qE * eE, TE *= DE), uE > 1 && 0 === OE && (lE += IE * eE, TE *= CE), SE.push({
              atMs: iE + OE * ME,
              semitones: lE,
              glideSemitones: oE,
              durationMs: OE < uE - 1 ? Math.min(LE.durationMs, ME * cE) : LE.durationMs,
              level: TE
            })
          }
          iE += uE * ME + (eE.test(PE.text) ? lE : oE.test(PE.text) ? pE : 0)
        }
      }
      return {
        pieces: JE.map((EE => "space" === EE.kind ? EE : "icon" === EE.kind ? {
          kind: "icon",
          icon: EE.text,
          delayMs: EE.delayMs
        } : {
          kind: "word",
          text: EE.text,
          delayMs: EE.delayMs
        })),
        blips: SE
      }
    }
    var SE = XE(1530),
      iE = XE(1580),
      sE = XE(2633);

    function RE(EE) {
      if ("string" === typeof EE) return EE;
      const mE = iE.c.get().getCurrentLanguageCode();
      return (0, SE.s)(mE, EE.translationKey, (0, SE.r)(EE.params, sE.b.shown))
    }

    function BE(EE) {
      const mE = void 0 === EE.voice ? null : (0, uE.o)(EE.voice),
        XE = mE && (0, uE.k)(mE);
      return {
        plan: QE(RE(EE.line), XE),
        synth: XE
      }
    }

    function fE(EE) {
      const mE = [];
      let XE = [];
      for (const [OE, pE] of EE.entries()) {
        var uE;
        "space" === pE.kind && (" " !== pE.text || "icon" !== (null === (uE = EE[OE + 1]) || void 0 === uE ? void 0 : uE.kind)) ? (XE.length > 0 && mE.push(XE), mE.push([pE]), XE = []) : XE.push(pE)
      }
      return XE.length > 0 && mE.push(XE), mE
    }
  },
  7828: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => TE,
      f: () => PE
    });
    var uE = XE(1801),
      OE = XE(33);
    var pE = XE(460);
    var lE = XE(756);
    var UE = XE(4218),
      DE = XE(7832),
      qE = XE(7858),
      CE = XE(7710);
    class IE {
      constructor(EE, mE, XE, uE, OE, pE) {
        this.id = EE, this.type = mE, this.parameters = XE, this.tearDownNotification = uE, this.onDonePromise = OE, this.resolveRequest = pE
      }
    }
    const cE = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class LE {
      constructor(EE, mE, XE, uE, OE, pE) {
        this.id = EE, this.type = mE, this.parameters = XE, this.resolveRequest = uE, this.onDonePromise = OE, this.tearDownNotification = pE, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const lE = PE[mE];
        if (!lE) throw console.error(`No QTE implementation registered for type: ${mE}`), new Error(`No QTE implementation registered for type: ${mE}`);
        this.implementation = new lE(XE, (EE => {
          this.isCompleted = !0, this.resolveRequest(EE)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = OE.n.subscribe("QTEMouseState", (EE => {
          let {
            isDown: mE
          } = EE;
          this.isCompleted || this.implementation.handleMouseInput(mE)
        })), this.stopInputActions = (0, qE.i)((EE => {
          this.isCompleted || !cE.has(EE.action) && !(0, qE.f)(EE) || this.implementation.handleMouseInput(EE.down)
        })), this.tickSub = OE.n.subscribe("noaTick", (EE => {
          if (this.isCompleted) return;
          const mE = EE / 1e3;
          this.implementation.handleTick(mE)
        })), this.stopShellTicks = (0, DE.x)((() => {
          this.isCompleted || this.implementation.handleTick(UE.u / 1e3)
        }))
      }
      cleanup() {
        var EE, mE;
        this.mouseSub && (OE.n.unsubscribe(this.mouseSub), this.mouseSub = null), null === (EE = this.stopInputActions) || void 0 === EE || EE.call(this), this.stopInputActions = null, null === (mE = this.stopShellTicks) || void 0 === mE || mE.call(this), this.stopShellTicks = null, this.tickSub && (OE.n.unsubscribe(this.tickSub), this.tickSub = null)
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
    const ME = new uE.c,
      eE = new Map;
    let AE = null;
    const PE = {
      progressBar: class {
        constructor(EE, mE, XE) {
          var uE, OE, pE, lE;
          this.resolveRequest = mE, this.tearDownNotification = XE, this.progress = 0, this.nu = void 0, this.Vu = void 0, this.Yu = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const UE = EE;
          this.nu = null !== (uE = UE.nu) && void 0 !== uE ? uE : .075, this.Vu = null !== (OE = UE.Vu) && void 0 !== OE ? OE : 1, this.progress = null !== (pE = UE.vu) && void 0 !== pE ? pE : 30, this.Yu = null !== (lE = UE.Yu) && void 0 !== lE && lE, this.parameters = UE
        }
        handleMouseInput(EE) {
          EE && !this.isCompleted && (this.clickCount++, this.progress += this.Vu, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.nu, this.Yu && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(EE) {
          this.isCompleted = !0, this.resolveRequest(EE)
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
        constructor(EE, mE, XE) {
          var uE;
          this.resolveRequest = mE, this.tearDownNotification = XE, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = EE, this.timeWindowMs = null !== (uE = this.parameters.Zu) && void 0 !== uE ? uE : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(EE) {
          if (!EE || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(EE) {
          this.isCompleted = !0, this.resolveRequest(EE)
        }
        getState() {
          const EE = Date.now() - this.startTime,
            mE = Math.max(0, this.timeWindowMs - EE);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: mE,
              Zu: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(EE, mE, XE) {
          var uE;
          this.resolveRequest = mE, this.tearDownNotification = XE, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const OE = EE;
          this.parameters = {
            ...OE,
            EO: pE.c.clamp(OE.EO, .05, 1)
          }, this.progress = null !== (uE = OE.vu) && void 0 !== uE ? uE : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(EE) {
          this.isMouseDown = EE
        }
        handleTick(EE) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(EE))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const EE = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += EE * this.parameters.mO * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const EE = pE.c.clamp(1 - .7 * this.parameters.XO, 0, 1.4);
          return Math.floor(60 * EE + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.uO : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = pE.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const EE = this.parameters.EO / 2,
            mE = EE,
            XE = 1 - EE;
          this.catchZonePosition <= mE ? (this.catchZonePosition = mE, this.catchZoneVelocity = 0) : this.catchZonePosition >= XE && (this.catchZonePosition = XE, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const EE = this.parameters.EO / 2;
          return this.moverPosition >= this.catchZonePosition - EE && this.moverPosition <= this.catchZonePosition + EE
        }
        updateProgress(EE) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.OO * EE : this.progress -= this.parameters.pO * EE, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Yu && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(EE) {
          this.isCompleted = !0, this.resolveRequest(EE)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              EO: this.parameters.EO,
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
        constructor(EE, mE, XE) {
          var uE, OE, lE, UE, DE;
          this.resolveRequest = mE, this.tearDownNotification = XE, this.startTime = void 0, this.speed = void 0, this.UO = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const qE = EE;
          this.parameters = {
            ...qE,
            speed: null !== (uE = qE.speed) && void 0 !== uE ? uE : .5,
            UO: pE.c.clamp(qE.UO, .05, 1),
            label: null !== (OE = qE.label) && void 0 !== OE ? OE : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (lE = qE.icon) && void 0 !== lE ? lE : null,
            scale: null !== (UE = qE.scale) && void 0 !== UE ? UE : 1,
            rotation: null !== (DE = qE.rotation) && void 0 !== DE ? DE : 0
          }, this.speed = this.parameters.speed, this.UO = this.parameters.UO, this.startTime = Date.now()
        }
        handleMouseInput(EE) {
          if (EE) {
            this.updateMarkerPosition();
            const EE = Math.abs(this.markerPosition - .5) <= this.UO / 2;
            this.complete(EE)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const EE = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = EE <= .5 ? 2 * EE : 2 - 2 * EE
        }
        complete(EE) {
          this.isCompleted = !0, this.resolveRequest(EE)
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
        constructor(EE, mE, XE) {
          this.resolveRequest = mE, this.tearDownNotification = XE, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = EE, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(EE) {
          if (!EE || this.isCompleted) return;
          const mE = this.getOuterCircleProgress();
          if (mE <= this.parameters.IO && mE >= -this.parameters.IO) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.qO) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, lE.H)(this.parameters.cO) && this.misses > this.parameters.cO ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.IO && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.CO
        }
        complete(EE) {
          this.isCompleted = !0, this.resolveRequest(EE)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              qO: this.parameters.qO,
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

    function oE() {
      (0, CE.j)(UE.A.Qte, AE ? UE.A.Qte : 0), AE ? OE.n.DI("qteStateUpdated", AE.getState()) : OE.n.DI("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class JE {
      constructor(EE, mE) {
        this.resultPromise = EE, this.tearDownQTE = mE
      }
      static create(EE, mE, XE) {
        const uE = Promise.race([EE, mE]);
        return new JE(uE, XE)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class TE {
      static queueQTE(EE, mE, XE) {
        let uE, OE;
        const pE = new Promise((EE => {
            uE = EE
          })),
          lE = new Promise((EE => {
            OE = () => {
              EE("qteTornDown")
            }
          })),
          UE = Promise.race([pE, lE]).then((() => {})),
          DE = new IE(EE, mE, XE, OE, UE, uE);
        return eE.set(EE, DE), ME.enqueue(DE), AE || this.processNextQTE(), JE.create(pE, lE, OE)
      }
      static async processNextQTE() {
        if (AE || ME.isEmpty()) return void(ME.isEmpty() && AE && (AE = null, oE()));
        const EE = await ME.dequeue();
        if (!eE.has(EE.id)) return void await this.processNextQTE();
        eE.delete(EE.id);
        const mE = new LE(EE.id, EE.type, EE.parameters, EE.resolveRequest, EE.onDonePromise, EE.tearDownNotification);
        AE = mE, oE();
        try {
          await mE.waitUntilDone()
        } catch (XE) {
          console.error("Error while waiting for QTE to resolve:", XE.stack)
        }
        AE === mE && (AE.cleanup(), AE = null, oE()), await this.processNextQTE()
      }
      static cancelQTE(EE) {
        if (AE && AE.id === EE) return AE.tearDown(), AE = null, oE(), void this.processNextQTE();
        const mE = eE.get(EE);
        mE && (eE.delete(EE), mE.tearDownNotification())
      }
      static getCurrentState() {
        return AE ? AE.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        AE && (AE.tearDown(), AE = null), eE.forEach(((EE, mE) => {
          this.cancelQTE(mE)
        })), ME.emptyQueue(), eE.clear(), oE()
      }
    }
  },
  7880: (EE, mE, XE) => {
    function uE(EE) {
      return `#${[0,1,2].map((mE=>Math.round(Math.min(255,Math.max(0,EE[mE]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function OE(EE) {
      return [parseInt(EE.slice(1, 3), 16), parseInt(EE.slice(3, 5), 16), parseInt(EE.slice(5, 7), 16)]
    }
    XE.d(mE, {
      d: () => OE,
      g: () => uE
    })
  },
  7912: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      d: () => uE,
      g: () => pE,
      k: () => DE,
      o: () => lE
    });
    const uE = ["sine", "triangle", "square", "sawtooth"],
      OE = 55,
      pE = {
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

    function lE(EE) {
      return "string" !== typeof EE ? EE : Object.hasOwn(pE, EE) ? pE[EE] : null
    }

    function UE(EE, mE, XE) {
      return Math.min(XE, Math.max(mE, EE))
    }

    function DE(EE) {
      const mE = UE(EE.durationMs, 10, 500),
        XE = UE(EE.attackMs, 0, mE),
        {
          intonation: OE
        } = EE;
      return {
        waveform: uE.includes(EE.waveform) ? EE.waveform : "sine",
        pitchHz: UE(EE.pitchHz, 20, 4e3),
        glideSemitones: UE(EE.glideSemitones, -24, 24),
        durationMs: mE,
        attackMs: XE,
        releaseMs: UE(EE.releaseMs, 0, mE - XE),
        lowpassHz: null === EE.lowpassHz ? null : UE(EE.lowpassHz, 20, 2e4),
        volume: UE(EE.volume, 0, 2),
        intonation: {
          variationSemitones: UE(OE.variationSemitones, 0, 6),
          declineSemitones: UE(OE.declineSemitones, 0, 12),
          questionRiseSemitones: UE(OE.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: UE(OE.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: UE(EE.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
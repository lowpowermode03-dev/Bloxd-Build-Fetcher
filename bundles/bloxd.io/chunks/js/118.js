export const id = 118;
export const ids = [118];
export const modules = {
  7719: (II, LI, eI) => {
    eI.d(LI, {
      b: () => JI,
      d: () => BI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(1438),
      SI = eI(7723),
      fI = eI(2492),
      GI = eI(4126),
      uI = eI(7726),
      yI = eI(1336);
    const TI = new WeakMap;
    let HI = 0;

    function vI(II) {
      let LI = TI.get(II);
      return void 0 === LI && (LI = HI++, TI.set(II, LI)), LI
    }

    function cI(II) {
      let {
        piece: LI
      } = II;
      return "space" === LI.kind ? (0, yI.jsx)(yI.Fragment, {
        children: LI.text
      }) : (0, yI.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${LI.delayMs}ms`
        },
        children: (0, yI.jsx)(SI.d, {
          text: "icon" === LI.kind ? `[[${LI.icon}]]` : LI.text
        })
      })
    }

    function JI(II) {
      let {
        display: LI
      } = II;
      const {
        selectedLanguage: eI
      } = (0, KI.C)(), AI = (0, aI.useMemo)((() => (0, uI.b)((0, uI.e)(LI).plan.pieces)), [LI, eI.code]);
      return (0, yI.jsxs)("div", {
        className: XI()("Dialogue", {
          DialogueAnimateIn: !1 !== LI.animateIn
        }),
        children: [LI.speakerName && (0, yI.jsx)(fI.b, {
          text: LI.speakerName,
          className: "DialogueSpeaker"
        }), (0, yI.jsx)("p", {
          className: "DialogueLine",
          children: AI.map(((II, LI) => 1 === II.length && "space" === II[0].kind ? II[0].text : (0, yI.jsx)("span", {
            className: "DialogueGlue",
            children: II.map(((II, LI) => (0, yI.jsx)(cI, {
              piece: II
            }, LI)))
          }, LI)))
        })]
      })
    }
    const BI = (0, aI.memo)((function() {
      const II = (0, GI.j)("dialogue");
      return (0, yI.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: II && (0, yI.jsx)(JI, {
          display: II
        }, vI(II))
      })
    }))
  },
  7723: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI
    });
    var AI = eI(73),
      XI = eI(435),
      aI = eI(2706),
      KI = eI(1336);

    function SI(II) {
      let {
        text: LI
      } = II;
      const eI = [];
      let SI = "";
      return (0, XI.Oc)(LI).forEach(((II, LI) => {
        if ("string" === typeof II || !(0, aI.e)(II.icon)) return void(SI += "string" === typeof II ? II : II.icon);
        const XI = Math.max(0, SI.trimEnd().search(/\S{1,12}$/));
        eI.push((0, KI.jsxs)(AI.Fragment, {
          children: [SI.slice(0, XI), (0, KI.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [SI.slice(XI), (0, KI.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": II.icon,
              children: (0, KI.jsx)(aI.b, {
                itemName: II.icon,
                amount: 0
              })
            })]
          })]
        }, LI)), SI = ""
      })), eI.push(SI), (0, KI.jsx)(KI.Fragment, {
        children: eI
      })
    }
  },
  7649: (II, LI, eI) => {
    eI.d(LI, {
      e: () => hI,
      b: () => BI
    });
    var AI = eI(73),
      XI = eI(1840),
      aI = eI(2492),
      KI = eI(7651),
      SI = eI(1336);
    const fI = (0, AI.memo)((function(II) {
      let {
        initialParameters: LI
      } = II;
      const eI = (0, AI.useRef)(null),
        XI = (0, AI.useRef)(null),
        fI = (0, AI.useRef)(0),
        GI = (0, AI.useRef)(null),
        uI = LI.description,
        yI = LI.EX,
        {
          scale: TI,
          rotation: HI
        } = null !== LI && void 0 !== LI ? LI : {},
        vI = (0, KI.d)();
      return (0, AI.useEffect)((() => {
        const II = vI.onFrame((() => {
          const II = vI.getState();
          if (!II.isActive || !eI.current || !XI.current) return;
          const LI = II.state;
          if (eI.current.value = LI.progress, LI.clickCount > fI.current) {
            fI.current = LI.clickCount;
            const II = XI.current;
            II.classList.add("pulse"), GI.current = setTimeout((() => {
              II.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(GI.current), II()
        }
      }), [vI]), (0, SI.jsx)(SI.Fragment, {
        children: (0, SI.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== TI && {
              "--scale": TI
            },
            ...null !== HI && {
              "--rotation": `${HI}deg`
            }
          },
          children: [(0, SI.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: eI
          }), (0, SI.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: XI,
            children: (0, SI.jsx)(aI.b, {
              text: [{
                icon: yI
              }]
            })
          }), (0, SI.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, SI.jsx)(aI.b, {
              text: uI
            })
          })]
        })
      })
    }));
    var GI = eI(1309),
      uI = eI.n(GI);
    const yI = 2 * Math.PI * 90,
      TI = (0, AI.memo)((function(II) {
        let {
          initialParameters: LI
        } = II;
        const eI = (0, AI.useRef)(null),
          XI = (0, AI.useRef)(null),
          fI = (0, AI.useRef)(null),
          GI = LI.label,
          TI = LI.icon,
          HI = LI.rX,
          {
            scale: vI,
            rotation: cI,
            RX: JI
          } = null !== LI && void 0 !== LI ? LI : {},
          BI = (0, KI.d)();
        return (0, AI.useEffect)((() => {
          const II = BI.onFrame((() => {
            var II, LI;
            const AI = BI.getState();
            if (!AI.isActive || !XI.current) return;
            const aI = AI.state,
              KI = null !== (II = aI.timeRemaining) && void 0 !== II ? II : 0,
              SI = null !== (LI = aI.YX) && void 0 !== LI ? LI : 1,
              GI = yI * (1 - KI / SI);
            XI.current.style.strokeDashoffset = `${GI}`, eI.current && (eI.current.style.opacity = KI > 0 ? "1" : "0"), fI.current && HI && (fI.current.textContent = `${(KI/1e3).toFixed(1)}s`)
          }));
          return () => {
            II()
          }
        }), [BI, HI]), (0, SI.jsxs)("div", {
          className: "QTETimedClick",
          ref: eI,
          style: {
            ...null !== vI && {
              "--scale": vI
            },
            ...null !== cI && {
              "--rotation": `${cI}deg`
            }
          },
          children: [(0, SI.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, SI.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, SI.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, SI.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: yI,
                ref: XI
              })]
            }), (0, SI.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, SI.jsx)(aI.b, {
                text: [{
                  icon: TI
                }],
                className: uI()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: JI
                })
              })
            })]
          }), (0, SI.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, SI.jsx)(aI.b, {
              text: GI,
              className: "QTETimedClickLabelText"
            }), HI && (0, SI.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: fI
            })]
          })]
        })
      })),
      HI = (0, AI.memo)((function(II) {
        let {
          initialParameters: LI
        } = II;
        const eI = (0, AI.useRef)(null),
          XI = (0, AI.useRef)(null),
          fI = (0, AI.useRef)(null),
          GI = (0, AI.useRef)(!1),
          uI = LI.description,
          yI = null === LI || void 0 === LI ? void 0 : LI.icon,
          TI = (0, KI.d)();
        return (0, AI.useEffect)((() => {
          const II = TI.onFrame((() => {
            const II = TI.getState();
            if (!II.isActive) return;
            const LI = II.state;
            if (eI.current) {
              const II = 100 * (LI.catchZonePosition - LI.tX / 2);
              eI.current.style.left = `${II}%`, eI.current.style.width = 100 * LI.tX + "%", LI.isCatching !== GI.current && (GI.current = LI.isCatching, LI.isCatching ? eI.current.classList.add("catching") : eI.current.classList.remove("catching"))
            }
            XI.current && (XI.current.style.left = 100 * LI.moverPosition + "%"), fI.current && (fI.current.value = LI.progress)
          }));
          return () => {
            II()
          }
        }), [TI]), (0, SI.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, SI.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, SI.jsx)(aI.b, {
              text: uI
            })
          }), (0, SI.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: fI
          }), (0, SI.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, SI.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: eI
            }), (0, SI.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: XI,
              children: (0, SI.jsx)("span", {
                children: yI && (0, SI.jsx)(aI.b, {
                  text: [{
                    icon: yI,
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
    var vI = eI(725);
    const cI = (0, AI.memo)((function(II) {
        let {
          initialParameters: LI
        } = II;
        const eI = (0, AI.useRef)(null),
          XI = LI.label,
          fI = LI.La,
          {
            icon: GI,
            scale: uI,
            rotation: yI
          } = null !== LI && void 0 !== LI ? LI : {},
          TI = 100 * (.5 - fI / 2),
          HI = 100 * fI,
          cI = (0, KI.d)();
        return (0, AI.useEffect)((() => {
          const II = cI.onFrame((() => {
            const II = cI.getState();
            if (!II.isActive || !eI.current) return;
            const LI = II.state;
            eI.current.style.left = 100 * LI.markerPosition + "%"
          }));
          return () => {
            II()
          }
        }), [cI]), (0, SI.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, vI.G)(uI) && {
              "--scale": uI
            },
            ...!(0, vI.G)(yI) && {
              "--rotation": `${yI}deg`
            }
          },
          children: [GI && (0, SI.jsx)(aI.b, {
            text: [{
              icon: GI
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, SI.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, SI.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${TI}%`,
                width: `${HI}%`
              }
            }), (0, SI.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: eI
            })]
          }), (0, SI.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, SI.jsx)(aI.b, {
              text: XI
            })
          })]
        })
      })),
      JI = (0, AI.memo)((function(II) {
        let {
          initialParameters: LI
        } = II;
        const eI = (0, AI.useRef)(null),
          [XI, fI] = (0, AI.useState)((() => new Array(LI.Aa).fill("pending"))),
          [GI, uI] = (0, AI.useState)((() => {
            const II = LI.Ka;
            return (0, vI.G)(II) || II <= 0 ? [] : new Array(II).fill("pending")
          })),
          yI = LI.label,
          {
            icon: TI
          } = LI,
          HI = (0, AI.useRef)(0),
          cI = (0, AI.useRef)(0),
          JI = (0, AI.useRef)([]),
          BI = (0, KI.d)();
        return (0, AI.useEffect)((() => {
          const II = BI.onFrame((() => {
            const II = BI.getState();
            if (!II.isActive || !eI.current) return;
            const LI = II.state,
              AI = 30 + 60 * LI.outerCircleProgress;
            if (eI.current.setAttribute("r", String(AI)), !0 === LI.lastClickResult && LI.successes > HI.current) {
              eI.current.classList.remove("QTERhythmClickOuterCircle--miss"), eI.current.classList.add("QTERhythmClickOuterCircle--hit");
              const II = setTimeout((() => {
                var II;
                null === (II = eI.current) || void 0 === II || II.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              JI.current.push(II)
            } else if (!1 === LI.lastClickResult && LI.misses > cI.current) {
              eI.current.classList.remove("QTERhythmClickOuterCircle--hit"), eI.current.classList.add("QTERhythmClickOuterCircle--miss");
              const II = setTimeout((() => {
                var II;
                null === (II = eI.current) || void 0 === II || II.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              JI.current.push(II)
            }
            LI.successes === HI.current && LI.misses === cI.current || (HI.current = LI.successes, cI.current = LI.misses, fI((II => {
              const eI = [...II];
              for (let AI = 0; AI < LI.Aa; AI++) eI[AI] = AI < LI.successes ? "success" : "pending";
              return eI
            })), uI((II => {
              if (0 === II.length) return II;
              const eI = [...II];
              for (let AI = 0; AI < eI.length; AI++) eI[AI] = AI < LI.misses ? "miss" : "pending";
              return eI
            })))
          }));
          return () => {
            II();
            for (const II of JI.current) clearTimeout(II);
            JI.current = []
          }
        }), [BI]), (0, SI.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, SI.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: XI.map(((II, LI) => (0, SI.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === II ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, LI)))
          }), (0, SI.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, SI.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, SI.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, SI.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: eI
              })]
            }), TI && (0, SI.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, SI.jsx)(aI.b, {
                text: [{
                  icon: TI
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), GI.length > 0 && (0, SI.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: GI.map(((II, LI) => (0, SI.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === II ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, LI)))
          }), (0, SI.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, SI.jsx)(aI.b, {
              text: yI
            })
          })]
        })
      }));

    function BI(II) {
      let {
        qte: LI
      } = II;
      switch (LI.type) {
        case "progressBar":
          return (0, SI.jsx)(fI, {
            initialParameters: LI.parameters
          });
        case "timedClick":
          return (0, SI.jsx)(TI, {
            initialParameters: LI.parameters
          });
        case "gravityBar":
          return (0, SI.jsx)(HI, {
            initialParameters: LI.parameters
          });
        case "precisionBar":
          return (0, SI.jsx)(cI, {
            initialParameters: LI.parameters
          });
        case "rhythmClick":
          return (0, SI.jsx)(JI, {
            initialParameters: LI.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const hI = (0, AI.memo)((function() {
      const [II, LI] = (0, AI.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, XI.i)("qteStateUpdated", (II => {
        LI(II)
      })), II.isActive && II.type ? (0, SI.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, SI.jsx)(BI, {
          qte: II
        })
      }) : null
    }))
  },
  7651: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      d: () => fI
    });
    var AI = eI(73),
      XI = eI(1576),
      aI = eI(7660);
    const KI = {
        getState: () => aI.b.getCurrentState(),
        onFrame: XI.Y
      },
      SI = (0, AI.createContext)(KI);

    function fI() {
      return (0, AI.useContext)(SI)
    }
  },
  7726: (II, LI, eI) => {
    eI.d(LI, {
      b: () => MI,
      e: () => OI
    });
    var AI = eI(7730),
      XI = eI(435);
    const aI = 120,
      KI = 260,
      SI = 1.15,
      fI = 1.2,
      GI = 2,
      uI = 1.08,
      yI = .8,
      TI = .95,
      HI = 8,
      vI = "[\"')\\]\u300d\u300f\uff09]*",
      cI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${vI}$`),
      JI = new RegExp(`[?\uff1f]${vI}$`),
      BI = new RegExp(`[!\uff01]${vI}$`),
      hI = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      pI = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      zI = new RegExp(`[${pI}]`),
      dI = new RegExp(`[${pI}]|[^${pI}]+`, "g"),
      CI = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function wI(II) {
      let LI = 2166136261;
      for (let eI = 0; eI < II.length; eI++) LI ^= II.charCodeAt(eI), LI = Math.imul(LI, 16777619);
      return (LI >>> 0) / 4294967295 * 2 - 1
    }

    function mI(II) {
      var LI;
      if (zI.test(II)) return 1;
      const eI = II.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        AI = eI.replace(/[^0-9]/g, "");
      if (AI.length > 0 && !/\p{L}/u.test(eI)) return Math.min(AI.length, 4);
      const XI = null !== (LI = eI.match(CI)) && void 0 !== LI ? LI : [];
      if (0 === XI.length) {
        var aI, KI;
        const II = null !== (aI = null === (KI = eI.match(/\p{L}/gu)) || void 0 === KI ? void 0 : KI.length) && void 0 !== aI ? aI : 0;
        return 0 === II ? 0 : Math.min(Math.max(1, Math.round(II / 2.5)), HI)
      }
      const SI = eI.replace(/[^\p{L}]/gu, ""),
        fI = XI.length > 1 && "e" === XI.at(-1) && SI.endsWith("e") && !SI.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(II.replace(/[^\p{L}]/gu, ""));
      return Math.min(XI.length - (fI ? 1 : 0), HI)
    }

    function UI(II) {
      return II.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function sI(II) {
      const LI = II.replace(/[^\p{L}]/gu, "");
      return LI.length >= 2 && LI === LI.toUpperCase() && LI !== LI.toLowerCase()
    }

    function WI(II, LI) {
      var eI;
      const HI = LI && (0, AI.n)(LI),
        vI = null !== (eI = null === HI || void 0 === HI ? void 0 : HI.syllableMs) && void 0 !== eI ? eI : AI.d,
        pI = function(II) {
          const LI = [];
          for (const AI of (0, XI.Oc)(II))
            if ("string" === typeof AI)
              for (const II of AI.split(/(\s+)/)) {
                if ("" === II) continue;
                if (/^\s+$/.test(II)) {
                  LI.push({
                    kind: "space",
                    text: II
                  });
                  continue
                }
                if (!zI.test(II)) {
                  LI.push({
                    kind: "word",
                    text: II,
                    delayMs: 0
                  });
                  continue
                }
                let AI = !0;
                for (const XI of null !== (eI = II.match(dI)) && void 0 !== eI ? eI : []) {
                  var eI;
                  const II = LI.at(-1);
                  AI || "word" !== (null === II || void 0 === II ? void 0 : II.kind) || zI.test(XI) || /[\p{L}\p{N}]/u.test(XI) ? (AI || LI.push({
                    kind: "space",
                    text: "\u200b"
                  }), LI.push({
                    kind: "word",
                    text: XI,
                    delayMs: 0
                  }), AI = !1) : II.text += XI
                }
              } else LI.push({
                kind: "icon",
                text: AI.icon,
                delayMs: 0
              });
          return LI
        }(II),
        CI = [];
      let WI = [];
      for (const AI of pI) "space" !== AI.kind && (WI.push(AI), cI.test(AI.text) && (CI.push(WI), WI = []));
      CI.push(WI);
      const FI = [];
      let lI = 0;
      for (const AI of CI) {
        var nI, DI;
        const II = null !== (nI = null === (DI = AI.at(-1)) || void 0 === DI ? void 0 : DI.text) && void 0 !== nI ? nI : "",
          LI = JI.test(II),
          eI = BI.test(II),
          XI = AI.map((II => "word" === II.kind ? mI(II.text) : 1)),
          pI = XI.findLastIndex((II => II > 0));
        for (const [JI, BI] of AI.entries()) {
          const II = "word" === BI.kind,
            AI = XI[JI];
          BI.delayMs = lI;
          for (let XI = 0; HI && XI < AI; XI++) {
            const {
              intonation: aI
            } = HI;
            let KI = pI > 0 ? -aI.declineSemitones * (JI / pI) : 0;
            KI += wI(`${UI(BI.text)}|${XI}`) * aI.variationSemitones;
            const cI = Math.min(1, aI.variationSemitones);
            let hI = HI.glideSemitones,
              zI = 1;
            eI && (KI += aI.exclaimLiftSemitones, zI *= SI), LI && JI === pI && (KI += aI.questionRiseSemitones * (AI > 1 ? .5 + .5 * XI / (AI - 1) : 1), XI === AI - 1 && (hI = Math.abs(hI) + aI.questionRiseSemitones / 2)), II && sI(BI.text) && (KI += GI * cI, zI *= fI), AI > 1 && 0 === XI && (KI += yI * cI, zI *= uI), FI.push({
              atMs: lI + XI * vI,
              semitones: KI,
              glideSemitones: hI,
              durationMs: XI < AI - 1 ? Math.min(HI.durationMs, vI * TI) : HI.durationMs,
              level: zI
            })
          }
          lI += AI * vI + (cI.test(BI.text) ? KI : hI.test(BI.text) ? aI : 0)
        }
      }
      return {
        pieces: pI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
          kind: "icon",
          icon: II.text,
          delayMs: II.delayMs
        } : {
          kind: "word",
          text: II.text,
          delayMs: II.delayMs
        })),
        blips: FI
      }
    }
    var FI = eI(1438),
      lI = eI(1493),
      nI = eI(2538);

    function DI(II) {
      if ("string" === typeof II) return II;
      const LI = lI.i.get().getCurrentLanguageCode();
      return (0, FI.u)(LI, II.translationKey, (0, FI.s)(II.params, nI.c.shown))
    }

    function OI(II) {
      const LI = void 0 === II.voice ? null : (0, AI.o)(II.voice),
        eI = LI && (0, AI.n)(LI);
      return {
        plan: WI(DI(II.line), eI),
        synth: eI
      }
    }

    function MI(II) {
      const LI = [];
      let eI = [];
      for (const [XI, aI] of II.entries()) {
        var AI;
        "space" === aI.kind && (" " !== aI.text || "icon" !== (null === (AI = II[XI + 1]) || void 0 === AI ? void 0 : AI.kind)) ? (eI.length > 0 && LI.push(eI), LI.push([aI]), eI = []) : eI.push(aI)
      }
      return eI.length > 0 && LI.push(eI), LI
    }
  },
  7660: (II, LI, eI) => {
    eI.d(LI, {
      b: () => zI,
      d: () => BI
    });
    var AI = eI(1691),
      XI = eI(29);
    var aI = eI(441);
    var KI = eI(725);
    var SI = eI(4100),
      fI = eI(7662),
      GI = eI(7681),
      uI = eI(7548);
    class yI {
      constructor(II, LI, eI, AI, XI, aI) {
        this.id = II, this.type = LI, this.parameters = eI, this.tearDownNotification = AI, this.onDonePromise = XI, this.resolveRequest = aI
      }
    }
    const TI = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class HI {
      constructor(II, LI, eI, AI, XI, aI) {
        this.id = II, this.type = LI, this.parameters = eI, this.resolveRequest = AI, this.onDonePromise = XI, this.tearDownNotification = aI, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const KI = BI[LI];
        if (!KI) throw console.error(`No QTE implementation registered for type: ${LI}`), new Error(`No QTE implementation registered for type: ${LI}`);
        this.implementation = new KI(eI, (II => {
          this.isCompleted = !0, this.resolveRequest(II)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = XI.i.subscribe("QTEMouseState", (II => {
          let {
            isDown: LI
          } = II;
          this.isCompleted || this.implementation.handleMouseInput(LI)
        })), this.stopInputActions = (0, GI.i)((II => {
          this.isCompleted || !TI.has(II.action) && !(0, GI.h)(II) || this.implementation.handleMouseInput(II.down)
        })), this.tickSub = XI.i.subscribe("noaTick", (II => {
          if (this.isCompleted) return;
          const LI = II / 1e3;
          this.implementation.handleTick(LI)
        })), this.stopShellTicks = (0, fI.B)((() => {
          this.isCompleted || this.implementation.handleTick(SI.t / 1e3)
        }))
      }
      cleanup() {
        var II, LI;
        this.mouseSub && (XI.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (II = this.stopInputActions) || void 0 === II || II.call(this), this.stopInputActions = null, null === (LI = this.stopShellTicks) || void 0 === LI || LI.call(this), this.stopShellTicks = null, this.tickSub && (XI.i.unsubscribe(this.tickSub), this.tickSub = null)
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
    const vI = new AI.b,
      cI = new Map;
    let JI = null;
    const BI = {
      progressBar: class {
        constructor(II, LI, eI) {
          var AI, XI, aI, KI;
          this.resolveRequest = LI, this.tearDownNotification = eI, this.progress = 0, this.QX = void 0, this.iX = void 0, this.VX = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const SI = II;
          this.QX = null !== (AI = SI.QX) && void 0 !== AI ? AI : .075, this.iX = null !== (XI = SI.iX) && void 0 !== XI ? XI : 1, this.progress = null !== (aI = SI.jX) && void 0 !== aI ? aI : 30, this.VX = null !== (KI = SI.VX) && void 0 !== KI && KI, this.parameters = SI
        }
        handleMouseInput(II) {
          II && !this.isCompleted && (this.clickCount++, this.progress += this.iX, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.QX, this.VX && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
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
        constructor(II, LI, eI) {
          var AI;
          this.resolveRequest = LI, this.tearDownNotification = eI, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = II, this.timeWindowMs = null !== (AI = this.parameters.YX) && void 0 !== AI ? AI : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(II) {
          if (!II || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          const II = Date.now() - this.startTime,
            LI = Math.max(0, this.timeWindowMs - II);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: LI,
              YX: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(II, LI, eI) {
          var AI;
          this.resolveRequest = LI, this.tearDownNotification = eI, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const XI = II;
          this.parameters = {
            ...XI,
            tX: aI.d.clamp(XI.tX, .05, 1)
          }, this.progress = null !== (AI = XI.jX) && void 0 !== AI ? AI : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(II) {
          this.isMouseDown = II
        }
        handleTick(II) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(II))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const II = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += II * this.parameters.gX * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const II = aI.d.clamp(1 - .7 * this.parameters.PX, 0, 1.4);
          return Math.floor(60 * II + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.bX : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = aI.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const II = this.parameters.tX / 2,
            LI = II,
            eI = 1 - II;
          this.catchZonePosition <= LI ? (this.catchZonePosition = LI, this.catchZoneVelocity = 0) : this.catchZonePosition >= eI && (this.catchZonePosition = eI, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const II = this.parameters.tX / 2;
          return this.moverPosition >= this.catchZonePosition - II && this.moverPosition <= this.catchZonePosition + II
        }
        updateProgress(II) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.kX * II : this.progress -= this.parameters.oX * II, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.VX && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              tX: this.parameters.tX,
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
        constructor(II, LI, eI) {
          var AI, XI, KI, SI, fI;
          this.resolveRequest = LI, this.tearDownNotification = eI, this.startTime = void 0, this.speed = void 0, this.La = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const GI = II;
          this.parameters = {
            ...GI,
            speed: null !== (AI = GI.speed) && void 0 !== AI ? AI : .5,
            La: aI.d.clamp(GI.La, .05, 1),
            label: null !== (XI = GI.label) && void 0 !== XI ? XI : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (KI = GI.icon) && void 0 !== KI ? KI : null,
            scale: null !== (SI = GI.scale) && void 0 !== SI ? SI : 1,
            rotation: null !== (fI = GI.rotation) && void 0 !== fI ? fI : 0
          }, this.speed = this.parameters.speed, this.La = this.parameters.La, this.startTime = Date.now()
        }
        handleMouseInput(II) {
          if (II) {
            this.updateMarkerPosition();
            const II = Math.abs(this.markerPosition - .5) <= this.La / 2;
            this.complete(II)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const II = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = II <= .5 ? 2 * II : 2 - 2 * II
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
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
        constructor(II, LI, eI) {
          this.resolveRequest = LI, this.tearDownNotification = eI, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = II, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(II) {
          if (!II || this.isCompleted) return;
          const LI = this.getOuterCircleProgress();
          if (LI <= this.parameters.aa && LI >= -this.parameters.aa) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Aa) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, KI.G)(this.parameters.Ka) && this.misses > this.parameters.Ka ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.aa && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Xa
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Aa: this.parameters.Aa,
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

    function hI() {
      (0, uI.j)(SI.x.Qte, JI ? SI.x.Qte : 0), JI ? XI.i.zy("qteStateUpdated", JI.getState()) : XI.i.zy("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class pI {
      constructor(II, LI) {
        this.resultPromise = II, this.tearDownQTE = LI
      }
      static create(II, LI, eI) {
        const AI = Promise.race([II, LI]);
        return new pI(AI, eI)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class zI {
      static queueQTE(II, LI, eI) {
        let AI, XI;
        const aI = new Promise((II => {
            AI = II
          })),
          KI = new Promise((II => {
            XI = () => {
              II("qteTornDown")
            }
          })),
          SI = Promise.race([aI, KI]).then((() => {})),
          fI = new yI(II, LI, eI, XI, SI, AI);
        return cI.set(II, fI), vI.enqueue(fI), JI || this.processNextQTE(), pI.create(aI, KI, XI)
      }
      static async processNextQTE() {
        if (JI || vI.isEmpty()) return void(vI.isEmpty() && JI && (JI = null, hI()));
        const II = await vI.dequeue();
        if (!cI.has(II.id)) return void await this.processNextQTE();
        cI.delete(II.id);
        const LI = new HI(II.id, II.type, II.parameters, II.resolveRequest, II.onDonePromise, II.tearDownNotification);
        JI = LI, hI();
        try {
          await LI.waitUntilDone()
        } catch (eI) {
          console.error("Error while waiting for QTE to resolve:", eI.stack)
        }
        JI === LI && (JI.cleanup(), JI = null, hI()), await this.processNextQTE()
      }
      static cancelQTE(II) {
        if (JI && JI.id === II) return JI.tearDown(), JI = null, hI(), void this.processNextQTE();
        const LI = cI.get(II);
        LI && (cI.delete(II), LI.tearDownNotification())
      }
      static getCurrentState() {
        return JI ? JI.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        JI && (JI.tearDown(), JI = null), cI.forEach(((II, LI) => {
          this.cancelQTE(LI)
        })), vI.emptyQueue(), cI.clear(), hI()
      }
    }
  },
  7730: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      h: () => AI,
      j: () => aI,
      n: () => fI,
      o: () => KI
    });
    const AI = ["sine", "triangle", "square", "sawtooth"],
      XI = 55,
      aI = {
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

    function KI(II) {
      return "string" !== typeof II ? II : Object.hasOwn(aI, II) ? aI[II] : null
    }

    function SI(II, LI, eI) {
      return Math.min(eI, Math.max(LI, II))
    }

    function fI(II) {
      const LI = SI(II.durationMs, 10, 500),
        eI = SI(II.attackMs, 0, LI),
        {
          intonation: XI
        } = II;
      return {
        waveform: AI.includes(II.waveform) ? II.waveform : "sine",
        pitchHz: SI(II.pitchHz, 20, 4e3),
        glideSemitones: SI(II.glideSemitones, -24, 24),
        durationMs: LI,
        attackMs: eI,
        releaseMs: SI(II.releaseMs, 0, LI - eI),
        lowpassHz: null === II.lowpassHz ? null : SI(II.lowpassHz, 20, 2e4),
        volume: SI(II.volume, 0, 2),
        intonation: {
          variationSemitones: SI(XI.variationSemitones, 0, 6),
          declineSemitones: SI(XI.declineSemitones, 0, 12),
          questionRiseSemitones: SI(XI.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: SI(XI.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: SI(II.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
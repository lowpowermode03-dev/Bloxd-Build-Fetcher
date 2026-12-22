export const id = 118;
export const ids = [118];
export const modules = {
  7802: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => eF,
      g: () => bF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(1469),
      pF = yF(7808),
      uF = yF(2597),
      HF = yF(4224),
      NF = yF(7816),
      rF = yF(1343);
    const AF = new WeakMap;
    let CF = 0;

    function JF(FF) {
      let LF = AF.get(FF);
      return void 0 === LF && (LF = CF++, AF.set(FF, LF)), LF
    }

    function GF(FF) {
      let {
        piece: LF
      } = FF;
      return "space" === LF.kind ? (0, rF.jsx)(rF.Fragment, {
        children: LF.text
      }) : (0, rF.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${LF.delayMs}ms`
        },
        children: (0, rF.jsx)(pF.b, {
          text: "icon" === LF.kind ? `[[${LF.icon}]]` : LF.text
        })
      })
    }

    function eF(FF) {
      let {
        display: LF
      } = FF;
      const {
        selectedLanguage: yF
      } = (0, ZF.H)(), EF = (0, UF.useMemo)((() => (0, NF.e)((0, NF.f)(LF).plan.pieces)), [LF, yF.code]);
      return (0, rF.jsxs)("div", {
        className: VF()("Dialogue", {
          DialogueAnimateIn: !1 !== LF.animateIn
        }),
        children: [LF.speakerName && (0, rF.jsx)(uF.b, {
          text: LF.speakerName,
          className: "DialogueSpeaker"
        }), (0, rF.jsx)("p", {
          className: "DialogueLine",
          children: EF.map(((FF, LF) => 1 === FF.length && "space" === FF[0].kind ? FF[0].text : (0, rF.jsx)("span", {
            className: "DialogueGlue",
            children: FF.map(((FF, LF) => (0, rF.jsx)(GF, {
              piece: FF
            }, LF)))
          }, LF)))
        })]
      })
    }
    const bF = (0, UF.memo)((function() {
      const FF = (0, HF.j)("dialogue");
      return (0, rF.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: FF && (0, rF.jsx)(eF, {
          display: FF
        }, JF(FF))
      })
    }))
  },
  7808: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF
    });
    var EF = yF(70),
      VF = yF(430),
      UF = yF(2783),
      ZF = yF(1343);

    function pF(FF) {
      let {
        text: LF
      } = FF;
      const yF = [];
      let pF = "";
      return (0, VF.Bc)(LF).forEach(((FF, LF) => {
        if ("string" === typeof FF || !(0, UF.g)(FF.icon)) return void(pF += "string" === typeof FF ? FF : FF.icon);
        const VF = Math.max(0, pF.trimEnd().search(/\S{1,12}$/));
        yF.push((0, ZF.jsxs)(EF.Fragment, {
          children: [pF.slice(0, VF), (0, ZF.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [pF.slice(VF), (0, ZF.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": FF.icon,
              children: (0, ZF.jsx)(UF.d, {
                itemName: FF.icon,
                amount: 0
              })
            })]
          })]
        }, LF)), pF = ""
      })), yF.push(pF), (0, ZF.jsx)(ZF.Fragment, {
        children: yF
      })
    }
  },
  7727: (FF, LF, yF) => {
    yF.d(LF, {
      g: () => vF,
      d: () => bF
    });
    var EF = yF(70),
      VF = yF(1920),
      UF = yF(2597),
      ZF = yF(7730),
      pF = yF(1343);
    const uF = (0, EF.memo)((function(FF) {
      let {
        initialParameters: LF
      } = FF;
      const yF = (0, EF.useRef)(null),
        VF = (0, EF.useRef)(null),
        uF = (0, EF.useRef)(0),
        HF = (0, EF.useRef)(null),
        NF = LF.description,
        rF = LF.sV,
        {
          scale: AF,
          rotation: CF
        } = null !== LF && void 0 !== LF ? LF : {},
        JF = (0, ZF.i)();
      return (0, EF.useEffect)((() => {
        const FF = JF.onFrame((() => {
          const FF = JF.getState();
          if (!FF.isActive || !yF.current || !VF.current) return;
          const LF = FF.state;
          if (yF.current.value = LF.progress, LF.clickCount > uF.current) {
            uF.current = LF.clickCount;
            const FF = VF.current;
            FF.classList.add("pulse"), HF.current = setTimeout((() => {
              FF.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(HF.current), FF()
        }
      }), [JF]), (0, pF.jsx)(pF.Fragment, {
        children: (0, pF.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== AF && {
              "--scale": AF
            },
            ...null !== CF && {
              "--rotation": `${CF}deg`
            }
          },
          children: [(0, pF.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: yF
          }), (0, pF.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: VF,
            children: (0, pF.jsx)(UF.b, {
              text: [{
                icon: rF
              }]
            })
          }), (0, pF.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, pF.jsx)(UF.b, {
              text: NF
            })
          })]
        })
      })
    }));
    var HF = yF(1302),
      NF = yF.n(HF);
    const rF = 2 * Math.PI * 90,
      AF = (0, EF.memo)((function(FF) {
        let {
          initialParameters: LF
        } = FF;
        const yF = (0, EF.useRef)(null),
          VF = (0, EF.useRef)(null),
          uF = (0, EF.useRef)(null),
          HF = LF.label,
          AF = LF.icon,
          CF = LF.OV,
          {
            scale: JF,
            rotation: GF,
            jV: eF
          } = null !== LF && void 0 !== LF ? LF : {},
          bF = (0, ZF.i)();
        return (0, EF.useEffect)((() => {
          const FF = bF.onFrame((() => {
            var FF, LF;
            const EF = bF.getState();
            if (!EF.isActive || !VF.current) return;
            const UF = EF.state,
              ZF = null !== (FF = UF.timeRemaining) && void 0 !== FF ? FF : 0,
              pF = null !== (LF = UF.lV) && void 0 !== LF ? LF : 1,
              HF = rF * (1 - ZF / pF);
            VF.current.style.strokeDashoffset = `${HF}`, yF.current && (yF.current.style.opacity = ZF > 0 ? "1" : "0"), uF.current && CF && (uF.current.textContent = `${(ZF/1e3).toFixed(1)}s`)
          }));
          return () => {
            FF()
          }
        }), [bF, CF]), (0, pF.jsxs)("div", {
          className: "QTETimedClick",
          ref: yF,
          style: {
            ...null !== JF && {
              "--scale": JF
            },
            ...null !== GF && {
              "--rotation": `${GF}deg`
            }
          },
          children: [(0, pF.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, pF.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, pF.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, pF.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: rF,
                ref: VF
              })]
            }), (0, pF.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, pF.jsx)(UF.b, {
                text: [{
                  icon: AF
                }],
                className: NF()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: eF
                })
              })
            })]
          }), (0, pF.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, pF.jsx)(UF.b, {
              text: HF,
              className: "QTETimedClickLabelText"
            }), CF && (0, pF.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: uF
            })]
          })]
        })
      })),
      CF = (0, EF.memo)((function(FF) {
        let {
          initialParameters: LF
        } = FF;
        const yF = (0, EF.useRef)(null),
          VF = (0, EF.useRef)(null),
          uF = (0, EF.useRef)(null),
          HF = (0, EF.useRef)(!1),
          NF = LF.description,
          rF = null === LF || void 0 === LF ? void 0 : LF.icon,
          AF = (0, ZF.i)();
        return (0, EF.useEffect)((() => {
          const FF = AF.onFrame((() => {
            const FF = AF.getState();
            if (!FF.isActive) return;
            const LF = FF.state;
            if (yF.current) {
              const FF = 100 * (LF.catchZonePosition - LF.xV / 2);
              yF.current.style.left = `${FF}%`, yF.current.style.width = 100 * LF.xV + "%", LF.isCatching !== HF.current && (HF.current = LF.isCatching, LF.isCatching ? yF.current.classList.add("catching") : yF.current.classList.remove("catching"))
            }
            VF.current && (VF.current.style.left = 100 * LF.moverPosition + "%"), uF.current && (uF.current.value = LF.progress)
          }));
          return () => {
            FF()
          }
        }), [AF]), (0, pF.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, pF.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, pF.jsx)(UF.b, {
              text: NF
            })
          }), (0, pF.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: uF
          }), (0, pF.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, pF.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: yF
            }), (0, pF.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: VF,
              children: (0, pF.jsx)("span", {
                children: rF && (0, pF.jsx)(UF.b, {
                  text: [{
                    icon: rF,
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
    var JF = yF(698);
    const GF = (0, EF.memo)((function(FF) {
        let {
          initialParameters: LF
        } = FF;
        const yF = (0, EF.useRef)(null),
          VF = LF.label,
          uF = LF.EU,
          {
            icon: HF,
            scale: NF,
            rotation: rF
          } = null !== LF && void 0 !== LF ? LF : {},
          AF = 100 * (.5 - uF / 2),
          CF = 100 * uF,
          GF = (0, ZF.i)();
        return (0, EF.useEffect)((() => {
          const FF = GF.onFrame((() => {
            const FF = GF.getState();
            if (!FF.isActive || !yF.current) return;
            const LF = FF.state;
            yF.current.style.left = 100 * LF.markerPosition + "%"
          }));
          return () => {
            FF()
          }
        }), [GF]), (0, pF.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, JF.J)(NF) && {
              "--scale": NF
            },
            ...!(0, JF.J)(rF) && {
              "--rotation": `${rF}deg`
            }
          },
          children: [HF && (0, pF.jsx)(UF.b, {
            text: [{
              icon: HF
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, pF.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, pF.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${AF}%`,
                width: `${CF}%`
              }
            }), (0, pF.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: yF
            })]
          }), (0, pF.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, pF.jsx)(UF.b, {
              text: VF
            })
          })]
        })
      })),
      eF = (0, EF.memo)((function(FF) {
        let {
          initialParameters: LF
        } = FF;
        const yF = (0, EF.useRef)(null),
          [VF, uF] = (0, EF.useState)((() => new Array(LF.UU).fill("pending"))),
          [HF, NF] = (0, EF.useState)((() => {
            const FF = LF.uU;
            return (0, JF.J)(FF) || FF <= 0 ? [] : new Array(FF).fill("pending")
          })),
          rF = LF.label,
          {
            icon: AF
          } = LF,
          CF = (0, EF.useRef)(0),
          GF = (0, EF.useRef)(0),
          eF = (0, EF.useRef)([]),
          bF = (0, ZF.i)();
        return (0, EF.useEffect)((() => {
          const FF = bF.onFrame((() => {
            const FF = bF.getState();
            if (!FF.isActive || !yF.current) return;
            const LF = FF.state,
              EF = 30 + 60 * LF.outerCircleProgress;
            if (yF.current.setAttribute("r", String(EF)), !0 === LF.lastClickResult && LF.successes > CF.current) {
              yF.current.classList.remove("QTERhythmClickOuterCircle--miss"), yF.current.classList.add("QTERhythmClickOuterCircle--hit");
              const FF = setTimeout((() => {
                var FF;
                null === (FF = yF.current) || void 0 === FF || FF.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              eF.current.push(FF)
            } else if (!1 === LF.lastClickResult && LF.misses > GF.current) {
              yF.current.classList.remove("QTERhythmClickOuterCircle--hit"), yF.current.classList.add("QTERhythmClickOuterCircle--miss");
              const FF = setTimeout((() => {
                var FF;
                null === (FF = yF.current) || void 0 === FF || FF.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              eF.current.push(FF)
            }
            LF.successes === CF.current && LF.misses === GF.current || (CF.current = LF.successes, GF.current = LF.misses, uF((FF => {
              const yF = [...FF];
              for (let EF = 0; EF < LF.UU; EF++) yF[EF] = EF < LF.successes ? "success" : "pending";
              return yF
            })), NF((FF => {
              if (0 === FF.length) return FF;
              const yF = [...FF];
              for (let EF = 0; EF < yF.length; EF++) yF[EF] = EF < LF.misses ? "miss" : "pending";
              return yF
            })))
          }));
          return () => {
            FF();
            for (const FF of eF.current) clearTimeout(FF);
            eF.current = []
          }
        }), [bF]), (0, pF.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, pF.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: VF.map(((FF, LF) => (0, pF.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === FF ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, LF)))
          }), (0, pF.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, pF.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, pF.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, pF.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: yF
              })]
            }), AF && (0, pF.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, pF.jsx)(UF.b, {
                text: [{
                  icon: AF
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), HF.length > 0 && (0, pF.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: HF.map(((FF, LF) => (0, pF.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === FF ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, LF)))
          }), (0, pF.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, pF.jsx)(UF.b, {
              text: rF
            })
          })]
        })
      }));

    function bF(FF) {
      let {
        qte: LF
      } = FF;
      switch (LF.type) {
        case "progressBar":
          return (0, pF.jsx)(uF, {
            initialParameters: LF.parameters
          });
        case "timedClick":
          return (0, pF.jsx)(AF, {
            initialParameters: LF.parameters
          });
        case "gravityBar":
          return (0, pF.jsx)(CF, {
            initialParameters: LF.parameters
          });
        case "precisionBar":
          return (0, pF.jsx)(GF, {
            initialParameters: LF.parameters
          });
        case "rhythmClick":
          return (0, pF.jsx)(eF, {
            initialParameters: LF.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const vF = (0, EF.memo)((function() {
      const [FF, LF] = (0, EF.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, VF.f)("qteStateUpdated", (FF => {
        LF(FF)
      })), FF.isActive && FF.type ? (0, pF.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, pF.jsx)(bF, {
          qte: FF
        })
      }) : null
    }))
  },
  7730: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF,
      i: () => uF
    });
    var EF = yF(70),
      VF = yF(1609),
      UF = yF(7734);
    const ZF = {
        getState: () => UF.e.getCurrentState(),
        onFrame: VF.U
      },
      pF = (0, EF.createContext)(ZF);

    function uF() {
      return (0, EF.useContext)(pF)
    }
  },
  7816: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => DF,
      f: () => IF
    });
    var EF = yF(7823),
      VF = yF(430);
    const UF = 120,
      ZF = 260,
      pF = 1.15,
      uF = 1.2,
      HF = 2,
      NF = 1.08,
      rF = .8,
      AF = .95,
      CF = 8,
      JF = "[\"')\\]\u300d\u300f\uff09]*",
      GF = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JF}$`),
      eF = new RegExp(`[?\uff1f]${JF}$`),
      bF = new RegExp(`[!\uff01]${JF}$`),
      vF = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      QF = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      MF = new RegExp(`[${QF}]`),
      wF = new RegExp(`[${QF}]|[^${QF}]+`, "g"),
      aF = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function RF(FF) {
      let LF = 2166136261;
      for (let yF = 0; yF < FF.length; yF++) LF ^= FF.charCodeAt(yF), LF = Math.imul(LF, 16777619);
      return (LF >>> 0) / 4294967295 * 2 - 1
    }

    function qF(FF) {
      var LF;
      if (MF.test(FF)) return 1;
      const yF = FF.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        EF = yF.replace(/[^0-9]/g, "");
      if (EF.length > 0 && !/\p{L}/u.test(yF)) return Math.min(EF.length, 4);
      const VF = null !== (LF = yF.match(aF)) && void 0 !== LF ? LF : [];
      if (0 === VF.length) {
        var UF, ZF;
        const FF = null !== (UF = null === (ZF = yF.match(/\p{L}/gu)) || void 0 === ZF ? void 0 : ZF.length) && void 0 !== UF ? UF : 0;
        return 0 === FF ? 0 : Math.min(Math.max(1, Math.round(FF / 2.5)), CF)
      }
      const pF = yF.replace(/[^\p{L}]/gu, ""),
        uF = VF.length > 1 && "e" === VF.at(-1) && pF.endsWith("e") && !pF.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(FF.replace(/[^\p{L}]/gu, ""));
      return Math.min(VF.length - (uF ? 1 : 0), CF)
    }

    function gF(FF) {
      return FF.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function fF(FF) {
      const LF = FF.replace(/[^\p{L}]/gu, "");
      return LF.length >= 2 && LF === LF.toUpperCase() && LF !== LF.toLowerCase()
    }

    function tF(FF, LF) {
      var yF;
      const CF = LF && (0, EF.i)(LF),
        JF = null !== (yF = null === CF || void 0 === CF ? void 0 : CF.syllableMs) && void 0 !== yF ? yF : EF.b,
        QF = function(FF) {
          const LF = [];
          for (const EF of (0, VF.Bc)(FF))
            if ("string" === typeof EF)
              for (const FF of EF.split(/(\s+)/)) {
                if ("" === FF) continue;
                if (/^\s+$/.test(FF)) {
                  LF.push({
                    kind: "space",
                    text: FF
                  });
                  continue
                }
                if (!MF.test(FF)) {
                  LF.push({
                    kind: "word",
                    text: FF,
                    delayMs: 0
                  });
                  continue
                }
                let EF = !0;
                for (const VF of null !== (yF = FF.match(wF)) && void 0 !== yF ? yF : []) {
                  var yF;
                  const FF = LF.at(-1);
                  EF || "word" !== (null === FF || void 0 === FF ? void 0 : FF.kind) || MF.test(VF) || /[\p{L}\p{N}]/u.test(VF) ? (EF || LF.push({
                    kind: "space",
                    text: "\u200b"
                  }), LF.push({
                    kind: "word",
                    text: VF,
                    delayMs: 0
                  }), EF = !1) : FF.text += VF
                }
              } else LF.push({
                kind: "icon",
                text: EF.icon,
                delayMs: 0
              });
          return LF
        }(FF),
        aF = [];
      let tF = [];
      for (const EF of QF) "space" !== EF.kind && (tF.push(EF), GF.test(EF.text) && (aF.push(tF), tF = []));
      aF.push(tF);
      const XF = [];
      let kF = 0;
      for (const EF of aF) {
        var PF, nF;
        const FF = null !== (PF = null === (nF = EF.at(-1)) || void 0 === nF ? void 0 : nF.text) && void 0 !== PF ? PF : "",
          LF = eF.test(FF),
          yF = bF.test(FF),
          VF = EF.map((FF => "word" === FF.kind ? qF(FF.text) : 1)),
          QF = VF.findLastIndex((FF => FF > 0));
        for (const [eF, bF] of EF.entries()) {
          const FF = "word" === bF.kind,
            EF = VF[eF];
          bF.delayMs = kF;
          for (let VF = 0; CF && VF < EF; VF++) {
            const {
              intonation: UF
            } = CF;
            let ZF = QF > 0 ? -UF.declineSemitones * (eF / QF) : 0;
            ZF += RF(`${gF(bF.text)}|${VF}`) * UF.variationSemitones;
            const GF = Math.min(1, UF.variationSemitones);
            let vF = CF.glideSemitones,
              MF = 1;
            yF && (ZF += UF.exclaimLiftSemitones, MF *= pF), LF && eF === QF && (ZF += UF.questionRiseSemitones * (EF > 1 ? .5 + .5 * VF / (EF - 1) : 1), VF === EF - 1 && (vF = Math.abs(vF) + UF.questionRiseSemitones / 2)), FF && fF(bF.text) && (ZF += HF * GF, MF *= uF), EF > 1 && 0 === VF && (ZF += rF * GF, MF *= NF), XF.push({
              atMs: kF + VF * JF,
              semitones: ZF,
              glideSemitones: vF,
              durationMs: VF < EF - 1 ? Math.min(CF.durationMs, JF * AF) : CF.durationMs,
              level: MF
            })
          }
          kF += EF * JF + (GF.test(bF.text) ? ZF : vF.test(bF.text) ? UF : 0)
        }
      }
      return {
        pieces: QF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
          kind: "icon",
          icon: FF.text,
          delayMs: FF.delayMs
        } : {
          kind: "word",
          text: FF.text,
          delayMs: FF.delayMs
        })),
        blips: XF
      }
    }
    var XF = yF(1469),
      kF = yF(1516),
      PF = yF(2648);

    function nF(FF) {
      if ("string" === typeof FF) return FF;
      const LF = kF.f.get().getCurrentLanguageCode();
      return (0, XF.u)(LF, FF.translationKey, (0, XF.r)(FF.params, PF.d.shown))
    }

    function IF(FF) {
      const LF = void 0 === FF.voice ? null : (0, EF.j)(FF.voice),
        yF = LF && (0, EF.i)(LF);
      return {
        plan: tF(nF(FF.line), yF),
        synth: yF
      }
    }

    function DF(FF) {
      const LF = [];
      let yF = [];
      for (const [VF, UF] of FF.entries()) {
        var EF;
        "space" === UF.kind && (" " !== UF.text || "icon" !== (null === (EF = FF[VF + 1]) || void 0 === EF ? void 0 : EF.kind)) ? (yF.length > 0 && LF.push(yF), LF.push([UF]), yF = []) : yF.push(UF)
      }
      return yF.length > 0 && LF.push(yF), LF
    }
  },
  7734: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => MF,
      h: () => bF
    });
    var EF = yF(1738),
      VF = yF(22);
    var UF = yF(439);
    var ZF = yF(698);
    var pF = yF(4195),
      uF = yF(7739),
      HF = yF(7766),
      NF = yF(7639);
    class rF {
      constructor(FF, LF, yF, EF, VF, UF) {
        this.id = FF, this.type = LF, this.parameters = yF, this.tearDownNotification = EF, this.onDonePromise = VF, this.resolveRequest = UF
      }
    }
    const AF = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class CF {
      constructor(FF, LF, yF, EF, VF, UF) {
        this.id = FF, this.type = LF, this.parameters = yF, this.resolveRequest = EF, this.onDonePromise = VF, this.tearDownNotification = UF, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const ZF = bF[LF];
        if (!ZF) throw console.error(`No QTE implementation registered for type: ${LF}`), new Error(`No QTE implementation registered for type: ${LF}`);
        this.implementation = new ZF(yF, (FF => {
          this.isCompleted = !0, this.resolveRequest(FF)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = VF.j.subscribe("QTEMouseState", (FF => {
          let {
            isDown: LF
          } = FF;
          this.isCompleted || this.implementation.handleMouseInput(LF)
        })), this.stopInputActions = (0, HF.k)((FF => {
          this.isCompleted || !AF.has(FF.action) && !(0, HF.g)(FF) || this.implementation.handleMouseInput(FF.down)
        })), this.tickSub = VF.j.subscribe("noaTick", (FF => {
          if (this.isCompleted) return;
          const LF = FF / 1e3;
          this.implementation.handleTick(LF)
        })), this.stopShellTicks = (0, uF.C)((() => {
          this.isCompleted || this.implementation.handleTick(pF.q / 1e3)
        }))
      }
      cleanup() {
        var FF, LF;
        this.mouseSub && (VF.j.unsubscribe(this.mouseSub), this.mouseSub = null), null === (FF = this.stopInputActions) || void 0 === FF || FF.call(this), this.stopInputActions = null, null === (LF = this.stopShellTicks) || void 0 === LF || LF.call(this), this.stopShellTicks = null, this.tickSub && (VF.j.unsubscribe(this.tickSub), this.tickSub = null)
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
    const JF = new EF.b,
      GF = new Map;
    let eF = null;
    const bF = {
      progressBar: class {
        constructor(FF, LF, yF) {
          var EF, VF, UF, ZF;
          this.resolveRequest = LF, this.tearDownNotification = yF, this.progress = 0, this.zV = void 0, this.BV = void 0, this.oV = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const pF = FF;
          this.zV = null !== (EF = pF.zV) && void 0 !== EF ? EF : .075, this.BV = null !== (VF = pF.BV) && void 0 !== VF ? VF : 1, this.progress = null !== (UF = pF.hV) && void 0 !== UF ? UF : 30, this.oV = null !== (ZF = pF.oV) && void 0 !== ZF && ZF, this.parameters = pF
        }
        handleMouseInput(FF) {
          FF && !this.isCompleted && (this.clickCount++, this.progress += this.BV, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.zV, this.oV && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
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
        constructor(FF, LF, yF) {
          var EF;
          this.resolveRequest = LF, this.tearDownNotification = yF, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = FF, this.timeWindowMs = null !== (EF = this.parameters.lV) && void 0 !== EF ? EF : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(FF) {
          if (!FF || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
        }
        getState() {
          const FF = Date.now() - this.startTime,
            LF = Math.max(0, this.timeWindowMs - FF);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: LF,
              lV: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(FF, LF, yF) {
          var EF;
          this.resolveRequest = LF, this.tearDownNotification = yF, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const VF = FF;
          this.parameters = {
            ...VF,
            xV: UF.b.clamp(VF.xV, .05, 1)
          }, this.progress = null !== (EF = VF.hV) && void 0 !== EF ? EF : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(FF) {
          this.isMouseDown = FF
        }
        handleTick(FF) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(FF))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const FF = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += FF * this.parameters.TV * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const FF = UF.b.clamp(1 - .7 * this.parameters.iV, 0, 1.4);
          return Math.floor(60 * FF + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.dV : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = UF.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const FF = this.parameters.xV / 2,
            LF = FF,
            yF = 1 - FF;
          this.catchZonePosition <= LF ? (this.catchZonePosition = LF, this.catchZoneVelocity = 0) : this.catchZonePosition >= yF && (this.catchZonePosition = yF, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const FF = this.parameters.xV / 2;
          return this.moverPosition >= this.catchZonePosition - FF && this.moverPosition <= this.catchZonePosition + FF
        }
        updateProgress(FF) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.FU * FF : this.progress -= this.parameters.LU * FF, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.oV && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              xV: this.parameters.xV,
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
        constructor(FF, LF, yF) {
          var EF, VF, ZF, pF, uF;
          this.resolveRequest = LF, this.tearDownNotification = yF, this.startTime = void 0, this.speed = void 0, this.EU = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const HF = FF;
          this.parameters = {
            ...HF,
            speed: null !== (EF = HF.speed) && void 0 !== EF ? EF : .5,
            EU: UF.b.clamp(HF.EU, .05, 1),
            label: null !== (VF = HF.label) && void 0 !== VF ? VF : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (ZF = HF.icon) && void 0 !== ZF ? ZF : null,
            scale: null !== (pF = HF.scale) && void 0 !== pF ? pF : 1,
            rotation: null !== (uF = HF.rotation) && void 0 !== uF ? uF : 0
          }, this.speed = this.parameters.speed, this.EU = this.parameters.EU, this.startTime = Date.now()
        }
        handleMouseInput(FF) {
          if (FF) {
            this.updateMarkerPosition();
            const FF = Math.abs(this.markerPosition - .5) <= this.EU / 2;
            this.complete(FF)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const FF = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = FF <= .5 ? 2 * FF : 2 - 2 * FF
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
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
        constructor(FF, LF, yF) {
          this.resolveRequest = LF, this.tearDownNotification = yF, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = FF, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(FF) {
          if (!FF || this.isCompleted) return;
          const LF = this.getOuterCircleProgress();
          if (LF <= this.parameters.pU && LF >= -this.parameters.pU) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.UU) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, ZF.J)(this.parameters.uU) && this.misses > this.parameters.uU ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.pU && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.ZU
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              UU: this.parameters.UU,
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

    function vF() {
      (0, NF.e)(pF.s.Qte, eF ? pF.s.Qte : 0), eF ? VF.j.Hr("qteStateUpdated", eF.getState()) : VF.j.Hr("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class QF {
      constructor(FF, LF) {
        this.resultPromise = FF, this.tearDownQTE = LF
      }
      static create(FF, LF, yF) {
        const EF = Promise.race([FF, LF]);
        return new QF(EF, yF)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class MF {
      static queueQTE(FF, LF, yF) {
        let EF, VF;
        const UF = new Promise((FF => {
            EF = FF
          })),
          ZF = new Promise((FF => {
            VF = () => {
              FF("qteTornDown")
            }
          })),
          pF = Promise.race([UF, ZF]).then((() => {})),
          uF = new rF(FF, LF, yF, VF, pF, EF);
        return GF.set(FF, uF), JF.enqueue(uF), eF || this.processNextQTE(), QF.create(UF, ZF, VF)
      }
      static async processNextQTE() {
        if (eF || JF.isEmpty()) return void(JF.isEmpty() && eF && (eF = null, vF()));
        const FF = await JF.dequeue();
        if (!GF.has(FF.id)) return void await this.processNextQTE();
        GF.delete(FF.id);
        const LF = new CF(FF.id, FF.type, FF.parameters, FF.resolveRequest, FF.onDonePromise, FF.tearDownNotification);
        eF = LF, vF();
        try {
          await LF.waitUntilDone()
        } catch (yF) {
          console.error("Error while waiting for QTE to resolve:", yF.stack)
        }
        eF === LF && (eF.cleanup(), eF = null, vF()), await this.processNextQTE()
      }
      static cancelQTE(FF) {
        if (eF && eF.id === FF) return eF.tearDown(), eF = null, vF(), void this.processNextQTE();
        const LF = GF.get(FF);
        LF && (GF.delete(FF), LF.tearDownNotification())
      }
      static getCurrentState() {
        return eF ? eF.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        eF && (eF.tearDown(), eF = null), GF.forEach(((FF, LF) => {
          this.cancelQTE(LF)
        })), JF.emptyQueue(), GF.clear(), vF()
      }
    }
  },
  7823: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      d: () => EF,
      h: () => UF,
      i: () => uF,
      j: () => ZF
    });
    const EF = ["sine", "triangle", "square", "sawtooth"],
      VF = 55,
      UF = {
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

    function ZF(FF) {
      return "string" !== typeof FF ? FF : Object.hasOwn(UF, FF) ? UF[FF] : null
    }

    function pF(FF, LF, yF) {
      return Math.min(yF, Math.max(LF, FF))
    }

    function uF(FF) {
      const LF = pF(FF.durationMs, 10, 500),
        yF = pF(FF.attackMs, 0, LF),
        {
          intonation: VF
        } = FF;
      return {
        waveform: EF.includes(FF.waveform) ? FF.waveform : "sine",
        pitchHz: pF(FF.pitchHz, 20, 4e3),
        glideSemitones: pF(FF.glideSemitones, -24, 24),
        durationMs: LF,
        attackMs: yF,
        releaseMs: pF(FF.releaseMs, 0, LF - yF),
        lowpassHz: null === FF.lowpassHz ? null : pF(FF.lowpassHz, 20, 2e4),
        volume: pF(FF.volume, 0, 2),
        intonation: {
          variationSemitones: pF(VF.variationSemitones, 0, 6),
          declineSemitones: pF(VF.declineSemitones, 0, 12),
          questionRiseSemitones: pF(VF.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: pF(VF.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: pF(FF.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
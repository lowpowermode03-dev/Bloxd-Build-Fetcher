export const id = 122;
export const ids = [122];
export const modules = {
  8711: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      d: () => bU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(1609),
      HU = aU(8716),
      sU = aU(2716),
      hU = aU(5093),
      DU = aU(8721),
      vU = aU(1455);
    const AU = new WeakMap;
    let nU = 0;

    function MU(UU) {
      let pU = AU.get(UU);
      return void 0 === pU && (pU = nU++, AU.set(UU, pU)), pU
    }

    function KU(UU) {
      let {
        piece: pU
      } = UU;
      return "space" === pU.kind ? (0, vU.jsx)(vU.Fragment, {
        children: pU.text
      }) : (0, vU.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${pU.delayMs}ms`
        },
        children: (0, vU.jsx)(HU.e, {
          text: "icon" === pU.kind ? `[[${pU.icon}]]` : pU.text
        })
      })
    }

    function VU(UU) {
      let {
        display: pU
      } = UU;
      const {
        selectedLanguage: aU
      } = (0, dU.J)(), EU = (0, XU.useMemo)((() => (0, DU.b)((0, DU.d)(pU).plan.pieces)), [pU, aU.code]);
      return (0, vU.jsxs)("div", {
        className: cU()("Dialogue", {
          DialogueAnimateIn: !1 !== pU.animateIn
        }),
        children: [pU.speakerName && (0, vU.jsx)(sU.c, {
          text: pU.speakerName,
          className: "DialogueSpeaker"
        }), (0, vU.jsx)("p", {
          className: "DialogueLine",
          children: EU.map(((UU, pU) => 1 === UU.length && "space" === UU[0].kind ? UU[0].text : (0, vU.jsx)("span", {
            className: "DialogueGlue",
            children: UU.map(((UU, pU) => (0, vU.jsx)(KU, {
              piece: UU
            }, pU)))
          }, pU)))
        })]
      })
    }
    const bU = (0, XU.memo)((function() {
      const UU = (0, hU.h)("dialogue");
      return (0, vU.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: UU && (0, vU.jsx)(VU, {
          display: UU
        }, MU(UU))
      })
    }))
  },
  8716: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU
    });
    var EU = aU(76),
      cU = aU(467),
      XU = aU(2926),
      dU = aU(1455);

    function HU(UU) {
      let {
        text: pU
      } = UU;
      const aU = [];
      let HU = "";
      return (0, cU.Fc)(pU).forEach(((UU, pU) => {
        if ("string" === typeof UU || !(0, XU.h)(UU.icon)) return void(HU += "string" === typeof UU ? UU : UU.icon);
        const cU = Math.max(0, HU.trimEnd().search(/\S{1,12}$/));
        aU.push((0, dU.jsxs)(EU.Fragment, {
          children: [HU.slice(0, cU), (0, dU.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [HU.slice(cU), (0, dU.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": UU.icon,
              children: (0, dU.jsx)(XU.d, {
                itemName: UU.icon,
                amount: 0
              })
            })]
          })]
        }, pU)), HU = ""
      })), aU.push(HU), (0, dU.jsx)(dU.Fragment, {
        children: aU
      })
    }
  },
  8652: (UU, pU, aU) => {
    aU.d(pU, {
      f: () => CU,
      d: () => bU
    });
    var EU = aU(76),
      cU = aU(2010),
      XU = aU(2716),
      dU = aU(8655),
      HU = aU(1455);
    const sU = (0, EU.memo)((function(UU) {
      let {
        initialParameters: pU
      } = UU;
      const aU = (0, EU.useRef)(null),
        cU = (0, EU.useRef)(null),
        sU = (0, EU.useRef)(0),
        hU = (0, EU.useRef)(null),
        DU = pU.description,
        vU = pU.ZX,
        {
          scale: AU,
          rotation: nU
        } = null !== pU && void 0 !== pU ? pU : {},
        MU = (0, dU.c)();
      return (0, EU.useEffect)((() => {
        const UU = MU.onFrame((() => {
          const UU = MU.getState();
          if (!UU.isActive || !aU.current || !cU.current) return;
          const pU = UU.state;
          if (aU.current.value = pU.progress, pU.clickCount > sU.current) {
            sU.current = pU.clickCount;
            const UU = cU.current;
            UU.classList.add("pulse"), hU.current = setTimeout((() => {
              UU.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(hU.current), UU()
        }
      }), [MU]), (0, HU.jsx)(HU.Fragment, {
        children: (0, HU.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== AU && {
              "--scale": AU
            },
            ...null !== nU && {
              "--rotation": `${nU}deg`
            }
          },
          children: [(0, HU.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: aU
          }), (0, HU.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: cU,
            children: (0, HU.jsx)(XU.c, {
              text: [{
                icon: vU
              }]
            })
          }), (0, HU.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, HU.jsx)(XU.c, {
              text: DU
            })
          })]
        })
      })
    }));
    var hU = aU(1423),
      DU = aU.n(hU);
    const vU = 2 * Math.PI * 90,
      AU = (0, EU.memo)((function(UU) {
        let {
          initialParameters: pU
        } = UU;
        const aU = (0, EU.useRef)(null),
          cU = (0, EU.useRef)(null),
          sU = (0, EU.useRef)(null),
          hU = pU.label,
          AU = pU.icon,
          nU = pU.BX,
          {
            scale: MU,
            rotation: KU,
            uX: VU
          } = null !== pU && void 0 !== pU ? pU : {},
          bU = (0, dU.c)();
        return (0, EU.useEffect)((() => {
          const UU = bU.onFrame((() => {
            var UU, pU;
            const EU = bU.getState();
            if (!EU.isActive || !cU.current) return;
            const XU = EU.state,
              dU = null !== (UU = XU.timeRemaining) && void 0 !== UU ? UU : 0,
              HU = null !== (pU = XU.zX) && void 0 !== pU ? pU : 1,
              hU = vU * (1 - dU / HU);
            cU.current.style.strokeDashoffset = `${hU}`, aU.current && (aU.current.style.opacity = dU > 0 ? "1" : "0"), sU.current && nU && (sU.current.textContent = `${(dU/1e3).toFixed(1)}s`)
          }));
          return () => {
            UU()
          }
        }), [bU, nU]), (0, HU.jsxs)("div", {
          className: "QTETimedClick",
          ref: aU,
          style: {
            ...null !== MU && {
              "--scale": MU
            },
            ...null !== KU && {
              "--rotation": `${KU}deg`
            }
          },
          children: [(0, HU.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, HU.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, HU.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, HU.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: vU,
                ref: cU
              })]
            }), (0, HU.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, HU.jsx)(XU.c, {
                text: [{
                  icon: AU
                }],
                className: DU()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: VU
                })
              })
            })]
          }), (0, HU.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, HU.jsx)(XU.c, {
              text: hU,
              className: "QTETimedClickLabelText"
            }), nU && (0, HU.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: sU
            })]
          })]
        })
      })),
      nU = (0, EU.memo)((function(UU) {
        let {
          initialParameters: pU
        } = UU;
        const aU = (0, EU.useRef)(null),
          cU = (0, EU.useRef)(null),
          sU = (0, EU.useRef)(null),
          hU = (0, EU.useRef)(!1),
          DU = pU.description,
          vU = null === pU || void 0 === pU ? void 0 : pU.icon,
          AU = (0, dU.c)();
        return (0, EU.useEffect)((() => {
          const UU = AU.onFrame((() => {
            const UU = AU.getState();
            if (!UU.isActive) return;
            const pU = UU.state;
            if (aU.current) {
              const UU = 100 * (pU.catchZonePosition - pU.NX / 2);
              aU.current.style.left = `${UU}%`, aU.current.style.width = 100 * pU.NX + "%", pU.isCatching !== hU.current && (hU.current = pU.isCatching, pU.isCatching ? aU.current.classList.add("catching") : aU.current.classList.remove("catching"))
            }
            cU.current && (cU.current.style.left = 100 * pU.moverPosition + "%"), sU.current && (sU.current.value = pU.progress)
          }));
          return () => {
            UU()
          }
        }), [AU]), (0, HU.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, HU.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, HU.jsx)(XU.c, {
              text: DU
            })
          }), (0, HU.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: sU
          }), (0, HU.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, HU.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: aU
            }), (0, HU.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: cU,
              children: (0, HU.jsx)("span", {
                children: vU && (0, HU.jsx)(XU.c, {
                  text: [{
                    icon: vU,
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
    var MU = aU(455);
    const KU = (0, EU.memo)((function(UU) {
        let {
          initialParameters: pU
        } = UU;
        const aU = (0, EU.useRef)(null),
          cU = pU.label,
          sU = pU.QX,
          {
            icon: hU,
            scale: DU,
            rotation: vU
          } = null !== pU && void 0 !== pU ? pU : {},
          AU = 100 * (.5 - sU / 2),
          nU = 100 * sU,
          KU = (0, dU.c)();
        return (0, EU.useEffect)((() => {
          const UU = KU.onFrame((() => {
            const UU = KU.getState();
            if (!UU.isActive || !aU.current) return;
            const pU = UU.state;
            aU.current.style.left = 100 * pU.markerPosition + "%"
          }));
          return () => {
            UU()
          }
        }), [KU]), (0, HU.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, MU.I)(DU) && {
              "--scale": DU
            },
            ...!(0, MU.I)(vU) && {
              "--rotation": `${vU}deg`
            }
          },
          children: [hU && (0, HU.jsx)(XU.c, {
            text: [{
              icon: hU
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, HU.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, HU.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${AU}%`,
                width: `${nU}%`
              }
            }), (0, HU.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: aU
            })]
          }), (0, HU.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, HU.jsx)(XU.c, {
              text: cU
            })
          })]
        })
      })),
      VU = (0, EU.memo)((function(UU) {
        let {
          initialParameters: pU
        } = UU;
        const aU = (0, EU.useRef)(null),
          [cU, sU] = (0, EU.useState)((() => new Array(pU.JX).fill("pending"))),
          [hU, DU] = (0, EU.useState)((() => {
            const UU = pU.oX;
            return (0, MU.I)(UU) || UU <= 0 ? [] : new Array(UU).fill("pending")
          })),
          vU = pU.label,
          {
            icon: AU
          } = pU,
          nU = (0, EU.useRef)(0),
          KU = (0, EU.useRef)(0),
          VU = (0, EU.useRef)([]),
          bU = (0, dU.c)();
        return (0, EU.useEffect)((() => {
          const UU = bU.onFrame((() => {
            const UU = bU.getState();
            if (!UU.isActive || !aU.current) return;
            const pU = UU.state,
              EU = 30 + 60 * pU.outerCircleProgress;
            if (aU.current.setAttribute("r", String(EU)), !0 === pU.lastClickResult && pU.successes > nU.current) {
              aU.current.classList.remove("QTERhythmClickOuterCircle--miss"), aU.current.classList.add("QTERhythmClickOuterCircle--hit");
              const UU = setTimeout((() => {
                var UU;
                null === (UU = aU.current) || void 0 === UU || UU.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              VU.current.push(UU)
            } else if (!1 === pU.lastClickResult && pU.misses > KU.current) {
              aU.current.classList.remove("QTERhythmClickOuterCircle--hit"), aU.current.classList.add("QTERhythmClickOuterCircle--miss");
              const UU = setTimeout((() => {
                var UU;
                null === (UU = aU.current) || void 0 === UU || UU.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              VU.current.push(UU)
            }
            pU.successes === nU.current && pU.misses === KU.current || (nU.current = pU.successes, KU.current = pU.misses, sU((UU => {
              const aU = [...UU];
              for (let EU = 0; EU < pU.JX; EU++) aU[EU] = EU < pU.successes ? "success" : "pending";
              return aU
            })), DU((UU => {
              if (0 === UU.length) return UU;
              const aU = [...UU];
              for (let EU = 0; EU < aU.length; EU++) aU[EU] = EU < pU.misses ? "miss" : "pending";
              return aU
            })))
          }));
          return () => {
            UU();
            for (const UU of VU.current) clearTimeout(UU);
            VU.current = []
          }
        }), [bU]), (0, HU.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, HU.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: cU.map(((UU, pU) => (0, HU.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === UU ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, pU)))
          }), (0, HU.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, HU.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, HU.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, HU.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: aU
              })]
            }), AU && (0, HU.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, HU.jsx)(XU.c, {
                text: [{
                  icon: AU
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), hU.length > 0 && (0, HU.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: hU.map(((UU, pU) => (0, HU.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === UU ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, pU)))
          }), (0, HU.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, HU.jsx)(XU.c, {
              text: vU
            })
          })]
        })
      }));

    function bU(UU) {
      let {
        qte: pU
      } = UU;
      switch (pU.type) {
        case "progressBar":
          return (0, HU.jsx)(sU, {
            initialParameters: pU.parameters
          });
        case "timedClick":
          return (0, HU.jsx)(AU, {
            initialParameters: pU.parameters
          });
        case "gravityBar":
          return (0, HU.jsx)(nU, {
            initialParameters: pU.parameters
          });
        case "precisionBar":
          return (0, HU.jsx)(KU, {
            initialParameters: pU.parameters
          });
        case "rhythmClick":
          return (0, HU.jsx)(VU, {
            initialParameters: pU.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const CU = (0, EU.memo)((function() {
      const [UU, pU] = (0, EU.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, cU.c)("qteStateUpdated", (UU => {
        pU(UU)
      })), UU.isActive && UU.type ? (0, HU.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, HU.jsx)(bU, {
          qte: UU
        })
      }) : null
    }))
  },
  8655: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      c: () => sU
    });
    var EU = aU(76),
      cU = aU(1715),
      XU = aU(8658);
    const dU = {
        getState: () => XU.e.getCurrentState(),
        onFrame: cU.ob
      },
      HU = (0, EU.createContext)(dU);

    function sU() {
      return (0, EU.useContext)(HU)
    }
  },
  8721: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => YU,
      d: () => uU
    });
    var EU = aU(8728),
      cU = aU(467);
    const XU = 120,
      dU = 260,
      HU = 1.15,
      sU = 1.2,
      hU = 2,
      DU = 1.08,
      vU = .8,
      AU = .95,
      nU = 8,
      MU = "[\"')\\]\u300d\u300f\uff09]*",
      KU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${MU}$`),
      VU = new RegExp(`[?\uff1f]${MU}$`),
      bU = new RegExp(`[!\uff01]${MU}$`),
      CU = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      rU = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      TU = new RegExp(`[${rU}]`),
      fU = new RegExp(`[${rU}]|[^${rU}]+`, "g"),
      WU = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function qU(UU) {
      let pU = 2166136261;
      for (let aU = 0; aU < UU.length; aU++) pU ^= UU.charCodeAt(aU), pU = Math.imul(pU, 16777619);
      return (pU >>> 0) / 4294967295 * 2 - 1
    }

    function lU(UU) {
      var pU;
      if (TU.test(UU)) return 1;
      const aU = UU.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        EU = aU.replace(/[^0-9]/g, "");
      if (EU.length > 0 && !/\p{L}/u.test(aU)) return Math.min(EU.length, 4);
      const cU = null !== (pU = aU.match(WU)) && void 0 !== pU ? pU : [];
      if (0 === cU.length) {
        var XU, dU;
        const UU = null !== (XU = null === (dU = aU.match(/\p{L}/gu)) || void 0 === dU ? void 0 : dU.length) && void 0 !== XU ? XU : 0;
        return 0 === UU ? 0 : Math.min(Math.max(1, Math.round(UU / 2.5)), nU)
      }
      const HU = aU.replace(/[^\p{L}]/gu, ""),
        sU = cU.length > 1 && "e" === cU.at(-1) && HU.endsWith("e") && !HU.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(UU.replace(/[^\p{L}]/gu, ""));
      return Math.min(cU.length - (sU ? 1 : 0), nU)
    }

    function RU(UU) {
      return UU.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function FU(UU) {
      const pU = UU.replace(/[^\p{L}]/gu, "");
      return pU.length >= 2 && pU === pU.toUpperCase() && pU !== pU.toLowerCase()
    }

    function PU(UU) {
      const pU = [];
      for (const EU of (0, cU.Fc)(UU))
        if ("string" === typeof EU)
          for (const UU of EU.split(/(\s+)/)) {
            if ("" === UU) continue;
            if (/^\s+$/.test(UU)) {
              pU.push({
                kind: "space",
                text: UU
              });
              continue
            }
            if (!TU.test(UU)) {
              pU.push({
                kind: "word",
                text: UU,
                delayMs: 0
              });
              continue
            }
            let EU = !0;
            for (const cU of null !== (aU = UU.match(fU)) && void 0 !== aU ? aU : []) {
              var aU;
              const UU = pU.at(-1);
              EU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || TU.test(cU) || /[\p{L}\p{N}]/u.test(cU) ? (EU || pU.push({
                kind: "space",
                text: "\u200b"
              }), pU.push({
                kind: "word",
                text: cU,
                delayMs: 0
              }), EU = !1) : UU.text += cU
            }
          } else pU.push({
            kind: "icon",
            text: EU.icon,
            delayMs: 0
          });
      return pU
    }

    function IU(UU, pU) {
      var aU;
      const cU = pU && (0, EU.k)(pU),
        nU = null !== (aU = null === cU || void 0 === cU ? void 0 : cU.syllableMs) && void 0 !== aU ? aU : EU.e,
        MU = PU(UU),
        rU = [];
      let TU = [];
      for (const EU of MU) "space" !== EU.kind && (TU.push(EU), KU.test(EU.text) && (rU.push(TU), TU = []));
      rU.push(TU);
      const fU = [];
      let WU = 0;
      for (const EU of rU) {
        var IU, ZU;
        const UU = null !== (IU = null === (ZU = EU.at(-1)) || void 0 === ZU ? void 0 : ZU.text) && void 0 !== IU ? IU : "",
          pU = VU.test(UU),
          aU = bU.test(UU),
          MU = EU.map((UU => "word" === UU.kind ? lU(UU.text) : 1)),
          rU = MU.findLastIndex((UU => UU > 0));
        for (const [VU, bU] of EU.entries()) {
          const UU = "word" === bU.kind,
            EU = MU[VU];
          bU.delayMs = WU;
          for (let XU = 0; cU && XU < EU; XU++) {
            const {
              intonation: dU
            } = cU;
            let MU = rU > 0 ? -dU.declineSemitones * (VU / rU) : 0;
            MU += qU(`${RU(bU.text)}|${XU}`) * dU.variationSemitones;
            const KU = Math.min(1, dU.variationSemitones);
            let CU = cU.glideSemitones,
              TU = 1;
            aU && (MU += dU.exclaimLiftSemitones, TU *= HU), pU && VU === rU && (MU += dU.questionRiseSemitones * (EU > 1 ? .5 + .5 * XU / (EU - 1) : 1), XU === EU - 1 && (CU = Math.abs(CU) + dU.questionRiseSemitones / 2)), UU && FU(bU.text) && (MU += hU * KU, TU *= sU), EU > 1 && 0 === XU && (MU += vU * KU, TU *= DU), fU.push({
              atMs: WU + XU * nU,
              semitones: MU,
              glideSemitones: CU,
              durationMs: XU < EU - 1 ? Math.min(cU.durationMs, nU * AU) : cU.durationMs,
              level: TU
            })
          }
          WU += EU * nU + (KU.test(bU.text) ? dU : CU.test(bU.text) ? XU : 0)
        }
      }
      return {
        pieces: MU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
          kind: "icon",
          icon: UU.text,
          delayMs: UU.delayMs
        } : {
          kind: "word",
          text: UU.text,
          delayMs: UU.delayMs
        })),
        blips: fU
      }
    }
    var ZU = aU(1609),
      xU = aU(1628),
      zU = aU(2766);

    function BU(UU) {
      if ("string" === typeof UU) return UU;
      const pU = xU.f.get().getCurrentLanguageCode();
      return (0, ZU.A)(pU, UU.translationKey, (0, ZU.w)(UU.params, zU.c.shown))
    }

    function uU(UU) {
      const pU = void 0 === UU.voice ? null : (0, EU.m)(UU.voice),
        aU = pU && (0, EU.k)(pU);
      return {
        plan: IU(BU(UU.line), aU),
        synth: aU
      }
    }

    function YU(UU) {
      const pU = [];
      let aU = [];
      for (const [cU, XU] of UU.entries()) {
        var EU;
        "space" === XU.kind && (" " !== XU.text || "icon" !== (null === (EU = UU[cU + 1]) || void 0 === EU ? void 0 : EU.kind)) ? (aU.length > 0 && pU.push(aU), pU.push([XU]), aU = []) : aU.push(XU)
      }
      return aU.length > 0 && pU.push(aU), pU
    }
  },
  8658: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => TU,
      i: () => bU
    });
    var EU = aU(1824),
      cU = aU(31);
    var XU = aU(153);
    var dU = aU(455);
    var HU = aU(5061),
      sU = aU(8660),
      hU = aU(8678),
      DU = aU(8477);
    class vU {
      constructor(UU, pU, aU, EU, cU, XU) {
        this.id = UU, this.type = pU, this.parameters = aU, this.tearDownNotification = EU, this.onDonePromise = cU, this.resolveRequest = XU
      }
    }
    const AU = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class nU {
      constructor(UU, pU, aU, EU, cU, XU) {
        this.id = UU, this.type = pU, this.parameters = aU, this.resolveRequest = EU, this.onDonePromise = cU, this.tearDownNotification = XU, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const dU = bU[pU];
        if (!dU) throw console.error(`No QTE implementation registered for type: ${pU}`), new Error(`No QTE implementation registered for type: ${pU}`);
        this.implementation = new dU(aU, (UU => {
          this.isCompleted = !0, this.resolveRequest(UU)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = cU.n.subscribe("QTEMouseState", (UU => {
          let {
            isDown: pU
          } = UU;
          this.isCompleted || this.implementation.handleMouseInput(pU)
        })), this.stopInputActions = (0, hU.i)((UU => {
          this.isCompleted || !AU.has(UU.action) && !(0, hU.f)(UU) || this.implementation.handleMouseInput(UU.down)
        })), this.tickSub = cU.n.subscribe("noaTick", (UU => {
          if (this.isCompleted) return;
          const pU = UU / 1e3;
          this.implementation.handleTick(pU)
        })), this.stopShellTicks = (0, sU.C)((() => {
          this.isCompleted || this.implementation.handleTick(HU.o / 1e3)
        }))
      }
      cleanup() {
        var UU, pU;
        this.mouseSub && (cU.n.unsubscribe(this.mouseSub), this.mouseSub = null), null === (UU = this.stopInputActions) || void 0 === UU || UU.call(this), this.stopInputActions = null, null === (pU = this.stopShellTicks) || void 0 === pU || pU.call(this), this.stopShellTicks = null, this.tickSub && (cU.n.unsubscribe(this.tickSub), this.tickSub = null)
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
    const MU = new EU.d,
      KU = new Map;
    let VU = null;
    const bU = {
      progressBar: class {
        constructor(UU, pU, aU) {
          var EU, cU, XU, dU;
          this.resolveRequest = pU, this.tearDownNotification = aU, this.progress = 0, this.FX = void 0, this.PX = void 0, this.IX = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const HU = UU;
          this.FX = null !== (EU = HU.FX) && void 0 !== EU ? EU : .075, this.PX = null !== (cU = HU.PX) && void 0 !== cU ? cU : 1, this.progress = null !== (XU = HU.RX) && void 0 !== XU ? XU : 30, this.IX = null !== (dU = HU.IX) && void 0 !== dU && dU, this.parameters = HU
        }
        handleMouseInput(UU) {
          UU && !this.isCompleted && (this.clickCount++, this.progress += this.PX, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.FX, this.IX && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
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
        constructor(UU, pU, aU) {
          var EU;
          this.resolveRequest = pU, this.tearDownNotification = aU, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = UU, this.timeWindowMs = null !== (EU = this.parameters.zX) && void 0 !== EU ? EU : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(UU) {
          if (!UU || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          const UU = Date.now() - this.startTime,
            pU = Math.max(0, this.timeWindowMs - UU);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: pU,
              zX: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(UU, pU, aU) {
          var EU;
          this.resolveRequest = pU, this.tearDownNotification = aU, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const cU = UU;
          this.parameters = {
            ...cU,
            NX: XU.e.clamp(cU.NX, .05, 1)
          }, this.progress = null !== (EU = cU.RX) && void 0 !== EU ? EU : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(UU) {
          this.isMouseDown = UU
        }
        handleTick(UU) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(UU))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const UU = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += UU * this.parameters.LX * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const UU = XU.e.clamp(1 - .7 * this.parameters.GX, 0, 1.4);
          return Math.floor(60 * UU + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.SX : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = XU.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const UU = this.parameters.NX / 2,
            pU = UU,
            aU = 1 - UU;
          this.catchZonePosition <= pU ? (this.catchZonePosition = pU, this.catchZoneVelocity = 0) : this.catchZonePosition >= aU && (this.catchZonePosition = aU, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const UU = this.parameters.NX / 2;
          return this.moverPosition >= this.catchZonePosition - UU && this.moverPosition <= this.catchZonePosition + UU
        }
        updateProgress(UU) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.iX * UU : this.progress -= this.parameters.jX * UU, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.IX && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              NX: this.parameters.NX,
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
        constructor(UU, pU, aU) {
          var EU, cU, dU, HU, sU;
          this.resolveRequest = pU, this.tearDownNotification = aU, this.startTime = void 0, this.speed = void 0, this.QX = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const hU = UU;
          this.parameters = {
            ...hU,
            speed: null !== (EU = hU.speed) && void 0 !== EU ? EU : .5,
            QX: XU.e.clamp(hU.QX, .05, 1),
            label: null !== (cU = hU.label) && void 0 !== cU ? cU : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (dU = hU.icon) && void 0 !== dU ? dU : null,
            scale: null !== (HU = hU.scale) && void 0 !== HU ? HU : 1,
            rotation: null !== (sU = hU.rotation) && void 0 !== sU ? sU : 0
          }, this.speed = this.parameters.speed, this.QX = this.parameters.QX, this.startTime = Date.now()
        }
        handleMouseInput(UU) {
          if (UU) {
            this.updateMarkerPosition();
            const UU = Math.abs(this.markerPosition - .5) <= this.QX / 2;
            this.complete(UU)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const UU = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = UU <= .5 ? 2 * UU : 2 - 2 * UU
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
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
        constructor(UU, pU, aU) {
          this.resolveRequest = pU, this.tearDownNotification = aU, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = UU, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(UU) {
          if (!UU || this.isCompleted) return;
          const pU = this.getOuterCircleProgress();
          if (pU <= this.parameters.kX && pU >= -this.parameters.kX) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.JX) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, dU.I)(this.parameters.oX) && this.misses > this.parameters.oX ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.kX && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.yX
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              JX: this.parameters.JX,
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

    function CU() {
      (0, DU.i)(HU.s.Qte, VU ? HU.s.Qte : 0), VU ? cU.n.Ov("qteStateUpdated", VU.getState()) : cU.n.Ov("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class rU {
      constructor(UU, pU) {
        this.resultPromise = UU, this.tearDownQTE = pU
      }
      static create(UU, pU, aU) {
        const EU = Promise.race([UU, pU]);
        return new rU(EU, aU)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class TU {
      static queueQTE(UU, pU, aU) {
        let EU, cU;
        const XU = new Promise((UU => {
            EU = UU
          })),
          dU = new Promise((UU => {
            cU = () => {
              UU("qteTornDown")
            }
          })),
          HU = Promise.race([XU, dU]).then((() => {})),
          sU = new vU(UU, pU, aU, cU, HU, EU);
        return KU.set(UU, sU), MU.enqueue(sU), VU || this.processNextQTE(), rU.create(XU, dU, cU)
      }
      static async processNextQTE() {
        if (VU || MU.isEmpty()) return void(MU.isEmpty() && VU && (VU = null, CU()));
        const UU = await MU.dequeue();
        if (!KU.has(UU.id)) return void await this.processNextQTE();
        KU.delete(UU.id);
        const pU = new nU(UU.id, UU.type, UU.parameters, UU.resolveRequest, UU.onDonePromise, UU.tearDownNotification);
        VU = pU, CU();
        try {
          await pU.waitUntilDone()
        } catch (aU) {
          console.error("Error while waiting for QTE to resolve:", aU.stack)
        }
        VU === pU && (VU.cleanup(), VU = null, CU()), await this.processNextQTE()
      }
      static cancelQTE(UU) {
        if (VU && VU.id === UU) return VU.tearDown(), VU = null, CU(), void this.processNextQTE();
        const pU = KU.get(UU);
        pU && (KU.delete(UU), pU.tearDownNotification())
      }
      static getCurrentState() {
        return VU ? VU.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        VU && (VU.tearDown(), VU = null), KU.forEach(((UU, pU) => {
          this.cancelQTE(pU)
        })), MU.emptyQueue(), KU.clear(), CU()
      }
    }
  },
  8728: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      i: () => EU,
      j: () => XU,
      k: () => sU,
      m: () => dU
    });
    const EU = ["sine", "triangle", "square", "sawtooth"],
      cU = 55,
      XU = {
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

    function dU(UU) {
      return "string" !== typeof UU ? UU : Object.hasOwn(XU, UU) ? XU[UU] : null
    }

    function HU(UU, pU, aU) {
      return Math.min(aU, Math.max(pU, UU))
    }

    function sU(UU) {
      const pU = HU(UU.durationMs, 10, 500),
        aU = HU(UU.attackMs, 0, pU),
        {
          intonation: cU
        } = UU;
      return {
        waveform: EU.includes(UU.waveform) ? UU.waveform : "sine",
        pitchHz: HU(UU.pitchHz, 20, 4e3),
        glideSemitones: HU(UU.glideSemitones, -24, 24),
        durationMs: pU,
        attackMs: aU,
        releaseMs: HU(UU.releaseMs, 0, pU - aU),
        lowpassHz: null === UU.lowpassHz ? null : HU(UU.lowpassHz, 20, 2e4),
        volume: HU(UU.volume, 0, 2),
        intonation: {
          variationSemitones: HU(cU.variationSemitones, 0, 6),
          declineSemitones: HU(cU.declineSemitones, 0, 12),
          questionRiseSemitones: HU(cU.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: HU(cU.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: HU(UU.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
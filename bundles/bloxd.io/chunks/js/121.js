export const id = 121;
export const ids = [121];
export const modules = {
  8683: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => RK,
      g: () => cK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(1496),
      VK = iK(8685),
      rK = iK(2713),
      QK = iK(4996),
      WK = iK(8691),
      UK = iK(1368);
    const vK = new WeakMap;
    let sK = 0;

    function jK(KK) {
      let wK = vK.get(KK);
      return void 0 === wK && (wK = sK++, vK.set(KK, wK)), wK
    }

    function tK(KK) {
      let {
        piece: wK
      } = KK;
      return "space" === wK.kind ? (0, UK.jsx)(UK.Fragment, {
        children: wK.text
      }) : (0, UK.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${wK.delayMs}ms`
        },
        children: (0, UK.jsx)(VK.b, {
          text: "icon" === wK.kind ? `[[${wK.icon}]]` : wK.text
        })
      })
    }

    function RK(KK) {
      let {
        display: wK
      } = KK;
      const {
        selectedLanguage: iK
      } = (0, XK.C)(), pK = (0, AK.useMemo)((() => (0, WK.d)((0, WK.f)(wK).plan.pieces)), [wK, iK.code]);
      return (0, UK.jsxs)("div", {
        className: aK()("Dialogue", {
          DialogueAnimateIn: !1 !== wK.animateIn
        }),
        children: [wK.speakerName && (0, UK.jsx)(rK.b, {
          text: wK.speakerName,
          className: "DialogueSpeaker"
        }), (0, UK.jsx)("p", {
          className: "DialogueLine",
          children: pK.map(((KK, wK) => 1 === KK.length && "space" === KK[0].kind ? KK[0].text : (0, UK.jsx)("span", {
            className: "DialogueGlue",
            children: KK.map(((KK, wK) => (0, UK.jsx)(tK, {
              piece: KK
            }, wK)))
          }, wK)))
        })]
      })
    }
    const cK = (0, AK.memo)((function() {
      const KK = (0, QK.h)("dialogue");
      return (0, UK.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: KK && (0, UK.jsx)(RK, {
          display: KK
        }, jK(KK))
      })
    }))
  },
  8685: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK
    });
    var pK = iK(59),
      aK = iK(438),
      AK = iK(2908),
      XK = iK(1368);

    function VK(KK) {
      let {
        text: wK
      } = KK;
      const iK = [];
      let VK = "";
      return (0, aK.Nc)(wK).forEach(((KK, wK) => {
        if ("string" === typeof KK || !(0, AK.h)(KK.icon)) return void(VK += "string" === typeof KK ? KK : KK.icon);
        const aK = Math.max(0, VK.trimEnd().search(/\S{1,12}$/));
        iK.push((0, XK.jsxs)(pK.Fragment, {
          children: [VK.slice(0, aK), (0, XK.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [VK.slice(aK), (0, XK.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": KK.icon,
              children: (0, XK.jsx)(AK.e, {
                itemName: KK.icon,
                amount: 0
              })
            })]
          })]
        }, wK)), VK = ""
      })), iK.push(VK), (0, XK.jsx)(XK.Fragment, {
        children: iK
      })
    }
  },
  8611: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => PK,
      b: () => cK
    });
    var pK = iK(59),
      aK = iK(1966),
      AK = iK(2713),
      XK = iK(8614),
      VK = iK(1368);
    const rK = (0, pK.memo)((function(KK) {
      let {
        initialParameters: wK
      } = KK;
      const iK = (0, pK.useRef)(null),
        aK = (0, pK.useRef)(null),
        rK = (0, pK.useRef)(0),
        QK = (0, pK.useRef)(null),
        WK = wK.description,
        UK = wK.Ha,
        {
          scale: vK,
          rotation: sK
        } = null !== wK && void 0 !== wK ? wK : {},
        jK = (0, XK.d)();
      return (0, pK.useEffect)((() => {
        const KK = jK.onFrame((() => {
          const KK = jK.getState();
          if (!KK.isActive || !iK.current || !aK.current) return;
          const wK = KK.state;
          if (iK.current.value = wK.progress, wK.clickCount > rK.current) {
            rK.current = wK.clickCount;
            const KK = aK.current;
            KK.classList.add("pulse"), QK.current = setTimeout((() => {
              KK.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(QK.current), KK()
        }
      }), [jK]), (0, VK.jsx)(VK.Fragment, {
        children: (0, VK.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== vK && {
              "--scale": vK
            },
            ...null !== sK && {
              "--rotation": `${sK}deg`
            }
          },
          children: [(0, VK.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: iK
          }), (0, VK.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: aK,
            children: (0, VK.jsx)(AK.b, {
              text: [{
                icon: UK
              }]
            })
          }), (0, VK.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, VK.jsx)(AK.b, {
              text: WK
            })
          })]
        })
      })
    }));
    var QK = iK(1340),
      WK = iK.n(QK);
    const UK = 2 * Math.PI * 90,
      vK = (0, pK.memo)((function(KK) {
        let {
          initialParameters: wK
        } = KK;
        const iK = (0, pK.useRef)(null),
          aK = (0, pK.useRef)(null),
          rK = (0, pK.useRef)(null),
          QK = wK.label,
          vK = wK.icon,
          sK = wK.ba,
          {
            scale: jK,
            rotation: tK,
            Ca: RK
          } = null !== wK && void 0 !== wK ? wK : {},
          cK = (0, XK.d)();
        return (0, pK.useEffect)((() => {
          const KK = cK.onFrame((() => {
            var KK, wK;
            const pK = cK.getState();
            if (!pK.isActive || !aK.current) return;
            const AK = pK.state,
              XK = null !== (KK = AK.timeRemaining) && void 0 !== KK ? KK : 0,
              VK = null !== (wK = AK.Na) && void 0 !== wK ? wK : 1,
              QK = UK * (1 - XK / VK);
            aK.current.style.strokeDashoffset = `${QK}`, iK.current && (iK.current.style.opacity = XK > 0 ? "1" : "0"), rK.current && sK && (rK.current.textContent = `${(XK/1e3).toFixed(1)}s`)
          }));
          return () => {
            KK()
          }
        }), [cK, sK]), (0, VK.jsxs)("div", {
          className: "QTETimedClick",
          ref: iK,
          style: {
            ...null !== jK && {
              "--scale": jK
            },
            ...null !== tK && {
              "--rotation": `${tK}deg`
            }
          },
          children: [(0, VK.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, VK.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, VK.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, VK.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: UK,
                ref: aK
              })]
            }), (0, VK.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, VK.jsx)(AK.b, {
                text: [{
                  icon: vK
                }],
                className: WK()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: RK
                })
              })
            })]
          }), (0, VK.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, VK.jsx)(AK.b, {
              text: QK,
              className: "QTETimedClickLabelText"
            }), sK && (0, VK.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: rK
            })]
          })]
        })
      })),
      sK = (0, pK.memo)((function(KK) {
        let {
          initialParameters: wK
        } = KK;
        const iK = (0, pK.useRef)(null),
          aK = (0, pK.useRef)(null),
          rK = (0, pK.useRef)(null),
          QK = (0, pK.useRef)(!1),
          WK = wK.description,
          UK = null === wK || void 0 === wK ? void 0 : wK.icon,
          vK = (0, XK.d)();
        return (0, pK.useEffect)((() => {
          const KK = vK.onFrame((() => {
            const KK = vK.getState();
            if (!KK.isActive) return;
            const wK = KK.state;
            if (iK.current) {
              const KK = 100 * (wK.catchZonePosition - wK.Ja / 2);
              iK.current.style.left = `${KK}%`, iK.current.style.width = 100 * wK.Ja + "%", wK.isCatching !== QK.current && (QK.current = wK.isCatching, wK.isCatching ? iK.current.classList.add("catching") : iK.current.classList.remove("catching"))
            }
            aK.current && (aK.current.style.left = 100 * wK.moverPosition + "%"), rK.current && (rK.current.value = wK.progress)
          }));
          return () => {
            KK()
          }
        }), [vK]), (0, VK.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, VK.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, VK.jsx)(AK.b, {
              text: WK
            })
          }), (0, VK.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: rK
          }), (0, VK.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, VK.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: iK
            }), (0, VK.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: aK,
              children: (0, VK.jsx)("span", {
                children: UK && (0, VK.jsx)(AK.b, {
                  text: [{
                    icon: UK,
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
    var jK = iK(430);
    const tK = (0, pK.memo)((function(KK) {
        let {
          initialParameters: wK
        } = KK;
        const iK = (0, pK.useRef)(null),
          aK = wK.label,
          rK = wK.Fa,
          {
            icon: QK,
            scale: WK,
            rotation: UK
          } = null !== wK && void 0 !== wK ? wK : {},
          vK = 100 * (.5 - rK / 2),
          sK = 100 * rK,
          tK = (0, XK.d)();
        return (0, pK.useEffect)((() => {
          const KK = tK.onFrame((() => {
            const KK = tK.getState();
            if (!KK.isActive || !iK.current) return;
            const wK = KK.state;
            iK.current.style.left = 100 * wK.markerPosition + "%"
          }));
          return () => {
            KK()
          }
        }), [tK]), (0, VK.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, jK.K)(WK) && {
              "--scale": WK
            },
            ...!(0, jK.K)(UK) && {
              "--rotation": `${UK}deg`
            }
          },
          children: [QK && (0, VK.jsx)(AK.b, {
            text: [{
              icon: QK
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, VK.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, VK.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${vK}%`,
                width: `${sK}%`
              }
            }), (0, VK.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: iK
            })]
          }), (0, VK.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, VK.jsx)(AK.b, {
              text: aK
            })
          })]
        })
      })),
      RK = (0, pK.memo)((function(KK) {
        let {
          initialParameters: wK
        } = KK;
        const iK = (0, pK.useRef)(null),
          [aK, rK] = (0, pK.useState)((() => new Array(wK.ya).fill("pending"))),
          [QK, WK] = (0, pK.useState)((() => {
            const KK = wK.ma;
            return (0, jK.K)(KK) || KK <= 0 ? [] : new Array(KK).fill("pending")
          })),
          UK = wK.label,
          {
            icon: vK
          } = wK,
          sK = (0, pK.useRef)(0),
          tK = (0, pK.useRef)(0),
          RK = (0, pK.useRef)([]),
          cK = (0, XK.d)();
        return (0, pK.useEffect)((() => {
          const KK = cK.onFrame((() => {
            const KK = cK.getState();
            if (!KK.isActive || !iK.current) return;
            const wK = KK.state,
              pK = 30 + 60 * wK.outerCircleProgress;
            if (iK.current.setAttribute("r", String(pK)), !0 === wK.lastClickResult && wK.successes > sK.current) {
              iK.current.classList.remove("QTERhythmClickOuterCircle--miss"), iK.current.classList.add("QTERhythmClickOuterCircle--hit");
              const KK = setTimeout((() => {
                var KK;
                null === (KK = iK.current) || void 0 === KK || KK.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              RK.current.push(KK)
            } else if (!1 === wK.lastClickResult && wK.misses > tK.current) {
              iK.current.classList.remove("QTERhythmClickOuterCircle--hit"), iK.current.classList.add("QTERhythmClickOuterCircle--miss");
              const KK = setTimeout((() => {
                var KK;
                null === (KK = iK.current) || void 0 === KK || KK.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              RK.current.push(KK)
            }
            wK.successes === sK.current && wK.misses === tK.current || (sK.current = wK.successes, tK.current = wK.misses, rK((KK => {
              const iK = [...KK];
              for (let pK = 0; pK < wK.ya; pK++) iK[pK] = pK < wK.successes ? "success" : "pending";
              return iK
            })), WK((KK => {
              if (0 === KK.length) return KK;
              const iK = [...KK];
              for (let pK = 0; pK < iK.length; pK++) iK[pK] = pK < wK.misses ? "miss" : "pending";
              return iK
            })))
          }));
          return () => {
            KK();
            for (const KK of RK.current) clearTimeout(KK);
            RK.current = []
          }
        }), [cK]), (0, VK.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, VK.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: aK.map(((KK, wK) => (0, VK.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === KK ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, wK)))
          }), (0, VK.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, VK.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, VK.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, VK.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: iK
              })]
            }), vK && (0, VK.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, VK.jsx)(AK.b, {
                text: [{
                  icon: vK
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), QK.length > 0 && (0, VK.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: QK.map(((KK, wK) => (0, VK.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === KK ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, wK)))
          }), (0, VK.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, VK.jsx)(AK.b, {
              text: UK
            })
          })]
        })
      }));

    function cK(KK) {
      let {
        qte: wK
      } = KK;
      switch (wK.type) {
        case "progressBar":
          return (0, VK.jsx)(rK, {
            initialParameters: wK.parameters
          });
        case "timedClick":
          return (0, VK.jsx)(vK, {
            initialParameters: wK.parameters
          });
        case "gravityBar":
          return (0, VK.jsx)(sK, {
            initialParameters: wK.parameters
          });
        case "precisionBar":
          return (0, VK.jsx)(tK, {
            initialParameters: wK.parameters
          });
        case "rhythmClick":
          return (0, VK.jsx)(RK, {
            initialParameters: wK.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const PK = (0, pK.memo)((function() {
      const [KK, wK] = (0, pK.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, aK.f)("qteStateUpdated", (KK => {
        wK(KK)
      })), KK.isActive && KK.type ? (0, VK.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, VK.jsx)(cK, {
          qte: KK
        })
      }) : null
    }))
  },
  8614: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      d: () => rK
    });
    var pK = iK(59),
      aK = iK(1616),
      AK = iK(8622);
    const XK = {
        getState: () => AK.e.getCurrentState(),
        onFrame: aK.eb
      },
      VK = (0, pK.createContext)(XK);

    function rK() {
      return (0, pK.useContext)(VK)
    }
  },
  8691: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => OK,
      f: () => MK
    });
    var pK = iK(8694),
      aK = iK(438);
    const AK = 120,
      XK = 260,
      VK = 1.15,
      rK = 1.2,
      QK = 2,
      WK = 1.08,
      UK = .8,
      vK = .95,
      sK = 8,
      jK = "[\"')\\]\u300d\u300f\uff09]*",
      tK = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${jK}$`),
      RK = new RegExp(`[?\uff1f]${jK}$`),
      cK = new RegExp(`[!\uff01]${jK}$`),
      PK = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      uK = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      YK = new RegExp(`[${uK}]`),
      qK = new RegExp(`[${uK}]|[^${uK}]+`, "g"),
      gK = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function IK(KK) {
      let wK = 2166136261;
      for (let iK = 0; iK < KK.length; iK++) wK ^= KK.charCodeAt(iK), wK = Math.imul(wK, 16777619);
      return (wK >>> 0) / 4294967295 * 2 - 1
    }

    function LK(KK) {
      var wK;
      if (YK.test(KK)) return 1;
      const iK = KK.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        pK = iK.replace(/[^0-9]/g, "");
      if (pK.length > 0 && !/\p{L}/u.test(iK)) return Math.min(pK.length, 4);
      const aK = null !== (wK = iK.match(gK)) && void 0 !== wK ? wK : [];
      if (0 === aK.length) {
        var AK, XK;
        const KK = null !== (AK = null === (XK = iK.match(/\p{L}/gu)) || void 0 === XK ? void 0 : XK.length) && void 0 !== AK ? AK : 0;
        return 0 === KK ? 0 : Math.min(Math.max(1, Math.round(KK / 2.5)), sK)
      }
      const VK = iK.replace(/[^\p{L}]/gu, ""),
        rK = aK.length > 1 && "e" === aK.at(-1) && VK.endsWith("e") && !VK.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(KK.replace(/[^\p{L}]/gu, ""));
      return Math.min(aK.length - (rK ? 1 : 0), sK)
    }

    function HK(KK) {
      return KK.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function hK(KK) {
      const wK = KK.replace(/[^\p{L}]/gu, "");
      return wK.length >= 2 && wK === wK.toUpperCase() && wK !== wK.toLowerCase()
    }

    function NK(KK, wK) {
      var iK;
      const sK = wK && (0, pK.m)(wK),
        jK = null !== (iK = null === sK || void 0 === sK ? void 0 : sK.syllableMs) && void 0 !== iK ? iK : pK.e,
        uK = function(KK) {
          const wK = [];
          for (const pK of (0, aK.Nc)(KK))
            if ("string" === typeof pK)
              for (const KK of pK.split(/(\s+)/)) {
                if ("" === KK) continue;
                if (/^\s+$/.test(KK)) {
                  wK.push({
                    kind: "space",
                    text: KK
                  });
                  continue
                }
                if (!YK.test(KK)) {
                  wK.push({
                    kind: "word",
                    text: KK,
                    delayMs: 0
                  });
                  continue
                }
                let pK = !0;
                for (const aK of null !== (iK = KK.match(qK)) && void 0 !== iK ? iK : []) {
                  var iK;
                  const KK = wK.at(-1);
                  pK || "word" !== (null === KK || void 0 === KK ? void 0 : KK.kind) || YK.test(aK) || /[\p{L}\p{N}]/u.test(aK) ? (pK || wK.push({
                    kind: "space",
                    text: "\u200b"
                  }), wK.push({
                    kind: "word",
                    text: aK,
                    delayMs: 0
                  }), pK = !1) : KK.text += aK
                }
              } else wK.push({
                kind: "icon",
                text: pK.icon,
                delayMs: 0
              });
          return wK
        }(KK),
        gK = [];
      let NK = [];
      for (const pK of uK) "space" !== pK.kind && (NK.push(pK), tK.test(pK.text) && (gK.push(NK), NK = []));
      gK.push(NK);
      const bK = [];
      let CK = 0;
      for (const pK of gK) {
        var DK, JK;
        const KK = null !== (DK = null === (JK = pK.at(-1)) || void 0 === JK ? void 0 : JK.text) && void 0 !== DK ? DK : "",
          wK = RK.test(KK),
          iK = cK.test(KK),
          aK = pK.map((KK => "word" === KK.kind ? LK(KK.text) : 1)),
          uK = aK.findLastIndex((KK => KK > 0));
        for (const [RK, cK] of pK.entries()) {
          const KK = "word" === cK.kind,
            pK = aK[RK];
          cK.delayMs = CK;
          for (let aK = 0; sK && aK < pK; aK++) {
            const {
              intonation: AK
            } = sK;
            let XK = uK > 0 ? -AK.declineSemitones * (RK / uK) : 0;
            XK += IK(`${HK(cK.text)}|${aK}`) * AK.variationSemitones;
            const tK = Math.min(1, AK.variationSemitones);
            let PK = sK.glideSemitones,
              YK = 1;
            iK && (XK += AK.exclaimLiftSemitones, YK *= VK), wK && RK === uK && (XK += AK.questionRiseSemitones * (pK > 1 ? .5 + .5 * aK / (pK - 1) : 1), aK === pK - 1 && (PK = Math.abs(PK) + AK.questionRiseSemitones / 2)), KK && hK(cK.text) && (XK += QK * tK, YK *= rK), pK > 1 && 0 === aK && (XK += UK * tK, YK *= WK), bK.push({
              atMs: CK + aK * jK,
              semitones: XK,
              glideSemitones: PK,
              durationMs: aK < pK - 1 ? Math.min(sK.durationMs, jK * vK) : sK.durationMs,
              level: YK
            })
          }
          CK += pK * jK + (tK.test(cK.text) ? XK : PK.test(cK.text) ? AK : 0)
        }
      }
      return {
        pieces: uK.map((KK => "space" === KK.kind ? KK : "icon" === KK.kind ? {
          kind: "icon",
          icon: KK.text,
          delayMs: KK.delayMs
        } : {
          kind: "word",
          text: KK.text,
          delayMs: KK.delayMs
        })),
        blips: bK
      }
    }
    var bK = iK(1496),
      CK = iK(1538),
      DK = iK(2745);

    function JK(KK) {
      if ("string" === typeof KK) return KK;
      const wK = CK.g.get().getCurrentLanguageCode();
      return (0, bK.t)(wK, KK.translationKey, (0, bK.p)(KK.params, DK.b.shown))
    }

    function MK(KK) {
      const wK = void 0 === KK.voice ? null : (0, pK.q)(KK.voice),
        iK = wK && (0, pK.m)(wK);
      return {
        plan: NK(JK(KK.line), iK),
        synth: iK
      }
    }

    function OK(KK) {
      const wK = [];
      let iK = [];
      for (const [aK, AK] of KK.entries()) {
        var pK;
        "space" === AK.kind && (" " !== AK.text || "icon" !== (null === (pK = KK[aK + 1]) || void 0 === pK ? void 0 : pK.kind)) ? (iK.length > 0 && wK.push(iK), wK.push([AK]), iK = []) : iK.push(AK)
      }
      return iK.length > 0 && wK.push(iK), wK
    }
  },
  8622: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => YK,
      g: () => cK
    });
    var pK = iK(1765),
      aK = iK(29);
    var AK = iK(146);
    var XK = iK(430);
    var VK = iK(4964),
      rK = iK(8627),
      QK = iK(8654),
      WK = iK(8414);
    class UK {
      constructor(KK, wK, iK, pK, aK, AK) {
        this.id = KK, this.type = wK, this.parameters = iK, this.tearDownNotification = pK, this.onDonePromise = aK, this.resolveRequest = AK
      }
    }
    const vK = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class sK {
      constructor(KK, wK, iK, pK, aK, AK) {
        this.id = KK, this.type = wK, this.parameters = iK, this.resolveRequest = pK, this.onDonePromise = aK, this.tearDownNotification = AK, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const XK = cK[wK];
        if (!XK) throw console.error(`No QTE implementation registered for type: ${wK}`), new Error(`No QTE implementation registered for type: ${wK}`);
        this.implementation = new XK(iK, (KK => {
          this.isCompleted = !0, this.resolveRequest(KK)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = aK.m.subscribe("QTEMouseState", (KK => {
          let {
            isDown: wK
          } = KK;
          this.isCompleted || this.implementation.handleMouseInput(wK)
        })), this.stopInputActions = (0, QK.i)((KK => {
          this.isCompleted || !vK.has(KK.action) && !(0, QK.e)(KK) || this.implementation.handleMouseInput(KK.down)
        })), this.tickSub = aK.m.subscribe("noaTick", (KK => {
          if (this.isCompleted) return;
          const wK = KK / 1e3;
          this.implementation.handleTick(wK)
        })), this.stopShellTicks = (0, rK.r)((() => {
          this.isCompleted || this.implementation.handleTick(VK.s / 1e3)
        }))
      }
      cleanup() {
        var KK, wK;
        this.mouseSub && (aK.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (KK = this.stopInputActions) || void 0 === KK || KK.call(this), this.stopInputActions = null, null === (wK = this.stopShellTicks) || void 0 === wK || wK.call(this), this.stopShellTicks = null, this.tickSub && (aK.m.unsubscribe(this.tickSub), this.tickSub = null)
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
    const jK = new pK.e,
      tK = new Map;
    let RK = null;
    const cK = {
      progressBar: class {
        constructor(KK, wK, iK) {
          var pK, aK, AK, XK;
          this.resolveRequest = wK, this.tearDownNotification = iK, this.progress = 0, this.ga = void 0, this.Ia = void 0, this.La = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const VK = KK;
          this.ga = null !== (pK = VK.ga) && void 0 !== pK ? pK : .075, this.Ia = null !== (aK = VK.Ia) && void 0 !== aK ? aK : 1, this.progress = null !== (AK = VK.qa) && void 0 !== AK ? AK : 30, this.La = null !== (XK = VK.La) && void 0 !== XK && XK, this.parameters = VK
        }
        handleMouseInput(KK) {
          KK && !this.isCompleted && (this.clickCount++, this.progress += this.Ia, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.ga, this.La && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(KK) {
          this.isCompleted = !0, this.resolveRequest(KK)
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
        constructor(KK, wK, iK) {
          var pK;
          this.resolveRequest = wK, this.tearDownNotification = iK, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = KK, this.timeWindowMs = null !== (pK = this.parameters.Na) && void 0 !== pK ? pK : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(KK) {
          if (!KK || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(KK) {
          this.isCompleted = !0, this.resolveRequest(KK)
        }
        getState() {
          const KK = Date.now() - this.startTime,
            wK = Math.max(0, this.timeWindowMs - KK);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: wK,
              Na: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(KK, wK, iK) {
          var pK;
          this.resolveRequest = wK, this.tearDownNotification = iK, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const aK = KK;
          this.parameters = {
            ...aK,
            Ja: AK.b.clamp(aK.Ja, .05, 1)
          }, this.progress = null !== (pK = aK.qa) && void 0 !== pK ? pK : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(KK) {
          this.isMouseDown = KK
        }
        handleTick(KK) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(KK))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const KK = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += KK * this.parameters.Ma * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const KK = AK.b.clamp(1 - .7 * this.parameters.Oa, 0, 1.4);
          return Math.floor(60 * KK + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.da : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = AK.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const KK = this.parameters.Ja / 2,
            wK = KK,
            iK = 1 - KK;
          this.catchZonePosition <= wK ? (this.catchZonePosition = wK, this.catchZoneVelocity = 0) : this.catchZonePosition >= iK && (this.catchZonePosition = iK, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const KK = this.parameters.Ja / 2;
          return this.moverPosition >= this.catchZonePosition - KK && this.moverPosition <= this.catchZonePosition + KK
        }
        updateProgress(KK) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.fa * KK : this.progress -= this.parameters.ea * KK, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.La && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(KK) {
          this.isCompleted = !0, this.resolveRequest(KK)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Ja: this.parameters.Ja,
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
        constructor(KK, wK, iK) {
          var pK, aK, XK, VK, rK;
          this.resolveRequest = wK, this.tearDownNotification = iK, this.startTime = void 0, this.speed = void 0, this.Fa = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const QK = KK;
          this.parameters = {
            ...QK,
            speed: null !== (pK = QK.speed) && void 0 !== pK ? pK : .5,
            Fa: AK.b.clamp(QK.Fa, .05, 1),
            label: null !== (aK = QK.label) && void 0 !== aK ? aK : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (XK = QK.icon) && void 0 !== XK ? XK : null,
            scale: null !== (VK = QK.scale) && void 0 !== VK ? VK : 1,
            rotation: null !== (rK = QK.rotation) && void 0 !== rK ? rK : 0
          }, this.speed = this.parameters.speed, this.Fa = this.parameters.Fa, this.startTime = Date.now()
        }
        handleMouseInput(KK) {
          if (KK) {
            this.updateMarkerPosition();
            const KK = Math.abs(this.markerPosition - .5) <= this.Fa / 2;
            this.complete(KK)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const KK = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = KK <= .5 ? 2 * KK : 2 - 2 * KK
        }
        complete(KK) {
          this.isCompleted = !0, this.resolveRequest(KK)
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
        constructor(KK, wK, iK) {
          this.resolveRequest = wK, this.tearDownNotification = iK, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = KK, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(KK) {
          if (!KK || this.isCompleted) return;
          const wK = this.getOuterCircleProgress();
          if (wK <= this.parameters.Sa && wK >= -this.parameters.Sa) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.ya) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, XK.K)(this.parameters.ma) && this.misses > this.parameters.ma ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Sa && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.za
        }
        complete(KK) {
          this.isCompleted = !0, this.resolveRequest(KK)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              ya: this.parameters.ya,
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

    function PK() {
      (0, WK.g)(VK.u.Qte, RK ? VK.u.Qte : 0), RK ? aK.m.OU("qteStateUpdated", RK.getState()) : aK.m.OU("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class uK {
      constructor(KK, wK) {
        this.resultPromise = KK, this.tearDownQTE = wK
      }
      static create(KK, wK, iK) {
        const pK = Promise.race([KK, wK]);
        return new uK(pK, iK)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class YK {
      static queueQTE(KK, wK, iK) {
        let pK, aK;
        const AK = new Promise((KK => {
            pK = KK
          })),
          XK = new Promise((KK => {
            aK = () => {
              KK("qteTornDown")
            }
          })),
          VK = Promise.race([AK, XK]).then((() => {})),
          rK = new UK(KK, wK, iK, aK, VK, pK);
        return tK.set(KK, rK), jK.enqueue(rK), RK || this.processNextQTE(), uK.create(AK, XK, aK)
      }
      static async processNextQTE() {
        if (RK || jK.isEmpty()) return void(jK.isEmpty() && RK && (RK = null, PK()));
        const KK = await jK.dequeue();
        if (!tK.has(KK.id)) return void await this.processNextQTE();
        tK.delete(KK.id);
        const wK = new sK(KK.id, KK.type, KK.parameters, KK.resolveRequest, KK.onDonePromise, KK.tearDownNotification);
        RK = wK, PK();
        try {
          await wK.waitUntilDone()
        } catch (iK) {
          console.error("Error while waiting for QTE to resolve:", iK.stack)
        }
        RK === wK && (RK.cleanup(), RK = null, PK()), await this.processNextQTE()
      }
      static cancelQTE(KK) {
        if (RK && RK.id === KK) return RK.tearDown(), RK = null, PK(), void this.processNextQTE();
        const wK = tK.get(KK);
        wK && (tK.delete(KK), wK.tearDownNotification())
      }
      static getCurrentState() {
        return RK ? RK.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        RK && (RK.tearDown(), RK = null), tK.forEach(((KK, wK) => {
          this.cancelQTE(wK)
        })), jK.emptyQueue(), tK.clear(), PK()
      }
    }
  },
  8694: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => pK,
      k: () => AK,
      m: () => rK,
      q: () => XK
    });
    const pK = ["sine", "triangle", "square", "sawtooth"],
      aK = 55,
      AK = {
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

    function XK(KK) {
      return "string" !== typeof KK ? KK : Object.hasOwn(AK, KK) ? AK[KK] : null
    }

    function VK(KK, wK, iK) {
      return Math.min(iK, Math.max(wK, KK))
    }

    function rK(KK) {
      const wK = VK(KK.durationMs, 10, 500),
        iK = VK(KK.attackMs, 0, wK),
        {
          intonation: aK
        } = KK;
      return {
        waveform: pK.includes(KK.waveform) ? KK.waveform : "sine",
        pitchHz: VK(KK.pitchHz, 20, 4e3),
        glideSemitones: VK(KK.glideSemitones, -24, 24),
        durationMs: wK,
        attackMs: iK,
        releaseMs: VK(KK.releaseMs, 0, wK - iK),
        lowpassHz: null === KK.lowpassHz ? null : VK(KK.lowpassHz, 20, 2e4),
        volume: VK(KK.volume, 0, 2),
        intonation: {
          variationSemitones: VK(aK.variationSemitones, 0, 6),
          declineSemitones: VK(aK.declineSemitones, 0, 12),
          questionRiseSemitones: VK(aK.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: VK(aK.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: VK(KK.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
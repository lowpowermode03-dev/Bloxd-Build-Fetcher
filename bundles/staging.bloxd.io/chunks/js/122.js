export const id = 122;
export const ids = [122];
export const modules = {
  8624: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => jD,
      e: () => VD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(1522),
      vD = aD(8630),
      nD = aD(2729),
      sD = aD(4967),
      ID = aD(8639),
      uD = aD(1435);
    const yD = new WeakMap;
    let SD = 0;

    function CD(DD) {
      let ED = yD.get(DD);
      return void 0 === ED && (ED = SD++, yD.set(DD, ED)), ED
    }

    function FD(DD) {
      let {
        piece: ED
      } = DD;
      return "space" === ED.kind ? (0, uD.jsx)(uD.Fragment, {
        children: ED.text
      }) : (0, uD.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${ED.delayMs}ms`
        },
        children: (0, uD.jsx)(vD.c, {
          text: "icon" === ED.kind ? `[[${ED.icon}]]` : ED.text
        })
      })
    }

    function jD(DD) {
      let {
        display: ED
      } = DD;
      const {
        selectedLanguage: aD
      } = (0, TD.H)(), cD = (0, kD.useMemo)((() => (0, ID.c)((0, ID.e)(ED).plan.pieces)), [ED, aD.code]);
      return (0, uD.jsxs)("div", {
        className: mD()("Dialogue", {
          DialogueAnimateIn: !1 !== ED.animateIn
        }),
        children: [ED.speakerName && (0, uD.jsx)(nD.c, {
          text: ED.speakerName,
          className: "DialogueSpeaker"
        }), (0, uD.jsx)("p", {
          className: "DialogueLine",
          children: cD.map(((DD, ED) => 1 === DD.length && "space" === DD[0].kind ? DD[0].text : (0, uD.jsx)("span", {
            className: "DialogueGlue",
            children: DD.map(((DD, ED) => (0, uD.jsx)(FD, {
              piece: DD
            }, ED)))
          }, ED)))
        })]
      })
    }
    const VD = (0, kD.memo)((function() {
      const DD = (0, sD.l)("dialogue");
      return (0, uD.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: DD && (0, uD.jsx)(jD, {
          display: DD
        }, CD(DD))
      })
    }))
  },
  8630: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD
    });
    var cD = aD(70),
      mD = aD(442),
      kD = aD(2915),
      TD = aD(1435);

    function vD(DD) {
      let {
        text: ED
      } = DD;
      const aD = [];
      let vD = "";
      return (0, mD.wc)(ED).forEach(((DD, ED) => {
        if ("string" === typeof DD || !(0, kD.g)(DD.icon)) return void(vD += "string" === typeof DD ? DD : DD.icon);
        const mD = Math.max(0, vD.trimEnd().search(/\S{1,12}$/));
        aD.push((0, TD.jsxs)(cD.Fragment, {
          children: [vD.slice(0, mD), (0, TD.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [vD.slice(mD), (0, TD.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": DD.icon,
              children: (0, TD.jsx)(kD.e, {
                itemName: DD.icon,
                amount: 0
              })
            })]
          })]
        }, ED)), vD = ""
      })), aD.push(vD), (0, TD.jsx)(TD.Fragment, {
        children: aD
      })
    }
  },
  8541: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => eD,
      c: () => VD
    });
    var cD = aD(70),
      mD = aD(2e3),
      kD = aD(2729),
      TD = aD(8548),
      vD = aD(1435);
    const nD = (0, cD.memo)((function(DD) {
      let {
        initialParameters: ED
      } = DD;
      const aD = (0, cD.useRef)(null),
        mD = (0, cD.useRef)(null),
        nD = (0, cD.useRef)(0),
        sD = (0, cD.useRef)(null),
        ID = ED.description,
        uD = ED.Uk,
        {
          scale: yD,
          rotation: SD
        } = null !== ED && void 0 !== ED ? ED : {},
        CD = (0, TD.e)();
      return (0, cD.useEffect)((() => {
        const DD = CD.onFrame((() => {
          const DD = CD.getState();
          if (!DD.isActive || !aD.current || !mD.current) return;
          const ED = DD.state;
          if (aD.current.value = ED.progress, ED.clickCount > nD.current) {
            nD.current = ED.clickCount;
            const DD = mD.current;
            DD.classList.add("pulse"), sD.current = setTimeout((() => {
              DD.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(sD.current), DD()
        }
      }), [CD]), (0, vD.jsx)(vD.Fragment, {
        children: (0, vD.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== yD && {
              "--scale": yD
            },
            ...null !== SD && {
              "--rotation": `${SD}deg`
            }
          },
          children: [(0, vD.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: aD
          }), (0, vD.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: mD,
            children: (0, vD.jsx)(kD.c, {
              text: [{
                icon: uD
              }]
            })
          }), (0, vD.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, vD.jsx)(kD.c, {
              text: ID
            })
          })]
        })
      })
    }));
    var sD = aD(1399),
      ID = aD.n(sD);
    const uD = 2 * Math.PI * 90,
      yD = (0, cD.memo)((function(DD) {
        let {
          initialParameters: ED
        } = DD;
        const aD = (0, cD.useRef)(null),
          mD = (0, cD.useRef)(null),
          nD = (0, cD.useRef)(null),
          sD = ED.label,
          yD = ED.icon,
          SD = ED.Zk,
          {
            scale: CD,
            rotation: FD,
            Ok: jD
          } = null !== ED && void 0 !== ED ? ED : {},
          VD = (0, TD.e)();
        return (0, cD.useEffect)((() => {
          const DD = VD.onFrame((() => {
            var DD, ED;
            const cD = VD.getState();
            if (!cD.isActive || !mD.current) return;
            const kD = cD.state,
              TD = null !== (DD = kD.timeRemaining) && void 0 !== DD ? DD : 0,
              vD = null !== (ED = kD.gk) && void 0 !== ED ? ED : 1,
              sD = uD * (1 - TD / vD);
            mD.current.style.strokeDashoffset = `${sD}`, aD.current && (aD.current.style.opacity = TD > 0 ? "1" : "0"), nD.current && SD && (nD.current.textContent = `${(TD/1e3).toFixed(1)}s`)
          }));
          return () => {
            DD()
          }
        }), [VD, SD]), (0, vD.jsxs)("div", {
          className: "QTETimedClick",
          ref: aD,
          style: {
            ...null !== CD && {
              "--scale": CD
            },
            ...null !== FD && {
              "--rotation": `${FD}deg`
            }
          },
          children: [(0, vD.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, vD.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, vD.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, vD.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: uD,
                ref: mD
              })]
            }), (0, vD.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, vD.jsx)(kD.c, {
                text: [{
                  icon: yD
                }],
                className: ID()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: jD
                })
              })
            })]
          }), (0, vD.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, vD.jsx)(kD.c, {
              text: sD,
              className: "QTETimedClickLabelText"
            }), SD && (0, vD.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: nD
            })]
          })]
        })
      })),
      SD = (0, cD.memo)((function(DD) {
        let {
          initialParameters: ED
        } = DD;
        const aD = (0, cD.useRef)(null),
          mD = (0, cD.useRef)(null),
          nD = (0, cD.useRef)(null),
          sD = (0, cD.useRef)(!1),
          ID = ED.description,
          uD = null === ED || void 0 === ED ? void 0 : ED.icon,
          yD = (0, TD.e)();
        return (0, cD.useEffect)((() => {
          const DD = yD.onFrame((() => {
            const DD = yD.getState();
            if (!DD.isActive) return;
            const ED = DD.state;
            if (aD.current) {
              const DD = 100 * (ED.catchZonePosition - ED.DT / 2);
              aD.current.style.left = `${DD}%`, aD.current.style.width = 100 * ED.DT + "%", ED.isCatching !== sD.current && (sD.current = ED.isCatching, ED.isCatching ? aD.current.classList.add("catching") : aD.current.classList.remove("catching"))
            }
            mD.current && (mD.current.style.left = 100 * ED.moverPosition + "%"), nD.current && (nD.current.value = ED.progress)
          }));
          return () => {
            DD()
          }
        }), [yD]), (0, vD.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, vD.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, vD.jsx)(kD.c, {
              text: ID
            })
          }), (0, vD.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: nD
          }), (0, vD.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, vD.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: aD
            }), (0, vD.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: mD,
              children: (0, vD.jsx)("span", {
                children: uD && (0, vD.jsx)(kD.c, {
                  text: [{
                    icon: uD,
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
    var CD = aD(433);
    const FD = (0, cD.memo)((function(DD) {
        let {
          initialParameters: ED
        } = DD;
        const aD = (0, cD.useRef)(null),
          mD = ED.label,
          nD = ED.vT,
          {
            icon: sD,
            scale: ID,
            rotation: uD
          } = null !== ED && void 0 !== ED ? ED : {},
          yD = 100 * (.5 - nD / 2),
          SD = 100 * nD,
          FD = (0, TD.e)();
        return (0, cD.useEffect)((() => {
          const DD = FD.onFrame((() => {
            const DD = FD.getState();
            if (!DD.isActive || !aD.current) return;
            const ED = DD.state;
            aD.current.style.left = 100 * ED.markerPosition + "%"
          }));
          return () => {
            DD()
          }
        }), [FD]), (0, vD.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, CD.L)(ID) && {
              "--scale": ID
            },
            ...!(0, CD.L)(uD) && {
              "--rotation": `${uD}deg`
            }
          },
          children: [sD && (0, vD.jsx)(kD.c, {
            text: [{
              icon: sD
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, vD.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, vD.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${yD}%`,
                width: `${SD}%`
              }
            }), (0, vD.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: aD
            })]
          }), (0, vD.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, vD.jsx)(kD.c, {
              text: mD
            })
          })]
        })
      })),
      jD = (0, cD.memo)((function(DD) {
        let {
          initialParameters: ED
        } = DD;
        const aD = (0, cD.useRef)(null),
          [mD, nD] = (0, cD.useState)((() => new Array(ED.sT).fill("pending"))),
          [sD, ID] = (0, cD.useState)((() => {
            const DD = ED.yT;
            return (0, CD.L)(DD) || DD <= 0 ? [] : new Array(DD).fill("pending")
          })),
          uD = ED.label,
          {
            icon: yD
          } = ED,
          SD = (0, cD.useRef)(0),
          FD = (0, cD.useRef)(0),
          jD = (0, cD.useRef)([]),
          VD = (0, TD.e)();
        return (0, cD.useEffect)((() => {
          const DD = VD.onFrame((() => {
            const DD = VD.getState();
            if (!DD.isActive || !aD.current) return;
            const ED = DD.state,
              cD = 30 + 60 * ED.outerCircleProgress;
            if (aD.current.setAttribute("r", String(cD)), !0 === ED.lastClickResult && ED.successes > SD.current) {
              aD.current.classList.remove("QTERhythmClickOuterCircle--miss"), aD.current.classList.add("QTERhythmClickOuterCircle--hit");
              const DD = setTimeout((() => {
                var DD;
                null === (DD = aD.current) || void 0 === DD || DD.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              jD.current.push(DD)
            } else if (!1 === ED.lastClickResult && ED.misses > FD.current) {
              aD.current.classList.remove("QTERhythmClickOuterCircle--hit"), aD.current.classList.add("QTERhythmClickOuterCircle--miss");
              const DD = setTimeout((() => {
                var DD;
                null === (DD = aD.current) || void 0 === DD || DD.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              jD.current.push(DD)
            }
            ED.successes === SD.current && ED.misses === FD.current || (SD.current = ED.successes, FD.current = ED.misses, nD((DD => {
              const aD = [...DD];
              for (let cD = 0; cD < ED.sT; cD++) aD[cD] = cD < ED.successes ? "success" : "pending";
              return aD
            })), ID((DD => {
              if (0 === DD.length) return DD;
              const aD = [...DD];
              for (let cD = 0; cD < aD.length; cD++) aD[cD] = cD < ED.misses ? "miss" : "pending";
              return aD
            })))
          }));
          return () => {
            DD();
            for (const DD of jD.current) clearTimeout(DD);
            jD.current = []
          }
        }), [VD]), (0, vD.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, vD.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: mD.map(((DD, ED) => (0, vD.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === DD ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, ED)))
          }), (0, vD.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, vD.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, vD.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, vD.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: aD
              })]
            }), yD && (0, vD.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, vD.jsx)(kD.c, {
                text: [{
                  icon: yD
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), sD.length > 0 && (0, vD.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: sD.map(((DD, ED) => (0, vD.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === DD ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, ED)))
          }), (0, vD.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, vD.jsx)(kD.c, {
              text: uD
            })
          })]
        })
      }));

    function VD(DD) {
      let {
        qte: ED
      } = DD;
      switch (ED.type) {
        case "progressBar":
          return (0, vD.jsx)(nD, {
            initialParameters: ED.parameters
          });
        case "timedClick":
          return (0, vD.jsx)(yD, {
            initialParameters: ED.parameters
          });
        case "gravityBar":
          return (0, vD.jsx)(SD, {
            initialParameters: ED.parameters
          });
        case "precisionBar":
          return (0, vD.jsx)(FD, {
            initialParameters: ED.parameters
          });
        case "rhythmClick":
          return (0, vD.jsx)(jD, {
            initialParameters: ED.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const eD = (0, cD.memo)((function() {
      const [DD, ED] = (0, cD.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, mD.e)("qteStateUpdated", (DD => {
        ED(DD)
      })), DD.isActive && DD.type ? (0, vD.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, vD.jsx)(VD, {
          qte: DD
        })
      }) : null
    }))
  },
  8548: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      e: () => nD
    });
    var cD = aD(70),
      mD = aD(1656),
      kD = aD(8550);
    const TD = {
        getState: () => kD.d.getCurrentState(),
        onFrame: mD.ob
      },
      vD = (0, cD.createContext)(TD);

    function nD() {
      return (0, cD.useContext)(vD)
    }
  },
  8639: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => BD,
      e: () => qD
    });
    var cD = aD(8643),
      mD = aD(442);
    const kD = 120,
      TD = 260,
      vD = 1.15,
      nD = 1.2,
      sD = 2,
      ID = 1.08,
      uD = .8,
      yD = .95,
      SD = 8,
      CD = "[\"')\\]\u300d\u300f\uff09]*",
      FD = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${CD}$`),
      jD = new RegExp(`[?\uff1f]${CD}$`),
      VD = new RegExp(`[!\uff01]${CD}$`),
      eD = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      bD = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      WD = new RegExp(`[${bD}]`),
      wD = new RegExp(`[${bD}]|[^${bD}]+`, "g"),
      MD = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function AD(DD) {
      let ED = 2166136261;
      for (let aD = 0; aD < DD.length; aD++) ED ^= DD.charCodeAt(aD), ED = Math.imul(ED, 16777619);
      return (ED >>> 0) / 4294967295 * 2 - 1
    }

    function PD(DD) {
      var ED;
      if (WD.test(DD)) return 1;
      const aD = DD.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        cD = aD.replace(/[^0-9]/g, "");
      if (cD.length > 0 && !/\p{L}/u.test(aD)) return Math.min(cD.length, 4);
      const mD = null !== (ED = aD.match(MD)) && void 0 !== ED ? ED : [];
      if (0 === mD.length) {
        var kD, TD;
        const DD = null !== (kD = null === (TD = aD.match(/\p{L}/gu)) || void 0 === TD ? void 0 : TD.length) && void 0 !== kD ? kD : 0;
        return 0 === DD ? 0 : Math.min(Math.max(1, Math.round(DD / 2.5)), SD)
      }
      const vD = aD.replace(/[^\p{L}]/gu, ""),
        nD = mD.length > 1 && "e" === mD.at(-1) && vD.endsWith("e") && !vD.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(DD.replace(/[^\p{L}]/gu, ""));
      return Math.min(mD.length - (nD ? 1 : 0), SD)
    }

    function ND(DD) {
      return DD.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function GD(DD) {
      const ED = DD.replace(/[^\p{L}]/gu, "");
      return ED.length >= 2 && ED === ED.toUpperCase() && ED !== ED.toLowerCase()
    }

    function tD(DD, ED) {
      var aD;
      const SD = ED && (0, cD.k)(ED),
        CD = null !== (aD = null === SD || void 0 === SD ? void 0 : SD.syllableMs) && void 0 !== aD ? aD : cD.b,
        bD = function(DD) {
          const ED = [];
          for (const cD of (0, mD.wc)(DD))
            if ("string" === typeof cD)
              for (const DD of cD.split(/(\s+)/)) {
                if ("" === DD) continue;
                if (/^\s+$/.test(DD)) {
                  ED.push({
                    kind: "space",
                    text: DD
                  });
                  continue
                }
                if (!WD.test(DD)) {
                  ED.push({
                    kind: "word",
                    text: DD,
                    delayMs: 0
                  });
                  continue
                }
                let cD = !0;
                for (const mD of null !== (aD = DD.match(wD)) && void 0 !== aD ? aD : []) {
                  var aD;
                  const DD = ED.at(-1);
                  cD || "word" !== (null === DD || void 0 === DD ? void 0 : DD.kind) || WD.test(mD) || /[\p{L}\p{N}]/u.test(mD) ? (cD || ED.push({
                    kind: "space",
                    text: "\u200b"
                  }), ED.push({
                    kind: "word",
                    text: mD,
                    delayMs: 0
                  }), cD = !1) : DD.text += mD
                }
              } else ED.push({
                kind: "icon",
                text: cD.icon,
                delayMs: 0
              });
          return ED
        }(DD),
        MD = [];
      let tD = [];
      for (const cD of bD) "space" !== cD.kind && (tD.push(cD), FD.test(cD.text) && (MD.push(tD), tD = []));
      MD.push(tD);
      const KD = [];
      let HD = 0;
      for (const cD of MD) {
        var QD, rD;
        const DD = null !== (QD = null === (rD = cD.at(-1)) || void 0 === rD ? void 0 : rD.text) && void 0 !== QD ? QD : "",
          ED = jD.test(DD),
          aD = VD.test(DD),
          mD = cD.map((DD => "word" === DD.kind ? PD(DD.text) : 1)),
          bD = mD.findLastIndex((DD => DD > 0));
        for (const [jD, VD] of cD.entries()) {
          const DD = "word" === VD.kind,
            cD = mD[jD];
          VD.delayMs = HD;
          for (let mD = 0; SD && mD < cD; mD++) {
            const {
              intonation: kD
            } = SD;
            let TD = bD > 0 ? -kD.declineSemitones * (jD / bD) : 0;
            TD += AD(`${ND(VD.text)}|${mD}`) * kD.variationSemitones;
            const FD = Math.min(1, kD.variationSemitones);
            let eD = SD.glideSemitones,
              WD = 1;
            aD && (TD += kD.exclaimLiftSemitones, WD *= vD), ED && jD === bD && (TD += kD.questionRiseSemitones * (cD > 1 ? .5 + .5 * mD / (cD - 1) : 1), mD === cD - 1 && (eD = Math.abs(eD) + kD.questionRiseSemitones / 2)), DD && GD(VD.text) && (TD += sD * FD, WD *= nD), cD > 1 && 0 === mD && (TD += uD * FD, WD *= ID), KD.push({
              atMs: HD + mD * CD,
              semitones: TD,
              glideSemitones: eD,
              durationMs: mD < cD - 1 ? Math.min(SD.durationMs, CD * yD) : SD.durationMs,
              level: WD
            })
          }
          HD += cD * CD + (FD.test(VD.text) ? TD : eD.test(VD.text) ? kD : 0)
        }
      }
      return {
        pieces: bD.map((DD => "space" === DD.kind ? DD : "icon" === DD.kind ? {
          kind: "icon",
          icon: DD.text,
          delayMs: DD.delayMs
        } : {
          kind: "word",
          text: DD.text,
          delayMs: DD.delayMs
        })),
        blips: KD
      }
    }
    var KD = aD(1522),
      HD = aD(1559),
      QD = aD(2775);

    function rD(DD) {
      if ("string" === typeof DD) return DD;
      const ED = HD.g.get().getCurrentLanguageCode();
      return (0, KD.u)(ED, DD.translationKey, (0, KD.r)(DD.params, QD.d.shown))
    }

    function qD(DD) {
      const ED = void 0 === DD.voice ? null : (0, cD.n)(DD.voice),
        aD = ED && (0, cD.k)(ED);
      return {
        plan: tD(rD(DD.line), aD),
        synth: aD
      }
    }

    function BD(DD) {
      const ED = [];
      let aD = [];
      for (const [mD, kD] of DD.entries()) {
        var cD;
        "space" === kD.kind && (" " !== kD.text || "icon" !== (null === (cD = DD[mD + 1]) || void 0 === cD ? void 0 : cD.kind)) ? (aD.length > 0 && ED.push(aD), ED.push([kD]), aD = []) : aD.push(kD)
      }
      return aD.length > 0 && ED.push(aD), ED
    }
  },
  8550: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => WD,
      f: () => VD
    });
    var cD = aD(1796),
      mD = aD(28);
    var kD = aD(148);
    var TD = aD(433);
    var vD = aD(4936),
      nD = aD(8559),
      sD = aD(8582),
      ID = aD(8351);
    class uD {
      constructor(DD, ED, aD, cD, mD, kD) {
        this.id = DD, this.type = ED, this.parameters = aD, this.tearDownNotification = cD, this.onDonePromise = mD, this.resolveRequest = kD
      }
    }
    const yD = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class SD {
      constructor(DD, ED, aD, cD, mD, kD) {
        this.id = DD, this.type = ED, this.parameters = aD, this.resolveRequest = cD, this.onDonePromise = mD, this.tearDownNotification = kD, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const TD = VD[ED];
        if (!TD) throw console.error(`No QTE implementation registered for type: ${ED}`), new Error(`No QTE implementation registered for type: ${ED}`);
        this.implementation = new TD(aD, (DD => {
          this.isCompleted = !0, this.resolveRequest(DD)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = mD.l.subscribe("QTEMouseState", (DD => {
          let {
            isDown: ED
          } = DD;
          this.isCompleted || this.implementation.handleMouseInput(ED)
        })), this.stopInputActions = (0, sD.h)((DD => {
          this.isCompleted || !yD.has(DD.action) && !(0, sD.f)(DD) || this.implementation.handleMouseInput(DD.down)
        })), this.tickSub = mD.l.subscribe("noaTick", (DD => {
          if (this.isCompleted) return;
          const ED = DD / 1e3;
          this.implementation.handleTick(ED)
        })), this.stopShellTicks = (0, nD.A)((() => {
          this.isCompleted || this.implementation.handleTick(vD.q / 1e3)
        }))
      }
      cleanup() {
        var DD, ED;
        this.mouseSub && (mD.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (DD = this.stopInputActions) || void 0 === DD || DD.call(this), this.stopInputActions = null, null === (ED = this.stopShellTicks) || void 0 === ED || ED.call(this), this.stopShellTicks = null, this.tickSub && (mD.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const CD = new cD.d,
      FD = new Map;
    let jD = null;
    const VD = {
      progressBar: class {
        constructor(DD, ED, aD) {
          var cD, mD, kD, TD;
          this.resolveRequest = ED, this.tearDownNotification = aD, this.progress = 0, this.lk = void 0, this.hk = void 0, this.Yk = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const vD = DD;
          this.lk = null !== (cD = vD.lk) && void 0 !== cD ? cD : .075, this.hk = null !== (mD = vD.hk) && void 0 !== mD ? mD : 1, this.progress = null !== (kD = vD.fk) && void 0 !== kD ? kD : 30, this.Yk = null !== (TD = vD.Yk) && void 0 !== TD && TD, this.parameters = vD
        }
        handleMouseInput(DD) {
          DD && !this.isCompleted && (this.clickCount++, this.progress += this.hk, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.lk, this.Yk && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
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
        constructor(DD, ED, aD) {
          var cD;
          this.resolveRequest = ED, this.tearDownNotification = aD, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = DD, this.timeWindowMs = null !== (cD = this.parameters.gk) && void 0 !== cD ? cD : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(DD) {
          if (!DD || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          const DD = Date.now() - this.startTime,
            ED = Math.max(0, this.timeWindowMs - DD);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: ED,
              gk: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(DD, ED, aD) {
          var cD;
          this.resolveRequest = ED, this.tearDownNotification = aD, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const mD = DD;
          this.parameters = {
            ...mD,
            DT: kD.c.clamp(mD.DT, .05, 1)
          }, this.progress = null !== (cD = mD.fk) && void 0 !== cD ? cD : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(DD) {
          this.isMouseDown = DD
        }
        handleTick(DD) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(DD))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const DD = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += DD * this.parameters.ET * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const DD = kD.c.clamp(1 - .7 * this.parameters.aT, 0, 1.4);
          return Math.floor(60 * DD + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.cT : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = kD.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const DD = this.parameters.DT / 2,
            ED = DD,
            aD = 1 - DD;
          this.catchZonePosition <= ED ? (this.catchZonePosition = ED, this.catchZoneVelocity = 0) : this.catchZonePosition >= aD && (this.catchZonePosition = aD, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const DD = this.parameters.DT / 2;
          return this.moverPosition >= this.catchZonePosition - DD && this.moverPosition <= this.catchZonePosition + DD
        }
        updateProgress(DD) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.mT * DD : this.progress -= this.parameters.kT * DD, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Yk && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              DT: this.parameters.DT,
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
        constructor(DD, ED, aD) {
          var cD, mD, TD, vD, nD;
          this.resolveRequest = ED, this.tearDownNotification = aD, this.startTime = void 0, this.speed = void 0, this.vT = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const sD = DD;
          this.parameters = {
            ...sD,
            speed: null !== (cD = sD.speed) && void 0 !== cD ? cD : .5,
            vT: kD.c.clamp(sD.vT, .05, 1),
            label: null !== (mD = sD.label) && void 0 !== mD ? mD : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (TD = sD.icon) && void 0 !== TD ? TD : null,
            scale: null !== (vD = sD.scale) && void 0 !== vD ? vD : 1,
            rotation: null !== (nD = sD.rotation) && void 0 !== nD ? nD : 0
          }, this.speed = this.parameters.speed, this.vT = this.parameters.vT, this.startTime = Date.now()
        }
        handleMouseInput(DD) {
          if (DD) {
            this.updateMarkerPosition();
            const DD = Math.abs(this.markerPosition - .5) <= this.vT / 2;
            this.complete(DD)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const DD = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = DD <= .5 ? 2 * DD : 2 - 2 * DD
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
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
        constructor(DD, ED, aD) {
          this.resolveRequest = ED, this.tearDownNotification = aD, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = DD, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(DD) {
          if (!DD || this.isCompleted) return;
          const ED = this.getOuterCircleProgress();
          if (ED <= this.parameters.uT && ED >= -this.parameters.uT) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.sT) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, TD.L)(this.parameters.yT) && this.misses > this.parameters.yT ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.uT && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.IT
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              sT: this.parameters.sT,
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

    function eD() {
      (0, ID.l)(vD.x.Qte, jD ? vD.x.Qte : 0), jD ? mD.l.Ou("qteStateUpdated", jD.getState()) : mD.l.Ou("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class bD {
      constructor(DD, ED) {
        this.resultPromise = DD, this.tearDownQTE = ED
      }
      static create(DD, ED, aD) {
        const cD = Promise.race([DD, ED]);
        return new bD(cD, aD)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class WD {
      static queueQTE(DD, ED, aD) {
        let cD, mD;
        const kD = new Promise((DD => {
            cD = DD
          })),
          TD = new Promise((DD => {
            mD = () => {
              DD("qteTornDown")
            }
          })),
          vD = Promise.race([kD, TD]).then((() => {})),
          nD = new uD(DD, ED, aD, mD, vD, cD);
        return FD.set(DD, nD), CD.enqueue(nD), jD || this.processNextQTE(), bD.create(kD, TD, mD)
      }
      static async processNextQTE() {
        if (jD || CD.isEmpty()) return void(CD.isEmpty() && jD && (jD = null, eD()));
        const DD = await CD.dequeue();
        if (!FD.has(DD.id)) return void await this.processNextQTE();
        FD.delete(DD.id);
        const ED = new SD(DD.id, DD.type, DD.parameters, DD.resolveRequest, DD.onDonePromise, DD.tearDownNotification);
        jD = ED, eD();
        try {
          await ED.waitUntilDone()
        } catch (aD) {
          console.error("Error while waiting for QTE to resolve:", aD.stack)
        }
        jD === ED && (jD.cleanup(), jD = null, eD()), await this.processNextQTE()
      }
      static cancelQTE(DD) {
        if (jD && jD.id === DD) return jD.tearDown(), jD = null, eD(), void this.processNextQTE();
        const ED = FD.get(DD);
        ED && (FD.delete(DD), ED.tearDownNotification())
      }
      static getCurrentState() {
        return jD ? jD.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        jD && (jD.tearDown(), jD = null), FD.forEach(((DD, ED) => {
          this.cancelQTE(ED)
        })), CD.emptyQueue(), FD.clear(), eD()
      }
    }
  },
  8643: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      d: () => cD,
      h: () => kD,
      k: () => nD,
      n: () => TD
    });
    const cD = ["sine", "triangle", "square", "sawtooth"],
      mD = 55,
      kD = {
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

    function TD(DD) {
      return "string" !== typeof DD ? DD : Object.hasOwn(kD, DD) ? kD[DD] : null
    }

    function vD(DD, ED, aD) {
      return Math.min(aD, Math.max(ED, DD))
    }

    function nD(DD) {
      const ED = vD(DD.durationMs, 10, 500),
        aD = vD(DD.attackMs, 0, ED),
        {
          intonation: mD
        } = DD;
      return {
        waveform: cD.includes(DD.waveform) ? DD.waveform : "sine",
        pitchHz: vD(DD.pitchHz, 20, 4e3),
        glideSemitones: vD(DD.glideSemitones, -24, 24),
        durationMs: ED,
        attackMs: aD,
        releaseMs: vD(DD.releaseMs, 0, ED - aD),
        lowpassHz: null === DD.lowpassHz ? null : vD(DD.lowpassHz, 20, 2e4),
        volume: vD(DD.volume, 0, 2),
        intonation: {
          variationSemitones: vD(mD.variationSemitones, 0, 6),
          declineSemitones: vD(mD.declineSemitones, 0, 12),
          questionRiseSemitones: vD(mD.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: vD(mD.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: vD(DD.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
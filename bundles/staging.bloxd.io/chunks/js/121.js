export const id = 121;
export const ids = [121];
export const modules = {
  8620: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => lm,
      i: () => Im
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(1471),
      Bm = Um(8628),
      Pm = Um(2660),
      Lm = Um(4965),
      Fm = Um(8635),
      hm = Um(1361);
    const bm = new WeakMap;
    let am = 0;

    function km(mm) {
      let Hm = bm.get(mm);
      return void 0 === Hm && (Hm = am++, bm.set(mm, Hm)), Hm
    }

    function Rm(mm) {
      let {
        piece: Hm
      } = mm;
      return "space" === Hm.kind ? (0, hm.jsx)(hm.Fragment, {
        children: Hm.text
      }) : (0, hm.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Hm.delayMs}ms`
        },
        children: (0, hm.jsx)(Bm.b, {
          text: "icon" === Hm.kind ? `[[${Hm.icon}]]` : Hm.text
        })
      })
    }

    function lm(mm) {
      let {
        display: Hm
      } = mm;
      const {
        selectedLanguage: Um
      } = (0, Dm.I)(), dm = (0, Am.useMemo)((() => (0, Fm.d)((0, Fm.g)(Hm).plan.pieces)), [Hm, Um.code]);
      return (0, hm.jsxs)("div", {
        className: xm()("Dialogue", {
          DialogueAnimateIn: !1 !== Hm.animateIn
        }),
        children: [Hm.speakerName && (0, hm.jsx)(Pm.d, {
          text: Hm.speakerName,
          className: "DialogueSpeaker"
        }), (0, hm.jsx)("p", {
          className: "DialogueLine",
          children: dm.map(((mm, Hm) => 1 === mm.length && "space" === mm[0].kind ? mm[0].text : (0, hm.jsx)("span", {
            className: "DialogueGlue",
            children: mm.map(((mm, Hm) => (0, hm.jsx)(Rm, {
              piece: mm
            }, Hm)))
          }, Hm)))
        })]
      })
    }
    const Im = (0, Am.memo)((function() {
      const mm = (0, Lm.n)("dialogue");
      return (0, hm.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: mm && (0, hm.jsx)(lm, {
          display: mm
        }, km(mm))
      })
    }))
  },
  8628: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm
    });
    var dm = Um(50),
      xm = Um(483),
      Am = Um(2888),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        text: Hm
      } = mm;
      const Um = [];
      let Bm = "";
      return (0, xm.Jc)(Hm).forEach(((mm, Hm) => {
        if ("string" === typeof mm || !(0, Am.e)(mm.icon)) return void(Bm += "string" === typeof mm ? mm : mm.icon);
        const xm = Math.max(0, Bm.trimEnd().search(/\S{1,12}$/));
        Um.push((0, Dm.jsxs)(dm.Fragment, {
          children: [Bm.slice(0, xm), (0, Dm.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Bm.slice(xm), (0, Dm.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": mm.icon,
              children: (0, Dm.jsx)(Am.c, {
                itemName: mm.icon,
                amount: 0
              })
            })]
          })]
        }, Hm)), Bm = ""
      })), Um.push(Bm), (0, Dm.jsx)(Dm.Fragment, {
        children: Um
      })
    }
  },
  8538: (mm, Hm, Um) => {
    Um.d(Hm, {
      h: () => Nm,
      d: () => Im
    });
    var dm = Um(50),
      xm = Um(1934),
      Am = Um(2660),
      Dm = Um(8545),
      Bm = Um(1361);
    const Pm = (0, dm.memo)((function(mm) {
      let {
        initialParameters: Hm
      } = mm;
      const Um = (0, dm.useRef)(null),
        xm = (0, dm.useRef)(null),
        Pm = (0, dm.useRef)(0),
        Lm = (0, dm.useRef)(null),
        Fm = Hm.description,
        hm = Hm.nx,
        {
          scale: bm,
          rotation: am
        } = null !== Hm && void 0 !== Hm ? Hm : {},
        km = (0, Dm.e)();
      return (0, dm.useEffect)((() => {
        const mm = km.onFrame((() => {
          const mm = km.getState();
          if (!mm.isActive || !Um.current || !xm.current) return;
          const Hm = mm.state;
          if (Um.current.value = Hm.progress, Hm.clickCount > Pm.current) {
            Pm.current = Hm.clickCount;
            const mm = xm.current;
            mm.classList.add("pulse"), Lm.current = setTimeout((() => {
              mm.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(Lm.current), mm()
        }
      }), [km]), (0, Bm.jsx)(Bm.Fragment, {
        children: (0, Bm.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== bm && {
              "--scale": bm
            },
            ...null !== am && {
              "--rotation": `${am}deg`
            }
          },
          children: [(0, Bm.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: Um
          }), (0, Bm.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: xm,
            children: (0, Bm.jsx)(Am.d, {
              text: [{
                icon: hm
              }]
            })
          }), (0, Bm.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, Bm.jsx)(Am.d, {
              text: Fm
            })
          })]
        })
      })
    }));
    var Lm = Um(1319),
      Fm = Um.n(Lm);
    const hm = 2 * Math.PI * 90,
      bm = (0, dm.memo)((function(mm) {
        let {
          initialParameters: Hm
        } = mm;
        const Um = (0, dm.useRef)(null),
          xm = (0, dm.useRef)(null),
          Pm = (0, dm.useRef)(null),
          Lm = Hm.label,
          bm = Hm.icon,
          am = Hm.Jx,
          {
            scale: km,
            rotation: Rm,
            ux: lm
          } = null !== Hm && void 0 !== Hm ? Hm : {},
          Im = (0, Dm.e)();
        return (0, dm.useEffect)((() => {
          const mm = Im.onFrame((() => {
            var mm, Hm;
            const dm = Im.getState();
            if (!dm.isActive || !xm.current) return;
            const Am = dm.state,
              Dm = null !== (mm = Am.timeRemaining) && void 0 !== mm ? mm : 0,
              Bm = null !== (Hm = Am.zx) && void 0 !== Hm ? Hm : 1,
              Lm = hm * (1 - Dm / Bm);
            xm.current.style.strokeDashoffset = `${Lm}`, Um.current && (Um.current.style.opacity = Dm > 0 ? "1" : "0"), Pm.current && am && (Pm.current.textContent = `${(Dm/1e3).toFixed(1)}s`)
          }));
          return () => {
            mm()
          }
        }), [Im, am]), (0, Bm.jsxs)("div", {
          className: "QTETimedClick",
          ref: Um,
          style: {
            ...null !== km && {
              "--scale": km
            },
            ...null !== Rm && {
              "--rotation": `${Rm}deg`
            }
          },
          children: [(0, Bm.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, Bm.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, Bm.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, Bm.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: hm,
                ref: xm
              })]
            }), (0, Bm.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, Bm.jsx)(Am.d, {
                text: [{
                  icon: bm
                }],
                className: Fm()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: lm
                })
              })
            })]
          }), (0, Bm.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, Bm.jsx)(Am.d, {
              text: Lm,
              className: "QTETimedClickLabelText"
            }), am && (0, Bm.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: Pm
            })]
          })]
        })
      })),
      am = (0, dm.memo)((function(mm) {
        let {
          initialParameters: Hm
        } = mm;
        const Um = (0, dm.useRef)(null),
          xm = (0, dm.useRef)(null),
          Pm = (0, dm.useRef)(null),
          Lm = (0, dm.useRef)(!1),
          Fm = Hm.description,
          hm = null === Hm || void 0 === Hm ? void 0 : Hm.icon,
          bm = (0, Dm.e)();
        return (0, dm.useEffect)((() => {
          const mm = bm.onFrame((() => {
            const mm = bm.getState();
            if (!mm.isActive) return;
            const Hm = mm.state;
            if (Um.current) {
              const mm = 100 * (Hm.catchZonePosition - Hm.Sx / 2);
              Um.current.style.left = `${mm}%`, Um.current.style.width = 100 * Hm.Sx + "%", Hm.isCatching !== Lm.current && (Lm.current = Hm.isCatching, Hm.isCatching ? Um.current.classList.add("catching") : Um.current.classList.remove("catching"))
            }
            xm.current && (xm.current.style.left = 100 * Hm.moverPosition + "%"), Pm.current && (Pm.current.value = Hm.progress)
          }));
          return () => {
            mm()
          }
        }), [bm]), (0, Bm.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, Bm.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, Bm.jsx)(Am.d, {
              text: Fm
            })
          }), (0, Bm.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: Pm
          }), (0, Bm.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, Bm.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: Um
            }), (0, Bm.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: xm,
              children: (0, Bm.jsx)("span", {
                children: hm && (0, Bm.jsx)(Am.d, {
                  text: [{
                    icon: hm,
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
    var km = Um(469);
    const Rm = (0, dm.memo)((function(mm) {
        let {
          initialParameters: Hm
        } = mm;
        const Um = (0, dm.useRef)(null),
          xm = Hm.label,
          Pm = Hm.Gx,
          {
            icon: Lm,
            scale: Fm,
            rotation: hm
          } = null !== Hm && void 0 !== Hm ? Hm : {},
          bm = 100 * (.5 - Pm / 2),
          am = 100 * Pm,
          Rm = (0, Dm.e)();
        return (0, dm.useEffect)((() => {
          const mm = Rm.onFrame((() => {
            const mm = Rm.getState();
            if (!mm.isActive || !Um.current) return;
            const Hm = mm.state;
            Um.current.style.left = 100 * Hm.markerPosition + "%"
          }));
          return () => {
            mm()
          }
        }), [Rm]), (0, Bm.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, km.L)(Fm) && {
              "--scale": Fm
            },
            ...!(0, km.L)(hm) && {
              "--rotation": `${hm}deg`
            }
          },
          children: [Lm && (0, Bm.jsx)(Am.d, {
            text: [{
              icon: Lm
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, Bm.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, Bm.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${bm}%`,
                width: `${am}%`
              }
            }), (0, Bm.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: Um
            })]
          }), (0, Bm.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, Bm.jsx)(Am.d, {
              text: xm
            })
          })]
        })
      })),
      lm = (0, dm.memo)((function(mm) {
        let {
          initialParameters: Hm
        } = mm;
        const Um = (0, dm.useRef)(null),
          [xm, Pm] = (0, dm.useState)((() => new Array(Hm.Yx).fill("pending"))),
          [Lm, Fm] = (0, dm.useState)((() => {
            const mm = Hm.HA;
            return (0, km.L)(mm) || mm <= 0 ? [] : new Array(mm).fill("pending")
          })),
          hm = Hm.label,
          {
            icon: bm
          } = Hm,
          am = (0, dm.useRef)(0),
          Rm = (0, dm.useRef)(0),
          lm = (0, dm.useRef)([]),
          Im = (0, Dm.e)();
        return (0, dm.useEffect)((() => {
          const mm = Im.onFrame((() => {
            const mm = Im.getState();
            if (!mm.isActive || !Um.current) return;
            const Hm = mm.state,
              dm = 30 + 60 * Hm.outerCircleProgress;
            if (Um.current.setAttribute("r", String(dm)), !0 === Hm.lastClickResult && Hm.successes > am.current) {
              Um.current.classList.remove("QTERhythmClickOuterCircle--miss"), Um.current.classList.add("QTERhythmClickOuterCircle--hit");
              const mm = setTimeout((() => {
                var mm;
                null === (mm = Um.current) || void 0 === mm || mm.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              lm.current.push(mm)
            } else if (!1 === Hm.lastClickResult && Hm.misses > Rm.current) {
              Um.current.classList.remove("QTERhythmClickOuterCircle--hit"), Um.current.classList.add("QTERhythmClickOuterCircle--miss");
              const mm = setTimeout((() => {
                var mm;
                null === (mm = Um.current) || void 0 === mm || mm.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              lm.current.push(mm)
            }
            Hm.successes === am.current && Hm.misses === Rm.current || (am.current = Hm.successes, Rm.current = Hm.misses, Pm((mm => {
              const Um = [...mm];
              for (let dm = 0; dm < Hm.Yx; dm++) Um[dm] = dm < Hm.successes ? "success" : "pending";
              return Um
            })), Fm((mm => {
              if (0 === mm.length) return mm;
              const Um = [...mm];
              for (let dm = 0; dm < Um.length; dm++) Um[dm] = dm < Hm.misses ? "miss" : "pending";
              return Um
            })))
          }));
          return () => {
            mm();
            for (const mm of lm.current) clearTimeout(mm);
            lm.current = []
          }
        }), [Im]), (0, Bm.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, Bm.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: xm.map(((mm, Hm) => (0, Bm.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === mm ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, Hm)))
          }), (0, Bm.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, Bm.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, Bm.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, Bm.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: Um
              })]
            }), bm && (0, Bm.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, Bm.jsx)(Am.d, {
                text: [{
                  icon: bm
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), Lm.length > 0 && (0, Bm.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Lm.map(((mm, Hm) => (0, Bm.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === mm ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, Hm)))
          }), (0, Bm.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, Bm.jsx)(Am.d, {
              text: hm
            })
          })]
        })
      }));

    function Im(mm) {
      let {
        qte: Hm
      } = mm;
      switch (Hm.type) {
        case "progressBar":
          return (0, Bm.jsx)(Pm, {
            initialParameters: Hm.parameters
          });
        case "timedClick":
          return (0, Bm.jsx)(bm, {
            initialParameters: Hm.parameters
          });
        case "gravityBar":
          return (0, Bm.jsx)(am, {
            initialParameters: Hm.parameters
          });
        case "precisionBar":
          return (0, Bm.jsx)(Rm, {
            initialParameters: Hm.parameters
          });
        case "rhythmClick":
          return (0, Bm.jsx)(lm, {
            initialParameters: Hm.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const Nm = (0, dm.memo)((function() {
      const [mm, Hm] = (0, dm.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, xm.e)("qteStateUpdated", (mm => {
        Hm(mm)
      })), mm.isActive && mm.type ? (0, Bm.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, Bm.jsx)(Im, {
          qte: mm
        })
      }) : null
    }))
  },
  8545: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      e: () => Pm
    });
    var dm = Um(50),
      xm = Um(1603),
      Am = Um(8550);
    const Dm = {
        getState: () => Am.e.getCurrentState(),
        onFrame: xm.ib
      },
      Bm = (0, dm.createContext)(Dm);

    function Pm() {
      return (0, dm.useContext)(Bm)
    }
  },
  8635: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => zm,
      g: () => om
    });
    var dm = Um(8639),
      xm = Um(483);
    const Am = 120,
      Dm = 260,
      Bm = 1.15,
      Pm = 1.2,
      Lm = 2,
      Fm = 1.08,
      hm = .8,
      bm = .95,
      am = 8,
      km = "[\"')\\]\u300d\u300f\uff09]*",
      Rm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${km}$`),
      lm = new RegExp(`[?\uff1f]${km}$`),
      Im = new RegExp(`[!\uff01]${km}$`),
      Nm = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      sm = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      pm = new RegExp(`[${sm}]`),
      Mm = new RegExp(`[${sm}]|[^${sm}]+`, "g"),
      Km = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Qm(mm) {
      let Hm = 2166136261;
      for (let Um = 0; Um < mm.length; Um++) Hm ^= mm.charCodeAt(Um), Hm = Math.imul(Hm, 16777619);
      return (Hm >>> 0) / 4294967295 * 2 - 1
    }

    function qm(mm) {
      var Hm;
      if (pm.test(mm)) return 1;
      const Um = mm.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        dm = Um.replace(/[^0-9]/g, "");
      if (dm.length > 0 && !/\p{L}/u.test(Um)) return Math.min(dm.length, 4);
      const xm = null !== (Hm = Um.match(Km)) && void 0 !== Hm ? Hm : [];
      if (0 === xm.length) {
        var Am, Dm;
        const mm = null !== (Am = null === (Dm = Um.match(/\p{L}/gu)) || void 0 === Dm ? void 0 : Dm.length) && void 0 !== Am ? Am : 0;
        return 0 === mm ? 0 : Math.min(Math.max(1, Math.round(mm / 2.5)), am)
      }
      const Bm = Um.replace(/[^\p{L}]/gu, ""),
        Pm = xm.length > 1 && "e" === xm.at(-1) && Bm.endsWith("e") && !Bm.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(mm.replace(/[^\p{L}]/gu, ""));
      return Math.min(xm.length - (Pm ? 1 : 0), am)
    }

    function cm(mm) {
      return mm.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Xm(mm) {
      const Hm = mm.replace(/[^\p{L}]/gu, "");
      return Hm.length >= 2 && Hm === Hm.toUpperCase() && Hm !== Hm.toLowerCase()
    }

    function tm(mm, Hm) {
      var Um;
      const am = Hm && (0, dm.k)(Hm),
        km = null !== (Um = null === am || void 0 === am ? void 0 : am.syllableMs) && void 0 !== Um ? Um : dm.b,
        sm = function(mm) {
          const Hm = [];
          for (const dm of (0, xm.Jc)(mm))
            if ("string" === typeof dm)
              for (const mm of dm.split(/(\s+)/)) {
                if ("" === mm) continue;
                if (/^\s+$/.test(mm)) {
                  Hm.push({
                    kind: "space",
                    text: mm
                  });
                  continue
                }
                if (!pm.test(mm)) {
                  Hm.push({
                    kind: "word",
                    text: mm,
                    delayMs: 0
                  });
                  continue
                }
                let dm = !0;
                for (const xm of null !== (Um = mm.match(Mm)) && void 0 !== Um ? Um : []) {
                  var Um;
                  const mm = Hm.at(-1);
                  dm || "word" !== (null === mm || void 0 === mm ? void 0 : mm.kind) || pm.test(xm) || /[\p{L}\p{N}]/u.test(xm) ? (dm || Hm.push({
                    kind: "space",
                    text: "\u200b"
                  }), Hm.push({
                    kind: "word",
                    text: xm,
                    delayMs: 0
                  }), dm = !1) : mm.text += xm
                }
              } else Hm.push({
                kind: "icon",
                text: dm.icon,
                delayMs: 0
              });
          return Hm
        }(mm),
        Km = [];
      let tm = [];
      for (const dm of sm) "space" !== dm.kind && (tm.push(dm), Rm.test(dm.text) && (Km.push(tm), tm = []));
      Km.push(tm);
      const jm = [];
      let Zm = 0;
      for (const dm of Km) {
        var Cm, nm;
        const mm = null !== (Cm = null === (nm = dm.at(-1)) || void 0 === nm ? void 0 : nm.text) && void 0 !== Cm ? Cm : "",
          Hm = lm.test(mm),
          Um = Im.test(mm),
          xm = dm.map((mm => "word" === mm.kind ? qm(mm.text) : 1)),
          sm = xm.findLastIndex((mm => mm > 0));
        for (const [lm, Im] of dm.entries()) {
          const mm = "word" === Im.kind,
            dm = xm[lm];
          Im.delayMs = Zm;
          for (let xm = 0; am && xm < dm; xm++) {
            const {
              intonation: Am
            } = am;
            let Dm = sm > 0 ? -Am.declineSemitones * (lm / sm) : 0;
            Dm += Qm(`${cm(Im.text)}|${xm}`) * Am.variationSemitones;
            const Rm = Math.min(1, Am.variationSemitones);
            let Nm = am.glideSemitones,
              pm = 1;
            Um && (Dm += Am.exclaimLiftSemitones, pm *= Bm), Hm && lm === sm && (Dm += Am.questionRiseSemitones * (dm > 1 ? .5 + .5 * xm / (dm - 1) : 1), xm === dm - 1 && (Nm = Math.abs(Nm) + Am.questionRiseSemitones / 2)), mm && Xm(Im.text) && (Dm += Lm * Rm, pm *= Pm), dm > 1 && 0 === xm && (Dm += hm * Rm, pm *= Fm), jm.push({
              atMs: Zm + xm * km,
              semitones: Dm,
              glideSemitones: Nm,
              durationMs: xm < dm - 1 ? Math.min(am.durationMs, km * bm) : am.durationMs,
              level: pm
            })
          }
          Zm += dm * km + (Rm.test(Im.text) ? Dm : Nm.test(Im.text) ? Am : 0)
        }
      }
      return {
        pieces: sm.map((mm => "space" === mm.kind ? mm : "icon" === mm.kind ? {
          kind: "icon",
          icon: mm.text,
          delayMs: mm.delayMs
        } : {
          kind: "word",
          text: mm.text,
          delayMs: mm.delayMs
        })),
        blips: jm
      }
    }
    var jm = Um(1471),
      Zm = Um(1511),
      Cm = Um(2711);

    function nm(mm) {
      if ("string" === typeof mm) return mm;
      const Hm = Zm.f.get().getCurrentLanguageCode();
      return (0, jm.z)(Hm, mm.translationKey, (0, jm.v)(mm.params, Cm.d.shown))
    }

    function om(mm) {
      const Hm = void 0 === mm.voice ? null : (0, dm.m)(mm.voice),
        Um = Hm && (0, dm.k)(Hm);
      return {
        plan: tm(nm(mm.line), Um),
        synth: Um
      }
    }

    function zm(mm) {
      const Hm = [];
      let Um = [];
      for (const [xm, Am] of mm.entries()) {
        var dm;
        "space" === Am.kind && (" " !== Am.text || "icon" !== (null === (dm = mm[xm + 1]) || void 0 === dm ? void 0 : dm.kind)) ? (Um.length > 0 && Hm.push(Um), Hm.push([Am]), Um = []) : Um.push(Am)
      }
      return Um.length > 0 && Hm.push(Um), Hm
    }
  },
  8550: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => pm,
      g: () => Im
    });
    var dm = Um(1731),
      xm = Um(17);
    var Am = Um(151);
    var Dm = Um(469);
    var Bm = Um(4938),
      Pm = Um(8555),
      Lm = Um(8582),
      Fm = Um(8343);
    class hm {
      constructor(mm, Hm, Um, dm, xm, Am) {
        this.id = mm, this.type = Hm, this.parameters = Um, this.tearDownNotification = dm, this.onDonePromise = xm, this.resolveRequest = Am
      }
    }
    const bm = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class am {
      constructor(mm, Hm, Um, dm, xm, Am) {
        this.id = mm, this.type = Hm, this.parameters = Um, this.resolveRequest = dm, this.onDonePromise = xm, this.tearDownNotification = Am, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Dm = Im[Hm];
        if (!Dm) throw console.error(`No QTE implementation registered for type: ${Hm}`), new Error(`No QTE implementation registered for type: ${Hm}`);
        this.implementation = new Dm(Um, (mm => {
          this.isCompleted = !0, this.resolveRequest(mm)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = xm.l.subscribe("QTEMouseState", (mm => {
          let {
            isDown: Hm
          } = mm;
          this.isCompleted || this.implementation.handleMouseInput(Hm)
        })), this.stopInputActions = (0, Lm.f)((mm => {
          this.isCompleted || !bm.has(mm.action) && !(0, Lm.e)(mm) || this.implementation.handleMouseInput(mm.down)
        })), this.tickSub = xm.l.subscribe("noaTick", (mm => {
          if (this.isCompleted) return;
          const Hm = mm / 1e3;
          this.implementation.handleTick(Hm)
        })), this.stopShellTicks = (0, Pm.z)((() => {
          this.isCompleted || this.implementation.handleTick(Bm.s / 1e3)
        }))
      }
      cleanup() {
        var mm, Hm;
        this.mouseSub && (xm.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (mm = this.stopInputActions) || void 0 === mm || mm.call(this), this.stopInputActions = null, null === (Hm = this.stopShellTicks) || void 0 === Hm || Hm.call(this), this.stopShellTicks = null, this.tickSub && (xm.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const km = new dm.e,
      Rm = new Map;
    let lm = null;
    const Im = {
      progressBar: class {
        constructor(mm, Hm, Um) {
          var dm, xm, Am, Dm;
          this.resolveRequest = Hm, this.tearDownNotification = Um, this.progress = 0, this.jx = void 0, this.Zx = void 0, this.Cx = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Bm = mm;
          this.jx = null !== (dm = Bm.jx) && void 0 !== dm ? dm : .075, this.Zx = null !== (xm = Bm.Zx) && void 0 !== xm ? xm : 1, this.progress = null !== (Am = Bm.Xx) && void 0 !== Am ? Am : 30, this.Cx = null !== (Dm = Bm.Cx) && void 0 !== Dm && Dm, this.parameters = Bm
        }
        handleMouseInput(mm) {
          mm && !this.isCompleted && (this.clickCount++, this.progress += this.Zx, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.jx, this.Cx && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(mm) {
          this.isCompleted = !0, this.resolveRequest(mm)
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
        constructor(mm, Hm, Um) {
          var dm;
          this.resolveRequest = Hm, this.tearDownNotification = Um, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = mm, this.timeWindowMs = null !== (dm = this.parameters.zx) && void 0 !== dm ? dm : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(mm) {
          if (!mm || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(mm) {
          this.isCompleted = !0, this.resolveRequest(mm)
        }
        getState() {
          const mm = Date.now() - this.startTime,
            Hm = Math.max(0, this.timeWindowMs - mm);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Hm,
              zx: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(mm, Hm, Um) {
          var dm;
          this.resolveRequest = Hm, this.tearDownNotification = Um, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const xm = mm;
          this.parameters = {
            ...xm,
            Sx: Am.d.clamp(xm.Sx, .05, 1)
          }, this.progress = null !== (dm = xm.Xx) && void 0 !== dm ? dm : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(mm) {
          this.isMouseDown = mm
        }
        handleTick(mm) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(mm))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const mm = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += mm * this.parameters.gx * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const mm = Am.d.clamp(1 - .7 * this.parameters.yx, 0, 1.4);
          return Math.floor(60 * mm + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Ex : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Am.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const mm = this.parameters.Sx / 2,
            Hm = mm,
            Um = 1 - mm;
          this.catchZonePosition <= Hm ? (this.catchZonePosition = Hm, this.catchZoneVelocity = 0) : this.catchZonePosition >= Um && (this.catchZonePosition = Um, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const mm = this.parameters.Sx / 2;
          return this.moverPosition >= this.catchZonePosition - mm && this.moverPosition <= this.catchZonePosition + mm
        }
        updateProgress(mm) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Vx * mm : this.progress -= this.parameters.Wx * mm, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Cx && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(mm) {
          this.isCompleted = !0, this.resolveRequest(mm)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Sx: this.parameters.Sx,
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
        constructor(mm, Hm, Um) {
          var dm, xm, Dm, Bm, Pm;
          this.resolveRequest = Hm, this.tearDownNotification = Um, this.startTime = void 0, this.speed = void 0, this.Gx = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Lm = mm;
          this.parameters = {
            ...Lm,
            speed: null !== (dm = Lm.speed) && void 0 !== dm ? dm : .5,
            Gx: Am.d.clamp(Lm.Gx, .05, 1),
            label: null !== (xm = Lm.label) && void 0 !== xm ? xm : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Dm = Lm.icon) && void 0 !== Dm ? Dm : null,
            scale: null !== (Bm = Lm.scale) && void 0 !== Bm ? Bm : 1,
            rotation: null !== (Pm = Lm.rotation) && void 0 !== Pm ? Pm : 0
          }, this.speed = this.parameters.speed, this.Gx = this.parameters.Gx, this.startTime = Date.now()
        }
        handleMouseInput(mm) {
          if (mm) {
            this.updateMarkerPosition();
            const mm = Math.abs(this.markerPosition - .5) <= this.Gx / 2;
            this.complete(mm)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const mm = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = mm <= .5 ? 2 * mm : 2 - 2 * mm
        }
        complete(mm) {
          this.isCompleted = !0, this.resolveRequest(mm)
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
        constructor(mm, Hm, Um) {
          this.resolveRequest = Hm, this.tearDownNotification = Um, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = mm, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(mm) {
          if (!mm || this.isCompleted) return;
          const Hm = this.getOuterCircleProgress();
          if (Hm <= this.parameters.mA && Hm >= -this.parameters.mA) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Yx) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Dm.L)(this.parameters.HA) && this.misses > this.parameters.HA ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.mA && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.ix
        }
        complete(mm) {
          this.isCompleted = !0, this.resolveRequest(mm)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Yx: this.parameters.Yx,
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

    function Nm() {
      (0, Fm.j)(Bm.z.Qte, lm ? Bm.z.Qte : 0), lm ? xm.l.Oh("qteStateUpdated", lm.getState()) : xm.l.Oh("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class sm {
      constructor(mm, Hm) {
        this.resultPromise = mm, this.tearDownQTE = Hm
      }
      static create(mm, Hm, Um) {
        const dm = Promise.race([mm, Hm]);
        return new sm(dm, Um)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class pm {
      static queueQTE(mm, Hm, Um) {
        let dm, xm;
        const Am = new Promise((mm => {
            dm = mm
          })),
          Dm = new Promise((mm => {
            xm = () => {
              mm("qteTornDown")
            }
          })),
          Bm = Promise.race([Am, Dm]).then((() => {})),
          Pm = new hm(mm, Hm, Um, xm, Bm, dm);
        return Rm.set(mm, Pm), km.enqueue(Pm), lm || this.processNextQTE(), sm.create(Am, Dm, xm)
      }
      static async processNextQTE() {
        if (lm || km.isEmpty()) return void(km.isEmpty() && lm && (lm = null, Nm()));
        const mm = await km.dequeue();
        if (!Rm.has(mm.id)) return void await this.processNextQTE();
        Rm.delete(mm.id);
        const Hm = new am(mm.id, mm.type, mm.parameters, mm.resolveRequest, mm.onDonePromise, mm.tearDownNotification);
        lm = Hm, Nm();
        try {
          await Hm.waitUntilDone()
        } catch (Um) {
          console.error("Error while waiting for QTE to resolve:", Um.stack)
        }
        lm === Hm && (lm.cleanup(), lm = null, Nm()), await this.processNextQTE()
      }
      static cancelQTE(mm) {
        if (lm && lm.id === mm) return lm.tearDown(), lm = null, Nm(), void this.processNextQTE();
        const Hm = Rm.get(mm);
        Hm && (Rm.delete(mm), Hm.tearDownNotification())
      }
      static getCurrentState() {
        return lm ? lm.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        lm && (lm.tearDown(), lm = null), Rm.forEach(((mm, Hm) => {
          this.cancelQTE(Hm)
        })), km.emptyQueue(), Rm.clear(), Nm()
      }
    }
  },
  8639: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      d: () => dm,
      h: () => Am,
      k: () => Pm,
      m: () => Dm
    });
    const dm = ["sine", "triangle", "square", "sawtooth"],
      xm = 55,
      Am = {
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

    function Dm(mm) {
      return "string" !== typeof mm ? mm : Object.hasOwn(Am, mm) ? Am[mm] : null
    }

    function Bm(mm, Hm, Um) {
      return Math.min(Um, Math.max(Hm, mm))
    }

    function Pm(mm) {
      const Hm = Bm(mm.durationMs, 10, 500),
        Um = Bm(mm.attackMs, 0, Hm),
        {
          intonation: xm
        } = mm;
      return {
        waveform: dm.includes(mm.waveform) ? mm.waveform : "sine",
        pitchHz: Bm(mm.pitchHz, 20, 4e3),
        glideSemitones: Bm(mm.glideSemitones, -24, 24),
        durationMs: Hm,
        attackMs: Um,
        releaseMs: Bm(mm.releaseMs, 0, Hm - Um),
        lowpassHz: null === mm.lowpassHz ? null : Bm(mm.lowpassHz, 20, 2e4),
        volume: Bm(mm.volume, 0, 2),
        intonation: {
          variationSemitones: Bm(xm.variationSemitones, 0, 6),
          declineSemitones: Bm(xm.declineSemitones, 0, 12),
          questionRiseSemitones: Bm(xm.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Bm(xm.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Bm(mm.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
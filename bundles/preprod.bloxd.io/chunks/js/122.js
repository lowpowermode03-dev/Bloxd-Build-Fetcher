export const id = 122;
export const ids = [122];
export const modules = {
  8570: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Dm,
      g: () => um
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(1469),
      gm = Qm(8578),
      Ym = Qm(2653),
      cm = Qm(5067),
      Km = Qm(8583),
      ym = Qm(1375);
    const em = new WeakMap;
    let Fm = 0;

    function bm(mm) {
      let xm = em.get(mm);
      return void 0 === xm && (xm = Fm++, em.set(mm, xm)), xm
    }

    function Vm(mm) {
      let {
        piece: xm
      } = mm;
      return "space" === xm.kind ? (0, ym.jsx)(ym.Fragment, {
        children: xm.text
      }) : (0, ym.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${xm.delayMs}ms`
        },
        children: (0, ym.jsx)(gm.b, {
          text: "icon" === xm.kind ? `[[${xm.icon}]]` : xm.text
        })
      })
    }

    function Dm(mm) {
      let {
        display: xm
      } = mm;
      const {
        selectedLanguage: Qm
      } = (0, nm.A)(), am = (0, Om.useMemo)((() => (0, Km.e)((0, Km.i)(xm).plan.pieces)), [xm, Qm.code]);
      return (0, ym.jsxs)("div", {
        className: Xm()("Dialogue", {
          DialogueAnimateIn: !1 !== xm.animateIn
        }),
        children: [xm.speakerName && (0, ym.jsx)(Ym.b, {
          text: xm.speakerName,
          className: "DialogueSpeaker"
        }), (0, ym.jsx)("p", {
          className: "DialogueLine",
          children: am.map(((mm, xm) => 1 === mm.length && "space" === mm[0].kind ? mm[0].text : (0, ym.jsx)("span", {
            className: "DialogueGlue",
            children: mm.map(((mm, xm) => (0, ym.jsx)(Vm, {
              piece: mm
            }, xm)))
          }, xm)))
        })]
      })
    }
    const um = (0, Om.memo)((function() {
      const mm = (0, cm.j)("dialogue");
      return (0, ym.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: mm && (0, ym.jsx)(Dm, {
          display: mm
        }, bm(mm))
      })
    }))
  },
  8578: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm
    });
    var am = Qm(54),
      Xm = Qm(454),
      Om = Qm(2873),
      nm = Qm(1375);

    function gm(mm) {
      let {
        text: xm
      } = mm;
      const Qm = [];
      let gm = "";
      return (0, Xm.Nc)(xm).forEach(((mm, xm) => {
        if ("string" === typeof mm || !(0, Om.g)(mm.icon)) return void(gm += "string" === typeof mm ? mm : mm.icon);
        const Xm = Math.max(0, gm.trimEnd().search(/\S{1,12}$/));
        Qm.push((0, nm.jsxs)(am.Fragment, {
          children: [gm.slice(0, Xm), (0, nm.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [gm.slice(Xm), (0, nm.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": mm.icon,
              children: (0, nm.jsx)(Om.d, {
                itemName: mm.icon,
                amount: 0
              })
            })]
          })]
        }, xm)), gm = ""
      })), Qm.push(gm), (0, nm.jsx)(nm.Fragment, {
        children: Qm
      })
    }
  },
  8498: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Pm,
      b: () => um
    });
    var am = Qm(54),
      Xm = Qm(1920),
      Om = Qm(2653),
      nm = Qm(8502),
      gm = Qm(1375);
    const Ym = (0, am.memo)((function(mm) {
      let {
        initialParameters: xm
      } = mm;
      const Qm = (0, am.useRef)(null),
        Xm = (0, am.useRef)(null),
        Ym = (0, am.useRef)(0),
        cm = (0, am.useRef)(null),
        Km = xm.description,
        ym = xm.RO,
        {
          scale: em,
          rotation: Fm
        } = null !== xm && void 0 !== xm ? xm : {},
        bm = (0, nm.f)();
      return (0, am.useEffect)((() => {
        const mm = bm.onFrame((() => {
          const mm = bm.getState();
          if (!mm.isActive || !Qm.current || !Xm.current) return;
          const xm = mm.state;
          if (Qm.current.value = xm.progress, xm.clickCount > Ym.current) {
            Ym.current = xm.clickCount;
            const mm = Xm.current;
            mm.classList.add("pulse"), cm.current = setTimeout((() => {
              mm.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(cm.current), mm()
        }
      }), [bm]), (0, gm.jsx)(gm.Fragment, {
        children: (0, gm.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== em && {
              "--scale": em
            },
            ...null !== Fm && {
              "--rotation": `${Fm}deg`
            }
          },
          children: [(0, gm.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: Qm
          }), (0, gm.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: Xm,
            children: (0, gm.jsx)(Om.b, {
              text: [{
                icon: ym
              }]
            })
          }), (0, gm.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, gm.jsx)(Om.b, {
              text: Km
            })
          })]
        })
      })
    }));
    var cm = Qm(1349),
      Km = Qm.n(cm);
    const ym = 2 * Math.PI * 90,
      em = (0, am.memo)((function(mm) {
        let {
          initialParameters: xm
        } = mm;
        const Qm = (0, am.useRef)(null),
          Xm = (0, am.useRef)(null),
          Ym = (0, am.useRef)(null),
          cm = xm.label,
          em = xm.icon,
          Fm = xm.xn,
          {
            scale: bm,
            rotation: Vm,
            Qn: Dm
          } = null !== xm && void 0 !== xm ? xm : {},
          um = (0, nm.f)();
        return (0, am.useEffect)((() => {
          const mm = um.onFrame((() => {
            var mm, xm;
            const am = um.getState();
            if (!am.isActive || !Xm.current) return;
            const Om = am.state,
              nm = null !== (mm = Om.timeRemaining) && void 0 !== mm ? mm : 0,
              gm = null !== (xm = Om.mn) && void 0 !== xm ? xm : 1,
              cm = ym * (1 - nm / gm);
            Xm.current.style.strokeDashoffset = `${cm}`, Qm.current && (Qm.current.style.opacity = nm > 0 ? "1" : "0"), Ym.current && Fm && (Ym.current.textContent = `${(nm/1e3).toFixed(1)}s`)
          }));
          return () => {
            mm()
          }
        }), [um, Fm]), (0, gm.jsxs)("div", {
          className: "QTETimedClick",
          ref: Qm,
          style: {
            ...null !== bm && {
              "--scale": bm
            },
            ...null !== Vm && {
              "--rotation": `${Vm}deg`
            }
          },
          children: [(0, gm.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, gm.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, gm.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, gm.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: ym,
                ref: Xm
              })]
            }), (0, gm.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, gm.jsx)(Om.b, {
                text: [{
                  icon: em
                }],
                className: Km()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: Dm
                })
              })
            })]
          }), (0, gm.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, gm.jsx)(Om.b, {
              text: cm,
              className: "QTETimedClickLabelText"
            }), Fm && (0, gm.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: Ym
            })]
          })]
        })
      })),
      Fm = (0, am.memo)((function(mm) {
        let {
          initialParameters: xm
        } = mm;
        const Qm = (0, am.useRef)(null),
          Xm = (0, am.useRef)(null),
          Ym = (0, am.useRef)(null),
          cm = (0, am.useRef)(!1),
          Km = xm.description,
          ym = null === xm || void 0 === xm ? void 0 : xm.icon,
          em = (0, nm.f)();
        return (0, am.useEffect)((() => {
          const mm = em.onFrame((() => {
            const mm = em.getState();
            if (!mm.isActive) return;
            const xm = mm.state;
            if (Qm.current) {
              const mm = 100 * (xm.catchZonePosition - xm.nn / 2);
              Qm.current.style.left = `${mm}%`, Qm.current.style.width = 100 * xm.nn + "%", xm.isCatching !== cm.current && (cm.current = xm.isCatching, xm.isCatching ? Qm.current.classList.add("catching") : Qm.current.classList.remove("catching"))
            }
            Xm.current && (Xm.current.style.left = 100 * xm.moverPosition + "%"), Ym.current && (Ym.current.value = xm.progress)
          }));
          return () => {
            mm()
          }
        }), [em]), (0, gm.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, gm.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, gm.jsx)(Om.b, {
              text: Km
            })
          }), (0, gm.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: Ym
          }), (0, gm.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, gm.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: Qm
            }), (0, gm.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: Xm,
              children: (0, gm.jsx)("span", {
                children: ym && (0, gm.jsx)(Om.b, {
                  text: [{
                    icon: ym,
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
    var bm = Qm(447);
    const Vm = (0, am.memo)((function(mm) {
        let {
          initialParameters: xm
        } = mm;
        const Qm = (0, am.useRef)(null),
          Xm = xm.label,
          Ym = xm.Fn,
          {
            icon: cm,
            scale: Km,
            rotation: ym
          } = null !== xm && void 0 !== xm ? xm : {},
          em = 100 * (.5 - Ym / 2),
          Fm = 100 * Ym,
          Vm = (0, nm.f)();
        return (0, am.useEffect)((() => {
          const mm = Vm.onFrame((() => {
            const mm = Vm.getState();
            if (!mm.isActive || !Qm.current) return;
            const xm = mm.state;
            Qm.current.style.left = 100 * xm.markerPosition + "%"
          }));
          return () => {
            mm()
          }
        }), [Vm]), (0, gm.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, bm.F)(Km) && {
              "--scale": Km
            },
            ...!(0, bm.F)(ym) && {
              "--rotation": `${ym}deg`
            }
          },
          children: [cm && (0, gm.jsx)(Om.b, {
            text: [{
              icon: cm
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, gm.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, gm.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${em}%`,
                width: `${Fm}%`
              }
            }), (0, gm.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: Qm
            })]
          }), (0, gm.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, gm.jsx)(Om.b, {
              text: Xm
            })
          })]
        })
      })),
      Dm = (0, am.memo)((function(mm) {
        let {
          initialParameters: xm
        } = mm;
        const Qm = (0, am.useRef)(null),
          [Xm, Ym] = (0, am.useState)((() => new Array(xm.Vn).fill("pending"))),
          [cm, Km] = (0, am.useState)((() => {
            const mm = xm.Pn;
            return (0, bm.F)(mm) || mm <= 0 ? [] : new Array(mm).fill("pending")
          })),
          ym = xm.label,
          {
            icon: em
          } = xm,
          Fm = (0, am.useRef)(0),
          Vm = (0, am.useRef)(0),
          Dm = (0, am.useRef)([]),
          um = (0, nm.f)();
        return (0, am.useEffect)((() => {
          const mm = um.onFrame((() => {
            const mm = um.getState();
            if (!mm.isActive || !Qm.current) return;
            const xm = mm.state,
              am = 30 + 60 * xm.outerCircleProgress;
            if (Qm.current.setAttribute("r", String(am)), !0 === xm.lastClickResult && xm.successes > Fm.current) {
              Qm.current.classList.remove("QTERhythmClickOuterCircle--miss"), Qm.current.classList.add("QTERhythmClickOuterCircle--hit");
              const mm = setTimeout((() => {
                var mm;
                null === (mm = Qm.current) || void 0 === mm || mm.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              Dm.current.push(mm)
            } else if (!1 === xm.lastClickResult && xm.misses > Vm.current) {
              Qm.current.classList.remove("QTERhythmClickOuterCircle--hit"), Qm.current.classList.add("QTERhythmClickOuterCircle--miss");
              const mm = setTimeout((() => {
                var mm;
                null === (mm = Qm.current) || void 0 === mm || mm.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              Dm.current.push(mm)
            }
            xm.successes === Fm.current && xm.misses === Vm.current || (Fm.current = xm.successes, Vm.current = xm.misses, Ym((mm => {
              const Qm = [...mm];
              for (let am = 0; am < xm.Vn; am++) Qm[am] = am < xm.successes ? "success" : "pending";
              return Qm
            })), Km((mm => {
              if (0 === mm.length) return mm;
              const Qm = [...mm];
              for (let am = 0; am < Qm.length; am++) Qm[am] = am < xm.misses ? "miss" : "pending";
              return Qm
            })))
          }));
          return () => {
            mm();
            for (const mm of Dm.current) clearTimeout(mm);
            Dm.current = []
          }
        }), [um]), (0, gm.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, gm.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Xm.map(((mm, xm) => (0, gm.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === mm ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, xm)))
          }), (0, gm.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, gm.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, gm.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, gm.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: Qm
              })]
            }), em && (0, gm.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, gm.jsx)(Om.b, {
                text: [{
                  icon: em
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), cm.length > 0 && (0, gm.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: cm.map(((mm, xm) => (0, gm.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === mm ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, xm)))
          }), (0, gm.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, gm.jsx)(Om.b, {
              text: ym
            })
          })]
        })
      }));

    function um(mm) {
      let {
        qte: xm
      } = mm;
      switch (xm.type) {
        case "progressBar":
          return (0, gm.jsx)(Ym, {
            initialParameters: xm.parameters
          });
        case "timedClick":
          return (0, gm.jsx)(em, {
            initialParameters: xm.parameters
          });
        case "gravityBar":
          return (0, gm.jsx)(Fm, {
            initialParameters: xm.parameters
          });
        case "precisionBar":
          return (0, gm.jsx)(Vm, {
            initialParameters: xm.parameters
          });
        case "rhythmClick":
          return (0, gm.jsx)(Dm, {
            initialParameters: xm.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const Pm = (0, am.memo)((function() {
      const [mm, xm] = (0, am.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, Xm.d)("qteStateUpdated", (mm => {
        xm(mm)
      })), mm.isActive && mm.type ? (0, gm.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, gm.jsx)(um, {
          qte: mm
        })
      }) : null
    }))
  },
  8502: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      f: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(1588),
      Om = Qm(8510);
    const nm = {
        getState: () => Om.c.getCurrentState(),
        onFrame: Xm.ib
      },
      gm = (0, am.createContext)(nm);

    function Ym() {
      return (0, am.useContext)(gm)
    }
  },
  8583: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Um,
      i: () => hm
    });
    var am = Qm(8591),
      Xm = Qm(454);
    const Om = 120,
      nm = 260,
      gm = 1.15,
      Ym = 1.2,
      cm = 2,
      Km = 1.08,
      ym = .8,
      em = .95,
      Fm = 8,
      bm = "[\"')\\]\u300d\u300f\uff09]*",
      Vm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${bm}$`),
      Dm = new RegExp(`[?\uff1f]${bm}$`),
      um = new RegExp(`[!\uff01]${bm}$`),
      Pm = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      tm = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Jm = new RegExp(`[${tm}]`),
      Am = new RegExp(`[${tm}]|[^${tm}]+`, "g"),
      Zm = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function km(mm) {
      let xm = 2166136261;
      for (let Qm = 0; Qm < mm.length; Qm++) xm ^= mm.charCodeAt(Qm), xm = Math.imul(xm, 16777619);
      return (xm >>> 0) / 4294967295 * 2 - 1
    }

    function om(mm) {
      var xm;
      if (Jm.test(mm)) return 1;
      const Qm = mm.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        am = Qm.replace(/[^0-9]/g, "");
      if (am.length > 0 && !/\p{L}/u.test(Qm)) return Math.min(am.length, 4);
      const Xm = null !== (xm = Qm.match(Zm)) && void 0 !== xm ? xm : [];
      if (0 === Xm.length) {
        var Om, nm;
        const mm = null !== (Om = null === (nm = Qm.match(/\p{L}/gu)) || void 0 === nm ? void 0 : nm.length) && void 0 !== Om ? Om : 0;
        return 0 === mm ? 0 : Math.min(Math.max(1, Math.round(mm / 2.5)), Fm)
      }
      const gm = Qm.replace(/[^\p{L}]/gu, ""),
        Ym = Xm.length > 1 && "e" === Xm.at(-1) && gm.endsWith("e") && !gm.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(mm.replace(/[^\p{L}]/gu, ""));
      return Math.min(Xm.length - (Ym ? 1 : 0), Fm)
    }

    function Sm(mm) {
      return mm.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Tm(mm) {
      const xm = mm.replace(/[^\p{L}]/gu, "");
      return xm.length >= 2 && xm === xm.toUpperCase() && xm !== xm.toLowerCase()
    }

    function rm(mm, xm) {
      var Qm;
      const Fm = xm && (0, am.l)(xm),
        bm = null !== (Qm = null === Fm || void 0 === Fm ? void 0 : Fm.syllableMs) && void 0 !== Qm ? Qm : am.c,
        tm = function(mm) {
          const xm = [];
          for (const am of (0, Xm.Nc)(mm))
            if ("string" === typeof am)
              for (const mm of am.split(/(\s+)/)) {
                if ("" === mm) continue;
                if (/^\s+$/.test(mm)) {
                  xm.push({
                    kind: "space",
                    text: mm
                  });
                  continue
                }
                if (!Jm.test(mm)) {
                  xm.push({
                    kind: "word",
                    text: mm,
                    delayMs: 0
                  });
                  continue
                }
                let am = !0;
                for (const Xm of null !== (Qm = mm.match(Am)) && void 0 !== Qm ? Qm : []) {
                  var Qm;
                  const mm = xm.at(-1);
                  am || "word" !== (null === mm || void 0 === mm ? void 0 : mm.kind) || Jm.test(Xm) || /[\p{L}\p{N}]/u.test(Xm) ? (am || xm.push({
                    kind: "space",
                    text: "\u200b"
                  }), xm.push({
                    kind: "word",
                    text: Xm,
                    delayMs: 0
                  }), am = !1) : mm.text += Xm
                }
              } else xm.push({
                kind: "icon",
                text: am.icon,
                delayMs: 0
              });
          return xm
        }(mm),
        Zm = [];
      let rm = [];
      for (const am of tm) "space" !== am.kind && (rm.push(am), Vm.test(am.text) && (Zm.push(rm), rm = []));
      Zm.push(rm);
      const dm = [];
      let sm = 0;
      for (const am of Zm) {
        var Gm, fm;
        const mm = null !== (Gm = null === (fm = am.at(-1)) || void 0 === fm ? void 0 : fm.text) && void 0 !== Gm ? Gm : "",
          xm = Dm.test(mm),
          Qm = um.test(mm),
          Xm = am.map((mm => "word" === mm.kind ? om(mm.text) : 1)),
          tm = Xm.findLastIndex((mm => mm > 0));
        for (const [Dm, um] of am.entries()) {
          const mm = "word" === um.kind,
            am = Xm[Dm];
          um.delayMs = sm;
          for (let Xm = 0; Fm && Xm < am; Xm++) {
            const {
              intonation: Om
            } = Fm;
            let nm = tm > 0 ? -Om.declineSemitones * (Dm / tm) : 0;
            nm += km(`${Sm(um.text)}|${Xm}`) * Om.variationSemitones;
            const Vm = Math.min(1, Om.variationSemitones);
            let Pm = Fm.glideSemitones,
              Jm = 1;
            Qm && (nm += Om.exclaimLiftSemitones, Jm *= gm), xm && Dm === tm && (nm += Om.questionRiseSemitones * (am > 1 ? .5 + .5 * Xm / (am - 1) : 1), Xm === am - 1 && (Pm = Math.abs(Pm) + Om.questionRiseSemitones / 2)), mm && Tm(um.text) && (nm += cm * Vm, Jm *= Ym), am > 1 && 0 === Xm && (nm += ym * Vm, Jm *= Km), dm.push({
              atMs: sm + Xm * bm,
              semitones: nm,
              glideSemitones: Pm,
              durationMs: Xm < am - 1 ? Math.min(Fm.durationMs, bm * em) : Fm.durationMs,
              level: Jm
            })
          }
          sm += am * bm + (Vm.test(um.text) ? nm : Pm.test(um.text) ? Om : 0)
        }
      }
      return {
        pieces: tm.map((mm => "space" === mm.kind ? mm : "icon" === mm.kind ? {
          kind: "icon",
          icon: mm.text,
          delayMs: mm.delayMs
        } : {
          kind: "word",
          text: mm.text,
          delayMs: mm.delayMs
        })),
        blips: dm
      }
    }
    var dm = Qm(1469),
      sm = Qm(1501),
      Gm = Qm(2703);

    function fm(mm) {
      if ("string" === typeof mm) return mm;
      const xm = sm.g.get().getCurrentLanguageCode();
      return (0, dm.s)(xm, mm.translationKey, (0, dm.q)(mm.params, Gm.e.shown))
    }

    function hm(mm) {
      const xm = void 0 === mm.voice ? null : (0, am.p)(mm.voice),
        Qm = xm && (0, am.l)(xm);
      return {
        plan: rm(fm(mm.line), Qm),
        synth: Qm
      }
    }

    function Um(mm) {
      const xm = [];
      let Qm = [];
      for (const [Xm, Om] of mm.entries()) {
        var am;
        "space" === Om.kind && (" " !== Om.text || "icon" !== (null === (am = mm[Xm + 1]) || void 0 === am ? void 0 : am.kind)) ? (Qm.length > 0 && xm.push(Qm), xm.push([Om]), Qm = []) : Qm.push(Om)
      }
      return Qm.length > 0 && xm.push(Qm), xm
    }
  },
  8510: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Jm,
      d: () => um
    });
    var am = Qm(1724),
      Xm = Qm(23);
    var Om = Qm(135);
    var nm = Qm(447);
    var gm = Qm(5031),
      Ym = Qm(8514),
      cm = Qm(8541),
      Km = Qm(8336);
    class ym {
      constructor(mm, xm, Qm, am, Xm, Om) {
        this.id = mm, this.type = xm, this.parameters = Qm, this.tearDownNotification = am, this.onDonePromise = Xm, this.resolveRequest = Om
      }
    }
    const em = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Fm {
      constructor(mm, xm, Qm, am, Xm, Om) {
        this.id = mm, this.type = xm, this.parameters = Qm, this.resolveRequest = am, this.onDonePromise = Xm, this.tearDownNotification = Om, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const nm = um[xm];
        if (!nm) throw console.error(`No QTE implementation registered for type: ${xm}`), new Error(`No QTE implementation registered for type: ${xm}`);
        this.implementation = new nm(Qm, (mm => {
          this.isCompleted = !0, this.resolveRequest(mm)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Xm.k.subscribe("QTEMouseState", (mm => {
          let {
            isDown: xm
          } = mm;
          this.isCompleted || this.implementation.handleMouseInput(xm)
        })), this.stopInputActions = (0, cm.f)((mm => {
          this.isCompleted || !em.has(mm.action) && !(0, cm.d)(mm) || this.implementation.handleMouseInput(mm.down)
        })), this.tickSub = Xm.k.subscribe("noaTick", (mm => {
          if (this.isCompleted) return;
          const xm = mm / 1e3;
          this.implementation.handleTick(xm)
        })), this.stopShellTicks = (0, Ym.q)((() => {
          this.isCompleted || this.implementation.handleTick(gm.p / 1e3)
        }))
      }
      cleanup() {
        var mm, xm;
        this.mouseSub && (Xm.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (mm = this.stopInputActions) || void 0 === mm || mm.call(this), this.stopInputActions = null, null === (xm = this.stopShellTicks) || void 0 === xm || xm.call(this), this.stopShellTicks = null, this.tickSub && (Xm.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const bm = new am.b,
      Vm = new Map;
    let Dm = null;
    const um = {
      progressBar: class {
        constructor(mm, xm, Qm) {
          var am, Xm, Om, nm;
          this.resolveRequest = xm, this.tearDownNotification = Qm, this.progress = 0, this.zO = void 0, this.LO = void 0, this.CO = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const gm = mm;
          this.zO = null !== (am = gm.zO) && void 0 !== am ? am : .075, this.LO = null !== (Xm = gm.LO) && void 0 !== Xm ? Xm : 1, this.progress = null !== (Om = gm.qO) && void 0 !== Om ? Om : 30, this.CO = null !== (nm = gm.CO) && void 0 !== nm && nm, this.parameters = gm
        }
        handleMouseInput(mm) {
          mm && !this.isCompleted && (this.clickCount++, this.progress += this.LO, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.zO, this.CO && this.progress <= 0) this.complete(!1);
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
        constructor(mm, xm, Qm) {
          var am;
          this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = mm, this.timeWindowMs = null !== (am = this.parameters.mn) && void 0 !== am ? am : 3e3, this.startTime = Date.now()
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
            xm = Math.max(0, this.timeWindowMs - mm);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: xm,
              mn: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(mm, xm, Qm) {
          var am;
          this.resolveRequest = xm, this.tearDownNotification = Qm, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Xm = mm;
          this.parameters = {
            ...Xm,
            nn: Om.c.clamp(Xm.nn, .05, 1)
          }, this.progress = null !== (am = Xm.qO) && void 0 !== am ? am : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += mm * this.parameters.gn * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const mm = Om.c.clamp(1 - .7 * this.parameters.Yn, 0, 1.4);
          return Math.floor(60 * mm + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.vn : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Om.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const mm = this.parameters.nn / 2,
            xm = mm,
            Qm = 1 - mm;
          this.catchZonePosition <= xm ? (this.catchZonePosition = xm, this.catchZoneVelocity = 0) : this.catchZonePosition >= Qm && (this.catchZonePosition = Qm, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const mm = this.parameters.nn / 2;
          return this.moverPosition >= this.catchZonePosition - mm && this.moverPosition <= this.catchZonePosition + mm
        }
        updateProgress(mm) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.cn * mm : this.progress -= this.parameters.Kn * mm, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.CO && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              nn: this.parameters.nn,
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
        constructor(mm, xm, Qm) {
          var am, Xm, nm, gm, Ym;
          this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.speed = void 0, this.Fn = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const cm = mm;
          this.parameters = {
            ...cm,
            speed: null !== (am = cm.speed) && void 0 !== am ? am : .5,
            Fn: Om.c.clamp(cm.Fn, .05, 1),
            label: null !== (Xm = cm.label) && void 0 !== Xm ? Xm : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (nm = cm.icon) && void 0 !== nm ? nm : null,
            scale: null !== (gm = cm.scale) && void 0 !== gm ? gm : 1,
            rotation: null !== (Ym = cm.rotation) && void 0 !== Ym ? Ym : 0
          }, this.speed = this.parameters.speed, this.Fn = this.parameters.Fn, this.startTime = Date.now()
        }
        handleMouseInput(mm) {
          if (mm) {
            this.updateMarkerPosition();
            const mm = Math.abs(this.markerPosition - .5) <= this.Fn / 2;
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
        constructor(mm, xm, Qm) {
          this.resolveRequest = xm, this.tearDownNotification = Qm, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = mm, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(mm) {
          if (!mm || this.isCompleted) return;
          const xm = this.getOuterCircleProgress();
          if (xm <= this.parameters.un && xm >= -this.parameters.un) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Vn) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, nm.F)(this.parameters.Pn) && this.misses > this.parameters.Pn ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.un && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Dn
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
              Vn: this.parameters.Vn,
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

    function Pm() {
      (0, Km.e)(gm.t.Qte, Dm ? gm.t.Qte : 0), Dm ? Xm.k.LK("qteStateUpdated", Dm.getState()) : Xm.k.LK("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class tm {
      constructor(mm, xm) {
        this.resultPromise = mm, this.tearDownQTE = xm
      }
      static create(mm, xm, Qm) {
        const am = Promise.race([mm, xm]);
        return new tm(am, Qm)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Jm {
      static queueQTE(mm, xm, Qm) {
        let am, Xm;
        const Om = new Promise((mm => {
            am = mm
          })),
          nm = new Promise((mm => {
            Xm = () => {
              mm("qteTornDown")
            }
          })),
          gm = Promise.race([Om, nm]).then((() => {})),
          Ym = new ym(mm, xm, Qm, Xm, gm, am);
        return Vm.set(mm, Ym), bm.enqueue(Ym), Dm || this.processNextQTE(), tm.create(Om, nm, Xm)
      }
      static async processNextQTE() {
        if (Dm || bm.isEmpty()) return void(bm.isEmpty() && Dm && (Dm = null, Pm()));
        const mm = await bm.dequeue();
        if (!Vm.has(mm.id)) return void await this.processNextQTE();
        Vm.delete(mm.id);
        const xm = new Fm(mm.id, mm.type, mm.parameters, mm.resolveRequest, mm.onDonePromise, mm.tearDownNotification);
        Dm = xm, Pm();
        try {
          await xm.waitUntilDone()
        } catch (Qm) {
          console.error("Error while waiting for QTE to resolve:", Qm.stack)
        }
        Dm === xm && (Dm.cleanup(), Dm = null, Pm()), await this.processNextQTE()
      }
      static cancelQTE(mm) {
        if (Dm && Dm.id === mm) return Dm.tearDown(), Dm = null, Pm(), void this.processNextQTE();
        const xm = Vm.get(mm);
        xm && (Vm.delete(mm), xm.tearDownNotification())
      }
      static getCurrentState() {
        return Dm ? Dm.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Dm && (Dm.tearDown(), Dm = null), Vm.forEach(((mm, xm) => {
          this.cancelQTE(xm)
        })), bm.emptyQueue(), Vm.clear(), Pm()
      }
    }
  },
  8591: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm,
      g: () => am,
      i: () => Om,
      l: () => Ym,
      p: () => nm
    });
    const am = ["sine", "triangle", "square", "sawtooth"],
      Xm = 55,
      Om = {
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

    function nm(mm) {
      return "string" !== typeof mm ? mm : Object.hasOwn(Om, mm) ? Om[mm] : null
    }

    function gm(mm, xm, Qm) {
      return Math.min(Qm, Math.max(xm, mm))
    }

    function Ym(mm) {
      const xm = gm(mm.durationMs, 10, 500),
        Qm = gm(mm.attackMs, 0, xm),
        {
          intonation: Xm
        } = mm;
      return {
        waveform: am.includes(mm.waveform) ? mm.waveform : "sine",
        pitchHz: gm(mm.pitchHz, 20, 4e3),
        glideSemitones: gm(mm.glideSemitones, -24, 24),
        durationMs: xm,
        attackMs: Qm,
        releaseMs: gm(mm.releaseMs, 0, xm - Qm),
        lowpassHz: null === mm.lowpassHz ? null : gm(mm.lowpassHz, 20, 2e4),
        volume: gm(mm.volume, 0, 2),
        intonation: {
          variationSemitones: gm(Xm.variationSemitones, 0, 6),
          declineSemitones: gm(Xm.declineSemitones, 0, 12),
          questionRiseSemitones: gm(Xm.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: gm(Xm.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: gm(mm.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
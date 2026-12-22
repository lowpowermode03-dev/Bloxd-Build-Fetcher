export const id = 118;
export const ids = [118];
export const modules = {
  7829: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Uk,
      h: () => gk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(1424),
      Hk = Gk(7834),
      Jk = Gk(2548),
      dk = Gk(4249),
      Zk = Gk(7837),
      jk = Gk(1322);
    const Mk = new WeakMap;
    let nk = 0;

    function ek(kk) {
      let mk = Mk.get(kk);
      return void 0 === mk && (mk = nk++, Mk.set(kk, mk)), mk
    }

    function Xk(kk) {
      let {
        piece: mk
      } = kk;
      return "space" === mk.kind ? (0, jk.jsx)(jk.Fragment, {
        children: mk.text
      }) : (0, jk.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${mk.delayMs}ms`
        },
        children: (0, jk.jsx)(Hk.b, {
          text: "icon" === mk.kind ? `[[${mk.icon}]]` : mk.text
        })
      })
    }

    function Uk(kk) {
      let {
        display: mk
      } = kk;
      const {
        selectedLanguage: Gk
      } = (0, xk.F)(), Qk = (0, ck.useMemo)((() => (0, Zk.b)((0, Zk.c)(mk).plan.pieces)), [mk, Gk.code]);
      return (0, jk.jsxs)("div", {
        className: hk()("Dialogue", {
          DialogueAnimateIn: !1 !== mk.animateIn
        }),
        children: [mk.speakerName && (0, jk.jsx)(Jk.d, {
          text: mk.speakerName,
          className: "DialogueSpeaker"
        }), (0, jk.jsx)("p", {
          className: "DialogueLine",
          children: Qk.map(((kk, mk) => 1 === kk.length && "space" === kk[0].kind ? kk[0].text : (0, jk.jsx)("span", {
            className: "DialogueGlue",
            children: kk.map(((kk, mk) => (0, jk.jsx)(Xk, {
              piece: kk
            }, mk)))
          }, mk)))
        })]
      })
    }
    const gk = (0, ck.memo)((function() {
      const kk = (0, dk.n)("dialogue");
      return (0, jk.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: kk && (0, jk.jsx)(Uk, {
          display: kk
        }, ek(kk))
      })
    }))
  },
  7834: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(439),
      ck = Gk(2748),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        text: mk
      } = kk;
      const Gk = [];
      let Hk = "";
      return (0, hk.zc)(mk).forEach(((kk, mk) => {
        if ("string" === typeof kk || !(0, ck.d)(kk.icon)) return void(Hk += "string" === typeof kk ? kk : kk.icon);
        const hk = Math.max(0, Hk.trimEnd().search(/\S{1,12}$/));
        Gk.push((0, xk.jsxs)(Qk.Fragment, {
          children: [Hk.slice(0, hk), (0, xk.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Hk.slice(hk), (0, xk.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": kk.icon,
              children: (0, xk.jsx)(ck.b, {
                itemName: kk.icon,
                amount: 0
              })
            })]
          })]
        }, mk)), Hk = ""
      })), Gk.push(Hk), (0, xk.jsx)(xk.Fragment, {
        children: Gk
      })
    }
  },
  7758: (kk, mk, Gk) => {
    Gk.d(mk, {
      g: () => lk,
      d: () => gk
    });
    var Qk = Gk(68),
      hk = Gk(1905),
      ck = Gk(2548),
      xk = Gk(7764),
      Hk = Gk(1322);
    const Jk = (0, Qk.memo)((function(kk) {
      let {
        initialParameters: mk
      } = kk;
      const Gk = (0, Qk.useRef)(null),
        hk = (0, Qk.useRef)(null),
        Jk = (0, Qk.useRef)(0),
        dk = (0, Qk.useRef)(null),
        Zk = mk.description,
        jk = mk.Ah,
        {
          scale: Mk,
          rotation: nk
        } = null !== mk && void 0 !== mk ? mk : {},
        ek = (0, xk.g)();
      return (0, Qk.useEffect)((() => {
        const kk = ek.onFrame((() => {
          const kk = ek.getState();
          if (!kk.isActive || !Gk.current || !hk.current) return;
          const mk = kk.state;
          if (Gk.current.value = mk.progress, mk.clickCount > Jk.current) {
            Jk.current = mk.clickCount;
            const kk = hk.current;
            kk.classList.add("pulse"), dk.current = setTimeout((() => {
              kk.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(dk.current), kk()
        }
      }), [ek]), (0, Hk.jsx)(Hk.Fragment, {
        children: (0, Hk.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== Mk && {
              "--scale": Mk
            },
            ...null !== nk && {
              "--rotation": `${nk}deg`
            }
          },
          children: [(0, Hk.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: Gk
          }), (0, Hk.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: hk,
            children: (0, Hk.jsx)(ck.d, {
              text: [{
                icon: jk
              }]
            })
          }), (0, Hk.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, Hk.jsx)(ck.d, {
              text: Zk
            })
          })]
        })
      })
    }));
    var dk = Gk(1291),
      Zk = Gk.n(dk);
    const jk = 2 * Math.PI * 90,
      Mk = (0, Qk.memo)((function(kk) {
        let {
          initialParameters: mk
        } = kk;
        const Gk = (0, Qk.useRef)(null),
          hk = (0, Qk.useRef)(null),
          Jk = (0, Qk.useRef)(null),
          dk = mk.label,
          Mk = mk.icon,
          nk = mk.fh,
          {
            scale: ek,
            rotation: Xk,
            rh: Uk
          } = null !== mk && void 0 !== mk ? mk : {},
          gk = (0, xk.g)();
        return (0, Qk.useEffect)((() => {
          const kk = gk.onFrame((() => {
            var kk, mk;
            const Qk = gk.getState();
            if (!Qk.isActive || !hk.current) return;
            const ck = Qk.state,
              xk = null !== (kk = ck.timeRemaining) && void 0 !== kk ? kk : 0,
              Hk = null !== (mk = ck.Fh) && void 0 !== mk ? mk : 1,
              dk = jk * (1 - xk / Hk);
            hk.current.style.strokeDashoffset = `${dk}`, Gk.current && (Gk.current.style.opacity = xk > 0 ? "1" : "0"), Jk.current && nk && (Jk.current.textContent = `${(xk/1e3).toFixed(1)}s`)
          }));
          return () => {
            kk()
          }
        }), [gk, nk]), (0, Hk.jsxs)("div", {
          className: "QTETimedClick",
          ref: Gk,
          style: {
            ...null !== ek && {
              "--scale": ek
            },
            ...null !== Xk && {
              "--rotation": `${Xk}deg`
            }
          },
          children: [(0, Hk.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, Hk.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, Hk.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, Hk.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: jk,
                ref: hk
              })]
            }), (0, Hk.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, Hk.jsx)(ck.d, {
                text: [{
                  icon: Mk
                }],
                className: Zk()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: Uk
                })
              })
            })]
          }), (0, Hk.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, Hk.jsx)(ck.d, {
              text: dk,
              className: "QTETimedClickLabelText"
            }), nk && (0, Hk.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: Jk
            })]
          })]
        })
      })),
      nk = (0, Qk.memo)((function(kk) {
        let {
          initialParameters: mk
        } = kk;
        const Gk = (0, Qk.useRef)(null),
          hk = (0, Qk.useRef)(null),
          Jk = (0, Qk.useRef)(null),
          dk = (0, Qk.useRef)(!1),
          Zk = mk.description,
          jk = null === mk || void 0 === mk ? void 0 : mk.icon,
          Mk = (0, xk.g)();
        return (0, Qk.useEffect)((() => {
          const kk = Mk.onFrame((() => {
            const kk = Mk.getState();
            if (!kk.isActive) return;
            const mk = kk.state;
            if (Gk.current) {
              const kk = 100 * (mk.catchZonePosition - mk.kc / 2);
              Gk.current.style.left = `${kk}%`, Gk.current.style.width = 100 * mk.kc + "%", mk.isCatching !== dk.current && (dk.current = mk.isCatching, mk.isCatching ? Gk.current.classList.add("catching") : Gk.current.classList.remove("catching"))
            }
            hk.current && (hk.current.style.left = 100 * mk.moverPosition + "%"), Jk.current && (Jk.current.value = mk.progress)
          }));
          return () => {
            kk()
          }
        }), [Mk]), (0, Hk.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, Hk.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, Hk.jsx)(ck.d, {
              text: Zk
            })
          }), (0, Hk.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: Jk
          }), (0, Hk.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, Hk.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: Gk
            }), (0, Hk.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: hk,
              children: (0, Hk.jsx)("span", {
                children: jk && (0, Hk.jsx)(ck.d, {
                  text: [{
                    icon: jk,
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
    var ek = Gk(745);
    const Xk = (0, Qk.memo)((function(kk) {
        let {
          initialParameters: mk
        } = kk;
        const Gk = (0, Qk.useRef)(null),
          hk = mk.label,
          Jk = mk.Jc,
          {
            icon: dk,
            scale: Zk,
            rotation: jk
          } = null !== mk && void 0 !== mk ? mk : {},
          Mk = 100 * (.5 - Jk / 2),
          nk = 100 * Jk,
          Xk = (0, xk.g)();
        return (0, Qk.useEffect)((() => {
          const kk = Xk.onFrame((() => {
            const kk = Xk.getState();
            if (!kk.isActive || !Gk.current) return;
            const mk = kk.state;
            Gk.current.style.left = 100 * mk.markerPosition + "%"
          }));
          return () => {
            kk()
          }
        }), [Xk]), (0, Hk.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, ek.F)(Zk) && {
              "--scale": Zk
            },
            ...!(0, ek.F)(jk) && {
              "--rotation": `${jk}deg`
            }
          },
          children: [dk && (0, Hk.jsx)(ck.d, {
            text: [{
              icon: dk
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, Hk.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, Hk.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${Mk}%`,
                width: `${nk}%`
              }
            }), (0, Hk.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: Gk
            })]
          }), (0, Hk.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, Hk.jsx)(ck.d, {
              text: hk
            })
          })]
        })
      })),
      Uk = (0, Qk.memo)((function(kk) {
        let {
          initialParameters: mk
        } = kk;
        const Gk = (0, Qk.useRef)(null),
          [hk, Jk] = (0, Qk.useState)((() => new Array(mk.Zc).fill("pending"))),
          [dk, Zk] = (0, Qk.useState)((() => {
            const kk = mk.nc;
            return (0, ek.F)(kk) || kk <= 0 ? [] : new Array(kk).fill("pending")
          })),
          jk = mk.label,
          {
            icon: Mk
          } = mk,
          nk = (0, Qk.useRef)(0),
          Xk = (0, Qk.useRef)(0),
          Uk = (0, Qk.useRef)([]),
          gk = (0, xk.g)();
        return (0, Qk.useEffect)((() => {
          const kk = gk.onFrame((() => {
            const kk = gk.getState();
            if (!kk.isActive || !Gk.current) return;
            const mk = kk.state,
              Qk = 30 + 60 * mk.outerCircleProgress;
            if (Gk.current.setAttribute("r", String(Qk)), !0 === mk.lastClickResult && mk.successes > nk.current) {
              Gk.current.classList.remove("QTERhythmClickOuterCircle--miss"), Gk.current.classList.add("QTERhythmClickOuterCircle--hit");
              const kk = setTimeout((() => {
                var kk;
                null === (kk = Gk.current) || void 0 === kk || kk.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              Uk.current.push(kk)
            } else if (!1 === mk.lastClickResult && mk.misses > Xk.current) {
              Gk.current.classList.remove("QTERhythmClickOuterCircle--hit"), Gk.current.classList.add("QTERhythmClickOuterCircle--miss");
              const kk = setTimeout((() => {
                var kk;
                null === (kk = Gk.current) || void 0 === kk || kk.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              Uk.current.push(kk)
            }
            mk.successes === nk.current && mk.misses === Xk.current || (nk.current = mk.successes, Xk.current = mk.misses, Jk((kk => {
              const Gk = [...kk];
              for (let Qk = 0; Qk < mk.Zc; Qk++) Gk[Qk] = Qk < mk.successes ? "success" : "pending";
              return Gk
            })), Zk((kk => {
              if (0 === kk.length) return kk;
              const Gk = [...kk];
              for (let Qk = 0; Qk < Gk.length; Qk++) Gk[Qk] = Qk < mk.misses ? "miss" : "pending";
              return Gk
            })))
          }));
          return () => {
            kk();
            for (const kk of Uk.current) clearTimeout(kk);
            Uk.current = []
          }
        }), [gk]), (0, Hk.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, Hk.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: hk.map(((kk, mk) => (0, Hk.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === kk ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, mk)))
          }), (0, Hk.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, Hk.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, Hk.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, Hk.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: Gk
              })]
            }), Mk && (0, Hk.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, Hk.jsx)(ck.d, {
                text: [{
                  icon: Mk
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), dk.length > 0 && (0, Hk.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: dk.map(((kk, mk) => (0, Hk.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === kk ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, mk)))
          }), (0, Hk.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, Hk.jsx)(ck.d, {
              text: jk
            })
          })]
        })
      }));

    function gk(kk) {
      let {
        qte: mk
      } = kk;
      switch (mk.type) {
        case "progressBar":
          return (0, Hk.jsx)(Jk, {
            initialParameters: mk.parameters
          });
        case "timedClick":
          return (0, Hk.jsx)(Mk, {
            initialParameters: mk.parameters
          });
        case "gravityBar":
          return (0, Hk.jsx)(nk, {
            initialParameters: mk.parameters
          });
        case "precisionBar":
          return (0, Hk.jsx)(Xk, {
            initialParameters: mk.parameters
          });
        case "rhythmClick":
          return (0, Hk.jsx)(Uk, {
            initialParameters: mk.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const lk = (0, Qk.memo)((function() {
      const [kk, mk] = (0, Qk.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, hk.h)("qteStateUpdated", (kk => {
        mk(kk)
      })), kk.isActive && kk.type ? (0, Hk.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, Hk.jsx)(gk, {
          qte: kk
        })
      }) : null
    }))
  },
  7764: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      g: () => Jk
    });
    var Qk = Gk(68),
      hk = Gk(1553),
      ck = Gk(7768);
    const xk = {
        getState: () => ck.c.getCurrentState(),
        onFrame: hk.Q
      },
      Hk = (0, Qk.createContext)(xk);

    function Jk() {
      return (0, Qk.useContext)(Hk)
    }
  },
  7837: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => wk,
      c: () => ak
    });
    var Qk = Gk(7842),
      hk = Gk(439);
    const ck = 120,
      xk = 260,
      Hk = 1.15,
      Jk = 1.2,
      dk = 2,
      Zk = 1.08,
      jk = .8,
      Mk = .95,
      nk = 8,
      ek = "[\"')\\]\u300d\u300f\uff09]*",
      Xk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${ek}$`),
      Uk = new RegExp(`[?\uff1f]${ek}$`),
      gk = new RegExp(`[!\uff01]${ek}$`),
      lk = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      pk = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      qk = new RegExp(`[${pk}]`),
      Ck = new RegExp(`[${pk}]|[^${pk}]+`, "g"),
      Rk = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Pk(kk) {
      let mk = 2166136261;
      for (let Gk = 0; Gk < kk.length; Gk++) mk ^= kk.charCodeAt(Gk), mk = Math.imul(mk, 16777619);
      return (mk >>> 0) / 4294967295 * 2 - 1
    }

    function Lk(kk) {
      var mk;
      if (qk.test(kk)) return 1;
      const Gk = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Qk = Gk.replace(/[^0-9]/g, "");
      if (Qk.length > 0 && !/\p{L}/u.test(Gk)) return Math.min(Qk.length, 4);
      const hk = null !== (mk = Gk.match(Rk)) && void 0 !== mk ? mk : [];
      if (0 === hk.length) {
        var ck, xk;
        const kk = null !== (ck = null === (xk = Gk.match(/\p{L}/gu)) || void 0 === xk ? void 0 : xk.length) && void 0 !== ck ? ck : 0;
        return 0 === kk ? 0 : Math.min(Math.max(1, Math.round(kk / 2.5)), nk)
      }
      const Hk = Gk.replace(/[^\p{L}]/gu, ""),
        Jk = hk.length > 1 && "e" === hk.at(-1) && Hk.endsWith("e") && !Hk.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(kk.replace(/[^\p{L}]/gu, ""));
      return Math.min(hk.length - (Jk ? 1 : 0), nk)
    }

    function ik(kk) {
      return kk.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Ik(kk) {
      const mk = kk.replace(/[^\p{L}]/gu, "");
      return mk.length >= 2 && mk === mk.toUpperCase() && mk !== mk.toLowerCase()
    }

    function Tk(kk, mk) {
      var Gk;
      const nk = mk && (0, Qk.k)(mk),
        ek = null !== (Gk = null === nk || void 0 === nk ? void 0 : nk.syllableMs) && void 0 !== Gk ? Gk : Qk.d,
        pk = function(kk) {
          const mk = [];
          for (const Qk of (0, hk.zc)(kk))
            if ("string" === typeof Qk)
              for (const kk of Qk.split(/(\s+)/)) {
                if ("" === kk) continue;
                if (/^\s+$/.test(kk)) {
                  mk.push({
                    kind: "space",
                    text: kk
                  });
                  continue
                }
                if (!qk.test(kk)) {
                  mk.push({
                    kind: "word",
                    text: kk,
                    delayMs: 0
                  });
                  continue
                }
                let Qk = !0;
                for (const hk of null !== (Gk = kk.match(Ck)) && void 0 !== Gk ? Gk : []) {
                  var Gk;
                  const kk = mk.at(-1);
                  Qk || "word" !== (null === kk || void 0 === kk ? void 0 : kk.kind) || qk.test(hk) || /[\p{L}\p{N}]/u.test(hk) ? (Qk || mk.push({
                    kind: "space",
                    text: "\u200b"
                  }), mk.push({
                    kind: "word",
                    text: hk,
                    delayMs: 0
                  }), Qk = !1) : kk.text += hk
                }
              } else mk.push({
                kind: "icon",
                text: Qk.icon,
                delayMs: 0
              });
          return mk
        }(kk),
        Rk = [];
      let Tk = [];
      for (const Qk of pk) "space" !== Qk.kind && (Tk.push(Qk), Xk.test(Qk.text) && (Rk.push(Tk), Tk = []));
      Rk.push(Tk);
      const vk = [];
      let Sk = 0;
      for (const Qk of Rk) {
        var uk, Dk;
        const kk = null !== (uk = null === (Dk = Qk.at(-1)) || void 0 === Dk ? void 0 : Dk.text) && void 0 !== uk ? uk : "",
          mk = Uk.test(kk),
          Gk = gk.test(kk),
          hk = Qk.map((kk => "word" === kk.kind ? Lk(kk.text) : 1)),
          pk = hk.findLastIndex((kk => kk > 0));
        for (const [Uk, gk] of Qk.entries()) {
          const kk = "word" === gk.kind,
            Qk = hk[Uk];
          gk.delayMs = Sk;
          for (let hk = 0; nk && hk < Qk; hk++) {
            const {
              intonation: ck
            } = nk;
            let xk = pk > 0 ? -ck.declineSemitones * (Uk / pk) : 0;
            xk += Pk(`${ik(gk.text)}|${hk}`) * ck.variationSemitones;
            const Xk = Math.min(1, ck.variationSemitones);
            let lk = nk.glideSemitones,
              qk = 1;
            Gk && (xk += ck.exclaimLiftSemitones, qk *= Hk), mk && Uk === pk && (xk += ck.questionRiseSemitones * (Qk > 1 ? .5 + .5 * hk / (Qk - 1) : 1), hk === Qk - 1 && (lk = Math.abs(lk) + ck.questionRiseSemitones / 2)), kk && Ik(gk.text) && (xk += dk * Xk, qk *= Jk), Qk > 1 && 0 === hk && (xk += jk * Xk, qk *= Zk), vk.push({
              atMs: Sk + hk * ek,
              semitones: xk,
              glideSemitones: lk,
              durationMs: hk < Qk - 1 ? Math.min(nk.durationMs, ek * Mk) : nk.durationMs,
              level: qk
            })
          }
          Sk += Qk * ek + (Xk.test(gk.text) ? xk : lk.test(gk.text) ? ck : 0)
        }
      }
      return {
        pieces: pk.map((kk => "space" === kk.kind ? kk : "icon" === kk.kind ? {
          kind: "icon",
          icon: kk.text,
          delayMs: kk.delayMs
        } : {
          kind: "word",
          text: kk.text,
          delayMs: kk.delayMs
        })),
        blips: vk
      }
    }
    var vk = Gk(1424),
      Sk = Gk(1480),
      uk = Gk(2581);

    function Dk(kk) {
      if ("string" === typeof kk) return kk;
      const mk = Sk.e.get().getCurrentLanguageCode();
      return (0, vk.t)(mk, kk.translationKey, (0, vk.q)(kk.params, uk.d.shown))
    }

    function ak(kk) {
      const mk = void 0 === kk.voice ? null : (0, Qk.l)(kk.voice),
        Gk = mk && (0, Qk.k)(mk);
      return {
        plan: Tk(Dk(kk.line), Gk),
        synth: Gk
      }
    }

    function wk(kk) {
      const mk = [];
      let Gk = [];
      for (const [hk, ck] of kk.entries()) {
        var Qk;
        "space" === ck.kind && (" " !== ck.text || "icon" !== (null === (Qk = kk[hk + 1]) || void 0 === Qk ? void 0 : Qk.kind)) ? (Gk.length > 0 && mk.push(Gk), mk.push([ck]), Gk = []) : Gk.push(ck)
      }
      return Gk.length > 0 && mk.push(Gk), mk
    }
  },
  7768: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => qk,
      e: () => gk
    });
    var Qk = Gk(1689),
      hk = Gk(27);
    var ck = Gk(450);
    var xk = Gk(745);
    var Hk = Gk(4210),
      Jk = Gk(7773),
      dk = Gk(7799),
      Zk = Gk(7637);
    class jk {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        this.id = kk, this.type = mk, this.parameters = Gk, this.tearDownNotification = Qk, this.onDonePromise = hk, this.resolveRequest = ck
      }
    }
    const Mk = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class nk {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        this.id = kk, this.type = mk, this.parameters = Gk, this.resolveRequest = Qk, this.onDonePromise = hk, this.tearDownNotification = ck, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const xk = gk[mk];
        if (!xk) throw console.error(`No QTE implementation registered for type: ${mk}`), new Error(`No QTE implementation registered for type: ${mk}`);
        this.implementation = new xk(Gk, (kk => {
          this.isCompleted = !0, this.resolveRequest(kk)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = hk.l.subscribe("QTEMouseState", (kk => {
          let {
            isDown: mk
          } = kk;
          this.isCompleted || this.implementation.handleMouseInput(mk)
        })), this.stopInputActions = (0, dk.h)((kk => {
          this.isCompleted || !Mk.has(kk.action) && !(0, dk.e)(kk) || this.implementation.handleMouseInput(kk.down)
        })), this.tickSub = hk.l.subscribe("noaTick", (kk => {
          if (this.isCompleted) return;
          const mk = kk / 1e3;
          this.implementation.handleTick(mk)
        })), this.stopShellTicks = (0, Jk.x)((() => {
          this.isCompleted || this.implementation.handleTick(Hk.v / 1e3)
        }))
      }
      cleanup() {
        var kk, mk;
        this.mouseSub && (hk.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (kk = this.stopInputActions) || void 0 === kk || kk.call(this), this.stopInputActions = null, null === (mk = this.stopShellTicks) || void 0 === mk || mk.call(this), this.stopShellTicks = null, this.tickSub && (hk.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const ek = new Qk.c,
      Xk = new Map;
    let Uk = null;
    const gk = {
      progressBar: class {
        constructor(kk, mk, Gk) {
          var Qk, hk, ck, xk;
          this.resolveRequest = mk, this.tearDownNotification = Gk, this.progress = 0, this.Wh = void 0, this.Vh = void 0, this.zh = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Hk = kk;
          this.Wh = null !== (Qk = Hk.Wh) && void 0 !== Qk ? Qk : .075, this.Vh = null !== (hk = Hk.Vh) && void 0 !== hk ? hk : 1, this.progress = null !== (ck = Hk.Nh) && void 0 !== ck ? ck : 30, this.zh = null !== (xk = Hk.zh) && void 0 !== xk && xk, this.parameters = Hk
        }
        handleMouseInput(kk) {
          kk && !this.isCompleted && (this.clickCount++, this.progress += this.Vh, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Wh, this.zh && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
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
        constructor(kk, mk, Gk) {
          var Qk;
          this.resolveRequest = mk, this.tearDownNotification = Gk, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = kk, this.timeWindowMs = null !== (Qk = this.parameters.Fh) && void 0 !== Qk ? Qk : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(kk) {
          if (!kk || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          const kk = Date.now() - this.startTime,
            mk = Math.max(0, this.timeWindowMs - kk);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: mk,
              Fh: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(kk, mk, Gk) {
          var Qk;
          this.resolveRequest = mk, this.tearDownNotification = Gk, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const hk = kk;
          this.parameters = {
            ...hk,
            kc: ck.d.clamp(hk.kc, .05, 1)
          }, this.progress = null !== (Qk = hk.Nh) && void 0 !== Qk ? Qk : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(kk) {
          this.isMouseDown = kk
        }
        handleTick(kk) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(kk))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const kk = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += kk * this.parameters.mc * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const kk = ck.d.clamp(1 - .7 * this.parameters.Gc, 0, 1.4);
          return Math.floor(60 * kk + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Qc : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = ck.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const kk = this.parameters.kc / 2,
            mk = kk,
            Gk = 1 - kk;
          this.catchZonePosition <= mk ? (this.catchZonePosition = mk, this.catchZoneVelocity = 0) : this.catchZonePosition >= Gk && (this.catchZonePosition = Gk, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const kk = this.parameters.kc / 2;
          return this.moverPosition >= this.catchZonePosition - kk && this.moverPosition <= this.catchZonePosition + kk
        }
        updateProgress(kk) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.hc * kk : this.progress -= this.parameters.xc * kk, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.zh && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              kc: this.parameters.kc,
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
        constructor(kk, mk, Gk) {
          var Qk, hk, xk, Hk, Jk;
          this.resolveRequest = mk, this.tearDownNotification = Gk, this.startTime = void 0, this.speed = void 0, this.Jc = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const dk = kk;
          this.parameters = {
            ...dk,
            speed: null !== (Qk = dk.speed) && void 0 !== Qk ? Qk : .5,
            Jc: ck.d.clamp(dk.Jc, .05, 1),
            label: null !== (hk = dk.label) && void 0 !== hk ? hk : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (xk = dk.icon) && void 0 !== xk ? xk : null,
            scale: null !== (Hk = dk.scale) && void 0 !== Hk ? Hk : 1,
            rotation: null !== (Jk = dk.rotation) && void 0 !== Jk ? Jk : 0
          }, this.speed = this.parameters.speed, this.Jc = this.parameters.Jc, this.startTime = Date.now()
        }
        handleMouseInput(kk) {
          if (kk) {
            this.updateMarkerPosition();
            const kk = Math.abs(this.markerPosition - .5) <= this.Jc / 2;
            this.complete(kk)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const kk = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = kk <= .5 ? 2 * kk : 2 - 2 * kk
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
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
        constructor(kk, mk, Gk) {
          this.resolveRequest = mk, this.tearDownNotification = Gk, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = kk, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(kk) {
          if (!kk || this.isCompleted) return;
          const mk = this.getOuterCircleProgress();
          if (mk <= this.parameters.Mc && mk >= -this.parameters.Mc) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Zc) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, xk.F)(this.parameters.nc) && this.misses > this.parameters.nc ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Mc && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.jc
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Zc: this.parameters.Zc,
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

    function lk() {
      (0, Zk.j)(Hk.z.Qte, Uk ? Hk.z.Qte : 0), Uk ? hk.l.Ij("qteStateUpdated", Uk.getState()) : hk.l.Ij("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class pk {
      constructor(kk, mk) {
        this.resultPromise = kk, this.tearDownQTE = mk
      }
      static create(kk, mk, Gk) {
        const Qk = Promise.race([kk, mk]);
        return new pk(Qk, Gk)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class qk {
      static queueQTE(kk, mk, Gk) {
        let Qk, hk;
        const ck = new Promise((kk => {
            Qk = kk
          })),
          xk = new Promise((kk => {
            hk = () => {
              kk("qteTornDown")
            }
          })),
          Hk = Promise.race([ck, xk]).then((() => {})),
          Jk = new jk(kk, mk, Gk, hk, Hk, Qk);
        return Xk.set(kk, Jk), ek.enqueue(Jk), Uk || this.processNextQTE(), pk.create(ck, xk, hk)
      }
      static async processNextQTE() {
        if (Uk || ek.isEmpty()) return void(ek.isEmpty() && Uk && (Uk = null, lk()));
        const kk = await ek.dequeue();
        if (!Xk.has(kk.id)) return void await this.processNextQTE();
        Xk.delete(kk.id);
        const mk = new nk(kk.id, kk.type, kk.parameters, kk.resolveRequest, kk.onDonePromise, kk.tearDownNotification);
        Uk = mk, lk();
        try {
          await mk.waitUntilDone()
        } catch (Gk) {
          console.error("Error while waiting for QTE to resolve:", Gk.stack)
        }
        Uk === mk && (Uk.cleanup(), Uk = null, lk()), await this.processNextQTE()
      }
      static cancelQTE(kk) {
        if (Uk && Uk.id === kk) return Uk.tearDown(), Uk = null, lk(), void this.processNextQTE();
        const mk = Xk.get(kk);
        mk && (Xk.delete(kk), mk.tearDownNotification())
      }
      static getCurrentState() {
        return Uk ? Uk.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Uk && (Uk.tearDown(), Uk = null), Xk.forEach(((kk, mk) => {
          this.cancelQTE(mk)
        })), ek.emptyQueue(), Xk.clear(), lk()
      }
    }
  },
  7842: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => Qk,
      j: () => ck,
      k: () => Jk,
      l: () => xk
    });
    const Qk = ["sine", "triangle", "square", "sawtooth"],
      hk = 55,
      ck = {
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

    function xk(kk) {
      return "string" !== typeof kk ? kk : Object.hasOwn(ck, kk) ? ck[kk] : null
    }

    function Hk(kk, mk, Gk) {
      return Math.min(Gk, Math.max(mk, kk))
    }

    function Jk(kk) {
      const mk = Hk(kk.durationMs, 10, 500),
        Gk = Hk(kk.attackMs, 0, mk),
        {
          intonation: hk
        } = kk;
      return {
        waveform: Qk.includes(kk.waveform) ? kk.waveform : "sine",
        pitchHz: Hk(kk.pitchHz, 20, 4e3),
        glideSemitones: Hk(kk.glideSemitones, -24, 24),
        durationMs: mk,
        attackMs: Gk,
        releaseMs: Hk(kk.releaseMs, 0, mk - Gk),
        lowpassHz: null === kk.lowpassHz ? null : Hk(kk.lowpassHz, 20, 2e4),
        volume: Hk(kk.volume, 0, 2),
        intonation: {
          variationSemitones: Hk(hk.variationSemitones, 0, 6),
          declineSemitones: Hk(hk.declineSemitones, 0, 12),
          questionRiseSemitones: Hk(hk.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Hk(hk.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Hk(kk.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
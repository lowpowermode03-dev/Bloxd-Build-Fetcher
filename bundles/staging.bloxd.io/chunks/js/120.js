export const id = 120;
export const ids = [120];
export const modules = {
  8131: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Wt,
      d: () => ft
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(1452),
      Lt = Bt(8136),
      Yt = Bt(2532),
      Dt = Bt(4414),
      dt = Bt(8145),
      xt = Bt(1338);
    const nt = new WeakMap;
    let Ut = 0;

    function Mt(tt) {
      let rt = nt.get(tt);
      return void 0 === rt && (rt = Ut++, nt.set(tt, rt)), rt
    }

    function it(tt) {
      let {
        piece: rt
      } = tt;
      return "space" === rt.kind ? (0, xt.jsx)(xt.Fragment, {
        children: rt.text
      }) : (0, xt.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${rt.delayMs}ms`
        },
        children: (0, xt.jsx)(Lt.d, {
          text: "icon" === rt.kind ? `[[${rt.icon}]]` : rt.text
        })
      })
    }

    function Wt(tt) {
      let {
        display: rt
      } = tt;
      const {
        selectedLanguage: Bt
      } = (0, gt.B)(), kt = (0, Nt.useMemo)((() => (0, dt.c)((0, dt.g)(rt).plan.pieces)), [rt, Bt.code]);
      return (0, xt.jsxs)("div", {
        className: St()("Dialogue", {
          DialogueAnimateIn: !1 !== rt.animateIn
        }),
        children: [rt.speakerName && (0, xt.jsx)(Yt.c, {
          text: rt.speakerName,
          className: "DialogueSpeaker"
        }), (0, xt.jsx)("p", {
          className: "DialogueLine",
          children: kt.map(((tt, rt) => 1 === tt.length && "space" === tt[0].kind ? tt[0].text : (0, xt.jsx)("span", {
            className: "DialogueGlue",
            children: tt.map(((tt, rt) => (0, xt.jsx)(it, {
              piece: tt
            }, rt)))
          }, rt)))
        })]
      })
    }
    const ft = (0, Nt.memo)((function() {
      const tt = (0, Dt.n)("dialogue");
      return (0, xt.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: tt && (0, xt.jsx)(Wt, {
          display: tt
        }, Mt(tt))
      })
    }))
  },
  8136: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt
    });
    var kt = Bt(69),
      St = Bt(471),
      Nt = Bt(2755),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        text: rt
      } = tt;
      const Bt = [];
      let Lt = "";
      return (0, St.Lc)(rt).forEach(((tt, rt) => {
        if ("string" === typeof tt || !(0, Nt.g)(tt.icon)) return void(Lt += "string" === typeof tt ? tt : tt.icon);
        const St = Math.max(0, Lt.trimEnd().search(/\S{1,12}$/));
        Bt.push((0, gt.jsxs)(kt.Fragment, {
          children: [Lt.slice(0, St), (0, gt.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Lt.slice(St), (0, gt.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": tt.icon,
              children: (0, gt.jsx)(Nt.e, {
                itemName: tt.icon,
                amount: 0
              })
            })]
          })]
        }, rt)), Lt = ""
      })), Bt.push(Lt), (0, gt.jsx)(gt.Fragment, {
        children: Bt
      })
    }
  },
  8059: (tt, rt, Bt) => {
    Bt.d(rt, {
      g: () => Kt,
      d: () => ft
    });
    var kt = Bt(69),
      St = Bt(1895),
      Nt = Bt(2532),
      gt = Bt(8066),
      Lt = Bt(1338);
    const Yt = (0, kt.memo)((function(tt) {
      let {
        initialParameters: rt
      } = tt;
      const Bt = (0, kt.useRef)(null),
        St = (0, kt.useRef)(null),
        Yt = (0, kt.useRef)(0),
        Dt = (0, kt.useRef)(null),
        dt = rt.description,
        xt = rt.eN,
        {
          scale: nt,
          rotation: Ut
        } = null !== rt && void 0 !== rt ? rt : {},
        Mt = (0, gt.g)();
      return (0, kt.useEffect)((() => {
        const tt = Mt.onFrame((() => {
          const tt = Mt.getState();
          if (!tt.isActive || !Bt.current || !St.current) return;
          const rt = tt.state;
          if (Bt.current.value = rt.progress, rt.clickCount > Yt.current) {
            Yt.current = rt.clickCount;
            const tt = St.current;
            tt.classList.add("pulse"), Dt.current = setTimeout((() => {
              tt.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(Dt.current), tt()
        }
      }), [Mt]), (0, Lt.jsx)(Lt.Fragment, {
        children: (0, Lt.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== nt && {
              "--scale": nt
            },
            ...null !== Ut && {
              "--rotation": `${Ut}deg`
            }
          },
          children: [(0, Lt.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: Bt
          }), (0, Lt.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: St,
            children: (0, Lt.jsx)(Nt.c, {
              text: [{
                icon: xt
              }]
            })
          }), (0, Lt.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, Lt.jsx)(Nt.c, {
              text: dt
            })
          })]
        })
      })
    }));
    var Dt = Bt(1313),
      dt = Bt.n(Dt);
    const xt = 2 * Math.PI * 90,
      nt = (0, kt.memo)((function(tt) {
        let {
          initialParameters: rt
        } = tt;
        const Bt = (0, kt.useRef)(null),
          St = (0, kt.useRef)(null),
          Yt = (0, kt.useRef)(null),
          Dt = rt.label,
          nt = rt.icon,
          Ut = rt.GN,
          {
            scale: Mt,
            rotation: it,
            RN: Wt
          } = null !== rt && void 0 !== rt ? rt : {},
          ft = (0, gt.g)();
        return (0, kt.useEffect)((() => {
          const tt = ft.onFrame((() => {
            var tt, rt;
            const kt = ft.getState();
            if (!kt.isActive || !St.current) return;
            const Nt = kt.state,
              gt = null !== (tt = Nt.timeRemaining) && void 0 !== tt ? tt : 0,
              Lt = null !== (rt = Nt.vN) && void 0 !== rt ? rt : 1,
              Dt = xt * (1 - gt / Lt);
            St.current.style.strokeDashoffset = `${Dt}`, Bt.current && (Bt.current.style.opacity = gt > 0 ? "1" : "0"), Yt.current && Ut && (Yt.current.textContent = `${(gt/1e3).toFixed(1)}s`)
          }));
          return () => {
            tt()
          }
        }), [ft, Ut]), (0, Lt.jsxs)("div", {
          className: "QTETimedClick",
          ref: Bt,
          style: {
            ...null !== Mt && {
              "--scale": Mt
            },
            ...null !== it && {
              "--rotation": `${it}deg`
            }
          },
          children: [(0, Lt.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, Lt.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, Lt.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, Lt.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: xt,
                ref: St
              })]
            }), (0, Lt.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, Lt.jsx)(Nt.c, {
                text: [{
                  icon: nt
                }],
                className: dt()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: Wt
                })
              })
            })]
          }), (0, Lt.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, Lt.jsx)(Nt.c, {
              text: Dt,
              className: "QTETimedClickLabelText"
            }), Ut && (0, Lt.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: Yt
            })]
          })]
        })
      })),
      Ut = (0, kt.memo)((function(tt) {
        let {
          initialParameters: rt
        } = tt;
        const Bt = (0, kt.useRef)(null),
          St = (0, kt.useRef)(null),
          Yt = (0, kt.useRef)(null),
          Dt = (0, kt.useRef)(!1),
          dt = rt.description,
          xt = null === rt || void 0 === rt ? void 0 : rt.icon,
          nt = (0, gt.g)();
        return (0, kt.useEffect)((() => {
          const tt = nt.onFrame((() => {
            const tt = nt.getState();
            if (!tt.isActive) return;
            const rt = tt.state;
            if (Bt.current) {
              const tt = 100 * (rt.catchZonePosition - rt.tg / 2);
              Bt.current.style.left = `${tt}%`, Bt.current.style.width = 100 * rt.tg + "%", rt.isCatching !== Dt.current && (Dt.current = rt.isCatching, rt.isCatching ? Bt.current.classList.add("catching") : Bt.current.classList.remove("catching"))
            }
            St.current && (St.current.style.left = 100 * rt.moverPosition + "%"), Yt.current && (Yt.current.value = rt.progress)
          }));
          return () => {
            tt()
          }
        }), [nt]), (0, Lt.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, Lt.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, Lt.jsx)(Nt.c, {
              text: dt
            })
          }), (0, Lt.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: Yt
          }), (0, Lt.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, Lt.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: Bt
            }), (0, Lt.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: St,
              children: (0, Lt.jsx)("span", {
                children: xt && (0, Lt.jsx)(Nt.c, {
                  text: [{
                    icon: xt,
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
    var Mt = Bt(467);
    const it = (0, kt.memo)((function(tt) {
        let {
          initialParameters: rt
        } = tt;
        const Bt = (0, kt.useRef)(null),
          St = rt.label,
          Yt = rt.Lg,
          {
            icon: Dt,
            scale: dt,
            rotation: xt
          } = null !== rt && void 0 !== rt ? rt : {},
          nt = 100 * (.5 - Yt / 2),
          Ut = 100 * Yt,
          it = (0, gt.g)();
        return (0, kt.useEffect)((() => {
          const tt = it.onFrame((() => {
            const tt = it.getState();
            if (!tt.isActive || !Bt.current) return;
            const rt = tt.state;
            Bt.current.style.left = 100 * rt.markerPosition + "%"
          }));
          return () => {
            tt()
          }
        }), [it]), (0, Lt.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, Mt.D)(dt) && {
              "--scale": dt
            },
            ...!(0, Mt.D)(xt) && {
              "--rotation": `${xt}deg`
            }
          },
          children: [Dt && (0, Lt.jsx)(Nt.c, {
            text: [{
              icon: Dt
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, Lt.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, Lt.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${nt}%`,
                width: `${Ut}%`
              }
            }), (0, Lt.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: Bt
            })]
          }), (0, Lt.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, Lt.jsx)(Nt.c, {
              text: St
            })
          })]
        })
      })),
      Wt = (0, kt.memo)((function(tt) {
        let {
          initialParameters: rt
        } = tt;
        const Bt = (0, kt.useRef)(null),
          [St, Yt] = (0, kt.useState)((() => new Array(rt.Dg).fill("pending"))),
          [Dt, dt] = (0, kt.useState)((() => {
            const tt = rt.ng;
            return (0, Mt.D)(tt) || tt <= 0 ? [] : new Array(tt).fill("pending")
          })),
          xt = rt.label,
          {
            icon: nt
          } = rt,
          Ut = (0, kt.useRef)(0),
          it = (0, kt.useRef)(0),
          Wt = (0, kt.useRef)([]),
          ft = (0, gt.g)();
        return (0, kt.useEffect)((() => {
          const tt = ft.onFrame((() => {
            const tt = ft.getState();
            if (!tt.isActive || !Bt.current) return;
            const rt = tt.state,
              kt = 30 + 60 * rt.outerCircleProgress;
            if (Bt.current.setAttribute("r", String(kt)), !0 === rt.lastClickResult && rt.successes > Ut.current) {
              Bt.current.classList.remove("QTERhythmClickOuterCircle--miss"), Bt.current.classList.add("QTERhythmClickOuterCircle--hit");
              const tt = setTimeout((() => {
                var tt;
                null === (tt = Bt.current) || void 0 === tt || tt.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              Wt.current.push(tt)
            } else if (!1 === rt.lastClickResult && rt.misses > it.current) {
              Bt.current.classList.remove("QTERhythmClickOuterCircle--hit"), Bt.current.classList.add("QTERhythmClickOuterCircle--miss");
              const tt = setTimeout((() => {
                var tt;
                null === (tt = Bt.current) || void 0 === tt || tt.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              Wt.current.push(tt)
            }
            rt.successes === Ut.current && rt.misses === it.current || (Ut.current = rt.successes, it.current = rt.misses, Yt((tt => {
              const Bt = [...tt];
              for (let kt = 0; kt < rt.Dg; kt++) Bt[kt] = kt < rt.successes ? "success" : "pending";
              return Bt
            })), dt((tt => {
              if (0 === tt.length) return tt;
              const Bt = [...tt];
              for (let kt = 0; kt < Bt.length; kt++) Bt[kt] = kt < rt.misses ? "miss" : "pending";
              return Bt
            })))
          }));
          return () => {
            tt();
            for (const tt of Wt.current) clearTimeout(tt);
            Wt.current = []
          }
        }), [ft]), (0, Lt.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, Lt.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: St.map(((tt, rt) => (0, Lt.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === tt ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, rt)))
          }), (0, Lt.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, Lt.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, Lt.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, Lt.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: Bt
              })]
            }), nt && (0, Lt.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, Lt.jsx)(Nt.c, {
                text: [{
                  icon: nt
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), Dt.length > 0 && (0, Lt.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Dt.map(((tt, rt) => (0, Lt.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === tt ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, rt)))
          }), (0, Lt.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, Lt.jsx)(Nt.c, {
              text: xt
            })
          })]
        })
      }));

    function ft(tt) {
      let {
        qte: rt
      } = tt;
      switch (rt.type) {
        case "progressBar":
          return (0, Lt.jsx)(Yt, {
            initialParameters: rt.parameters
          });
        case "timedClick":
          return (0, Lt.jsx)(nt, {
            initialParameters: rt.parameters
          });
        case "gravityBar":
          return (0, Lt.jsx)(Ut, {
            initialParameters: rt.parameters
          });
        case "precisionBar":
          return (0, Lt.jsx)(it, {
            initialParameters: rt.parameters
          });
        case "rhythmClick":
          return (0, Lt.jsx)(Wt, {
            initialParameters: rt.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const Kt = (0, kt.memo)((function() {
      const [tt, rt] = (0, kt.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, St.e)("qteStateUpdated", (tt => {
        rt(tt)
      })), tt.isActive && tt.type ? (0, Lt.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, Lt.jsx)(ft, {
          qte: tt
        })
      }) : null
    }))
  },
  8066: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      g: () => Yt
    });
    var kt = Bt(69),
      St = Bt(1590),
      Nt = Bt(8070);
    const gt = {
        getState: () => Nt.e.getCurrentState(),
        onFrame: St.db
      },
      Lt = (0, kt.createContext)(gt);

    function Yt() {
      return (0, kt.useContext)(Lt)
    }
  },
  8145: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => st,
      g: () => pt
    });
    var kt = Bt(8150),
      St = Bt(471);
    const Nt = 120,
      gt = 260,
      Lt = 1.15,
      Yt = 1.2,
      Dt = 2,
      dt = 1.08,
      xt = .8,
      nt = .95,
      Ut = 8,
      Mt = "[\"')\\]\u300d\u300f\uff09]*",
      it = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Mt}$`),
      Wt = new RegExp(`[?\uff1f]${Mt}$`),
      ft = new RegExp(`[!\uff01]${Mt}$`),
      Kt = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Zt = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Xt = new RegExp(`[${Zt}]`),
      Qt = new RegExp(`[${Zt}]|[^${Zt}]+`, "g"),
      wt = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function ht(tt) {
      let rt = 2166136261;
      for (let Bt = 0; Bt < tt.length; Bt++) rt ^= tt.charCodeAt(Bt), rt = Math.imul(rt, 16777619);
      return (rt >>> 0) / 4294967295 * 2 - 1
    }

    function Ot(tt) {
      var rt;
      if (Xt.test(tt)) return 1;
      const Bt = tt.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        kt = Bt.replace(/[^0-9]/g, "");
      if (kt.length > 0 && !/\p{L}/u.test(Bt)) return Math.min(kt.length, 4);
      const St = null !== (rt = Bt.match(wt)) && void 0 !== rt ? rt : [];
      if (0 === St.length) {
        var Nt, gt;
        const tt = null !== (Nt = null === (gt = Bt.match(/\p{L}/gu)) || void 0 === gt ? void 0 : gt.length) && void 0 !== Nt ? Nt : 0;
        return 0 === tt ? 0 : Math.min(Math.max(1, Math.round(tt / 2.5)), Ut)
      }
      const Lt = Bt.replace(/[^\p{L}]/gu, ""),
        Yt = St.length > 1 && "e" === St.at(-1) && Lt.endsWith("e") && !Lt.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(tt.replace(/[^\p{L}]/gu, ""));
      return Math.min(St.length - (Yt ? 1 : 0), Ut)
    }

    function jt(tt) {
      return tt.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Pt(tt) {
      const rt = tt.replace(/[^\p{L}]/gu, "");
      return rt.length >= 2 && rt === rt.toUpperCase() && rt !== rt.toLowerCase()
    }

    function ct(tt, rt) {
      var Bt;
      const Ut = rt && (0, kt.m)(rt),
        Mt = null !== (Bt = null === Ut || void 0 === Ut ? void 0 : Ut.syllableMs) && void 0 !== Bt ? Bt : kt.c,
        Zt = function(tt) {
          const rt = [];
          for (const kt of (0, St.Lc)(tt))
            if ("string" === typeof kt)
              for (const tt of kt.split(/(\s+)/)) {
                if ("" === tt) continue;
                if (/^\s+$/.test(tt)) {
                  rt.push({
                    kind: "space",
                    text: tt
                  });
                  continue
                }
                if (!Xt.test(tt)) {
                  rt.push({
                    kind: "word",
                    text: tt,
                    delayMs: 0
                  });
                  continue
                }
                let kt = !0;
                for (const St of null !== (Bt = tt.match(Qt)) && void 0 !== Bt ? Bt : []) {
                  var Bt;
                  const tt = rt.at(-1);
                  kt || "word" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || Xt.test(St) || /[\p{L}\p{N}]/u.test(St) ? (kt || rt.push({
                    kind: "space",
                    text: "\u200b"
                  }), rt.push({
                    kind: "word",
                    text: St,
                    delayMs: 0
                  }), kt = !1) : tt.text += St
                }
              } else rt.push({
                kind: "icon",
                text: kt.icon,
                delayMs: 0
              });
          return rt
        }(tt),
        wt = [];
      let ct = [];
      for (const kt of Zt) "space" !== kt.kind && (ct.push(kt), it.test(kt.text) && (wt.push(ct), ct = []));
      wt.push(ct);
      const bt = [];
      let mt = 0;
      for (const kt of wt) {
        var yt, Ft;
        const tt = null !== (yt = null === (Ft = kt.at(-1)) || void 0 === Ft ? void 0 : Ft.text) && void 0 !== yt ? yt : "",
          rt = Wt.test(tt),
          Bt = ft.test(tt),
          St = kt.map((tt => "word" === tt.kind ? Ot(tt.text) : 1)),
          Zt = St.findLastIndex((tt => tt > 0));
        for (const [Wt, ft] of kt.entries()) {
          const tt = "word" === ft.kind,
            kt = St[Wt];
          ft.delayMs = mt;
          for (let St = 0; Ut && St < kt; St++) {
            const {
              intonation: Nt
            } = Ut;
            let gt = Zt > 0 ? -Nt.declineSemitones * (Wt / Zt) : 0;
            gt += ht(`${jt(ft.text)}|${St}`) * Nt.variationSemitones;
            const it = Math.min(1, Nt.variationSemitones);
            let Kt = Ut.glideSemitones,
              Xt = 1;
            Bt && (gt += Nt.exclaimLiftSemitones, Xt *= Lt), rt && Wt === Zt && (gt += Nt.questionRiseSemitones * (kt > 1 ? .5 + .5 * St / (kt - 1) : 1), St === kt - 1 && (Kt = Math.abs(Kt) + Nt.questionRiseSemitones / 2)), tt && Pt(ft.text) && (gt += Dt * it, Xt *= Yt), kt > 1 && 0 === St && (gt += xt * it, Xt *= dt), bt.push({
              atMs: mt + St * Mt,
              semitones: gt,
              glideSemitones: Kt,
              durationMs: St < kt - 1 ? Math.min(Ut.durationMs, Mt * nt) : Ut.durationMs,
              level: Xt
            })
          }
          mt += kt * Mt + (it.test(ft.text) ? gt : Kt.test(ft.text) ? Nt : 0)
        }
      }
      return {
        pieces: Zt.map((tt => "space" === tt.kind ? tt : "icon" === tt.kind ? {
          kind: "icon",
          icon: tt.text,
          delayMs: tt.delayMs
        } : {
          kind: "word",
          text: tt.text,
          delayMs: tt.delayMs
        })),
        blips: bt
      }
    }
    var bt = Bt(1452),
      mt = Bt(1503),
      yt = Bt(2579);

    function Ft(tt) {
      if ("string" === typeof tt) return tt;
      const rt = mt.d.get().getCurrentLanguageCode();
      return (0, bt.r)(rt, tt.translationKey, (0, bt.n)(tt.params, yt.c.shown))
    }

    function pt(tt) {
      const rt = void 0 === tt.voice ? null : (0, kt.q)(tt.voice),
        Bt = rt && (0, kt.m)(rt);
      return {
        plan: ct(Ft(tt.line), Bt),
        synth: Bt
      }
    }

    function st(tt) {
      const rt = [];
      let Bt = [];
      for (const [St, Nt] of tt.entries()) {
        var kt;
        "space" === Nt.kind && (" " !== Nt.text || "icon" !== (null === (kt = tt[St + 1]) || void 0 === kt ? void 0 : kt.kind)) ? (Bt.length > 0 && rt.push(Bt), rt.push([Nt]), Bt = []) : Bt.push(Nt)
      }
      return Bt.length > 0 && rt.push(Bt), rt
    }
  },
  8070: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Xt,
      i: () => ft
    });
    var kt = Bt(1730),
      St = Bt(19);
    var Nt = Bt(155);
    var gt = Bt(467);
    var Lt = Bt(4381),
      Yt = Bt(8079),
      Dt = Bt(8100),
      dt = Bt(7870);
    class xt {
      constructor(tt, rt, Bt, kt, St, Nt) {
        this.id = tt, this.type = rt, this.parameters = Bt, this.tearDownNotification = kt, this.onDonePromise = St, this.resolveRequest = Nt
      }
    }
    const nt = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Ut {
      constructor(tt, rt, Bt, kt, St, Nt) {
        this.id = tt, this.type = rt, this.parameters = Bt, this.resolveRequest = kt, this.onDonePromise = St, this.tearDownNotification = Nt, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const gt = ft[rt];
        if (!gt) throw console.error(`No QTE implementation registered for type: ${rt}`), new Error(`No QTE implementation registered for type: ${rt}`);
        this.implementation = new gt(Bt, (tt => {
          this.isCompleted = !0, this.resolveRequest(tt)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = St.g.subscribe("QTEMouseState", (tt => {
          let {
            isDown: rt
          } = tt;
          this.isCompleted || this.implementation.handleMouseInput(rt)
        })), this.stopInputActions = (0, Dt.g)((tt => {
          this.isCompleted || !nt.has(tt.action) && !(0, Dt.f)(tt) || this.implementation.handleMouseInput(tt.down)
        })), this.tickSub = St.g.subscribe("noaTick", (tt => {
          if (this.isCompleted) return;
          const rt = tt / 1e3;
          this.implementation.handleTick(rt)
        })), this.stopShellTicks = (0, Yt.u)((() => {
          this.isCompleted || this.implementation.handleTick(Lt.n / 1e3)
        }))
      }
      cleanup() {
        var tt, rt;
        this.mouseSub && (St.g.unsubscribe(this.mouseSub), this.mouseSub = null), null === (tt = this.stopInputActions) || void 0 === tt || tt.call(this), this.stopInputActions = null, null === (rt = this.stopShellTicks) || void 0 === rt || rt.call(this), this.stopShellTicks = null, this.tickSub && (St.g.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Mt = new kt.c,
      it = new Map;
    let Wt = null;
    const ft = {
      progressBar: class {
        constructor(tt, rt, Bt) {
          var kt, St, Nt, gt;
          this.resolveRequest = rt, this.tearDownNotification = Bt, this.progress = 0, this.zN = void 0, this.lN = void 0, this.oN = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Lt = tt;
          this.zN = null !== (kt = Lt.zN) && void 0 !== kt ? kt : .075, this.lN = null !== (St = Lt.lN) && void 0 !== St ? St : 1, this.progress = null !== (Nt = Lt.qN) && void 0 !== Nt ? Nt : 30, this.oN = null !== (gt = Lt.oN) && void 0 !== gt && gt, this.parameters = Lt
        }
        handleMouseInput(tt) {
          tt && !this.isCompleted && (this.clickCount++, this.progress += this.lN, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.zN, this.oN && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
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
        constructor(tt, rt, Bt) {
          var kt;
          this.resolveRequest = rt, this.tearDownNotification = Bt, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = tt, this.timeWindowMs = null !== (kt = this.parameters.vN) && void 0 !== kt ? kt : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(tt) {
          if (!tt || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
        }
        getState() {
          const tt = Date.now() - this.startTime,
            rt = Math.max(0, this.timeWindowMs - tt);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: rt,
              vN: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(tt, rt, Bt) {
          var kt;
          this.resolveRequest = rt, this.tearDownNotification = Bt, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const St = tt;
          this.parameters = {
            ...St,
            tg: Nt.c.clamp(St.tg, .05, 1)
          }, this.progress = null !== (kt = St.qN) && void 0 !== kt ? kt : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(tt) {
          this.isMouseDown = tt
        }
        handleTick(tt) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(tt))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const tt = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += tt * this.parameters.rg * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const tt = Nt.c.clamp(1 - .7 * this.parameters.Bg, 0, 1.4);
          return Math.floor(60 * tt + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.kg : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Nt.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const tt = this.parameters.tg / 2,
            rt = tt,
            Bt = 1 - tt;
          this.catchZonePosition <= rt ? (this.catchZonePosition = rt, this.catchZoneVelocity = 0) : this.catchZonePosition >= Bt && (this.catchZonePosition = Bt, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const tt = this.parameters.tg / 2;
          return this.moverPosition >= this.catchZonePosition - tt && this.moverPosition <= this.catchZonePosition + tt
        }
        updateProgress(tt) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Sg * tt : this.progress -= this.parameters.Ng * tt, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.oN && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              tg: this.parameters.tg,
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
        constructor(tt, rt, Bt) {
          var kt, St, gt, Lt, Yt;
          this.resolveRequest = rt, this.tearDownNotification = Bt, this.startTime = void 0, this.speed = void 0, this.Lg = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Dt = tt;
          this.parameters = {
            ...Dt,
            speed: null !== (kt = Dt.speed) && void 0 !== kt ? kt : .5,
            Lg: Nt.c.clamp(Dt.Lg, .05, 1),
            label: null !== (St = Dt.label) && void 0 !== St ? St : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (gt = Dt.icon) && void 0 !== gt ? gt : null,
            scale: null !== (Lt = Dt.scale) && void 0 !== Lt ? Lt : 1,
            rotation: null !== (Yt = Dt.rotation) && void 0 !== Yt ? Yt : 0
          }, this.speed = this.parameters.speed, this.Lg = this.parameters.Lg, this.startTime = Date.now()
        }
        handleMouseInput(tt) {
          if (tt) {
            this.updateMarkerPosition();
            const tt = Math.abs(this.markerPosition - .5) <= this.Lg / 2;
            this.complete(tt)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const tt = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = tt <= .5 ? 2 * tt : 2 - 2 * tt
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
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
        constructor(tt, rt, Bt) {
          this.resolveRequest = rt, this.tearDownNotification = Bt, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = tt, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(tt) {
          if (!tt || this.isCompleted) return;
          const rt = this.getOuterCircleProgress();
          if (rt <= this.parameters.xg && rt >= -this.parameters.xg) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Dg) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, gt.D)(this.parameters.ng) && this.misses > this.parameters.ng ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.xg && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.dg
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Dg: this.parameters.Dg,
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

    function Kt() {
      (0, dt.g)(Lt.r.Qte, Wt ? Lt.r.Qte : 0), Wt ? St.g.Fx("qteStateUpdated", Wt.getState()) : St.g.Fx("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Zt {
      constructor(tt, rt) {
        this.resultPromise = tt, this.tearDownQTE = rt
      }
      static create(tt, rt, Bt) {
        const kt = Promise.race([tt, rt]);
        return new Zt(kt, Bt)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Xt {
      static queueQTE(tt, rt, Bt) {
        let kt, St;
        const Nt = new Promise((tt => {
            kt = tt
          })),
          gt = new Promise((tt => {
            St = () => {
              tt("qteTornDown")
            }
          })),
          Lt = Promise.race([Nt, gt]).then((() => {})),
          Yt = new xt(tt, rt, Bt, St, Lt, kt);
        return it.set(tt, Yt), Mt.enqueue(Yt), Wt || this.processNextQTE(), Zt.create(Nt, gt, St)
      }
      static async processNextQTE() {
        if (Wt || Mt.isEmpty()) return void(Mt.isEmpty() && Wt && (Wt = null, Kt()));
        const tt = await Mt.dequeue();
        if (!it.has(tt.id)) return void await this.processNextQTE();
        it.delete(tt.id);
        const rt = new Ut(tt.id, tt.type, tt.parameters, tt.resolveRequest, tt.onDonePromise, tt.tearDownNotification);
        Wt = rt, Kt();
        try {
          await rt.waitUntilDone()
        } catch (Bt) {
          console.error("Error while waiting for QTE to resolve:", Bt.stack)
        }
        Wt === rt && (Wt.cleanup(), Wt = null, Kt()), await this.processNextQTE()
      }
      static cancelQTE(tt) {
        if (Wt && Wt.id === tt) return Wt.tearDown(), Wt = null, Kt(), void this.processNextQTE();
        const rt = it.get(tt);
        rt && (it.delete(tt), rt.tearDownNotification())
      }
      static getCurrentState() {
        return Wt ? Wt.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Wt && (Wt.tearDown(), Wt = null), it.forEach(((tt, rt) => {
          this.cancelQTE(rt)
        })), Mt.emptyQueue(), it.clear(), Kt()
      }
    }
  },
  8150: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      g: () => kt,
      j: () => Nt,
      m: () => Yt,
      q: () => gt
    });
    const kt = ["sine", "triangle", "square", "sawtooth"],
      St = 55,
      Nt = {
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

    function gt(tt) {
      return "string" !== typeof tt ? tt : Object.hasOwn(Nt, tt) ? Nt[tt] : null
    }

    function Lt(tt, rt, Bt) {
      return Math.min(Bt, Math.max(rt, tt))
    }

    function Yt(tt) {
      const rt = Lt(tt.durationMs, 10, 500),
        Bt = Lt(tt.attackMs, 0, rt),
        {
          intonation: St
        } = tt;
      return {
        waveform: kt.includes(tt.waveform) ? tt.waveform : "sine",
        pitchHz: Lt(tt.pitchHz, 20, 4e3),
        glideSemitones: Lt(tt.glideSemitones, -24, 24),
        durationMs: rt,
        attackMs: Bt,
        releaseMs: Lt(tt.releaseMs, 0, rt - Bt),
        lowpassHz: null === tt.lowpassHz ? null : Lt(tt.lowpassHz, 20, 2e4),
        volume: Lt(tt.volume, 0, 2),
        intonation: {
          variationSemitones: Lt(St.variationSemitones, 0, 6),
          declineSemitones: Lt(St.declineSemitones, 0, 12),
          questionRiseSemitones: Lt(St.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Lt(St.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Lt(tt.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
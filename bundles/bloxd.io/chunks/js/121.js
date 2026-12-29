export const id = 121;
export const ids = [121];
export const modules = {
  8437: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => fh,
      i: () => Xh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(1467),
      vh = Bh(8443),
      Zh = Bh(2601),
      Rh = Bh(4869),
      nh = Bh(8451),
      oh = Bh(1364);
    const Wh = new WeakMap;
    let Th = 0;

    function Hh(hh) {
      let bh = Wh.get(hh);
      return void 0 === bh && (bh = Th++, Wh.set(hh, bh)), bh
    }

    function th(hh) {
      let {
        piece: bh
      } = hh;
      return "space" === bh.kind ? (0, oh.jsx)(oh.Fragment, {
        children: bh.text
      }) : (0, oh.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${bh.delayMs}ms`
        },
        children: (0, oh.jsx)(vh.d, {
          text: "icon" === bh.kind ? `[[${bh.icon}]]` : bh.text
        })
      })
    }

    function fh(hh) {
      let {
        display: bh
      } = hh;
      const {
        selectedLanguage: Bh
      } = (0, Oh.D)(), xh = (0, kh.useMemo)((() => (0, nh.d)((0, nh.e)(bh).plan.pieces)), [bh, Bh.code]);
      return (0, oh.jsxs)("div", {
        className: Vh()("Dialogue", {
          DialogueAnimateIn: !1 !== bh.animateIn
        }),
        children: [bh.speakerName && (0, oh.jsx)(Zh.c, {
          text: bh.speakerName,
          className: "DialogueSpeaker"
        }), (0, oh.jsx)("p", {
          className: "DialogueLine",
          children: xh.map(((hh, bh) => 1 === hh.length && "space" === hh[0].kind ? hh[0].text : (0, oh.jsx)("span", {
            className: "DialogueGlue",
            children: hh.map(((hh, bh) => (0, oh.jsx)(th, {
              piece: hh
            }, bh)))
          }, bh)))
        })]
      })
    }
    const Xh = (0, kh.memo)((function() {
      const hh = (0, Rh.h)("dialogue");
      return (0, oh.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: hh && (0, oh.jsx)(fh, {
          display: hh
        }, Hh(hh))
      })
    }))
  },
  8443: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh
    });
    var xh = Bh(52),
      Vh = Bh(429),
      kh = Bh(2802),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        text: bh
      } = hh;
      const Bh = [];
      let vh = "";
      return (0, Vh.Hc)(bh).forEach(((hh, bh) => {
        if ("string" === typeof hh || !(0, kh.g)(hh.icon)) return void(vh += "string" === typeof hh ? hh : hh.icon);
        const Vh = Math.max(0, vh.trimEnd().search(/\S{1,12}$/));
        Bh.push((0, Oh.jsxs)(xh.Fragment, {
          children: [vh.slice(0, Vh), (0, Oh.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [vh.slice(Vh), (0, Oh.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": hh.icon,
              children: (0, Oh.jsx)(kh.e, {
                itemName: hh.icon,
                amount: 0
              })
            })]
          })]
        }, bh)), vh = ""
      })), Bh.push(vh), (0, Oh.jsx)(Oh.Fragment, {
        children: Bh
      })
    }
  },
  8358: (hh, bh, Bh) => {
    Bh.d(bh, {
      f: () => Kh,
      e: () => Xh
    });
    var xh = Bh(52),
      Vh = Bh(1910),
      kh = Bh(2601),
      Oh = Bh(8367),
      vh = Bh(1364);
    const Zh = (0, xh.memo)((function(hh) {
      let {
        initialParameters: bh
      } = hh;
      const Bh = (0, xh.useRef)(null),
        Vh = (0, xh.useRef)(null),
        Zh = (0, xh.useRef)(0),
        Rh = (0, xh.useRef)(null),
        nh = bh.description,
        oh = bh.NV,
        {
          scale: Wh,
          rotation: Th
        } = null !== bh && void 0 !== bh ? bh : {},
        Hh = (0, Oh.i)();
      return (0, xh.useEffect)((() => {
        const hh = Hh.onFrame((() => {
          const hh = Hh.getState();
          if (!hh.isActive || !Bh.current || !Vh.current) return;
          const bh = hh.state;
          if (Bh.current.value = bh.progress, bh.clickCount > Zh.current) {
            Zh.current = bh.clickCount;
            const hh = Vh.current;
            hh.classList.add("pulse"), Rh.current = setTimeout((() => {
              hh.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(Rh.current), hh()
        }
      }), [Hh]), (0, vh.jsx)(vh.Fragment, {
        children: (0, vh.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== Wh && {
              "--scale": Wh
            },
            ...null !== Th && {
              "--rotation": `${Th}deg`
            }
          },
          children: [(0, vh.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: Bh
          }), (0, vh.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: Vh,
            children: (0, vh.jsx)(kh.c, {
              text: [{
                icon: oh
              }]
            })
          }), (0, vh.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, vh.jsx)(kh.c, {
              text: nh
            })
          })]
        })
      })
    }));
    var Rh = Bh(1326),
      nh = Bh.n(Rh);
    const oh = 2 * Math.PI * 90,
      Wh = (0, xh.memo)((function(hh) {
        let {
          initialParameters: bh
        } = hh;
        const Bh = (0, xh.useRef)(null),
          Vh = (0, xh.useRef)(null),
          Zh = (0, xh.useRef)(null),
          Rh = bh.label,
          Wh = bh.icon,
          Th = bh.sV,
          {
            scale: Hh,
            rotation: th,
            qV: fh
          } = null !== bh && void 0 !== bh ? bh : {},
          Xh = (0, Oh.i)();
        return (0, xh.useEffect)((() => {
          const hh = Xh.onFrame((() => {
            var hh, bh;
            const xh = Xh.getState();
            if (!xh.isActive || !Vh.current) return;
            const kh = xh.state,
              Oh = null !== (hh = kh.timeRemaining) && void 0 !== hh ? hh : 0,
              vh = null !== (bh = kh.FV) && void 0 !== bh ? bh : 1,
              Rh = oh * (1 - Oh / vh);
            Vh.current.style.strokeDashoffset = `${Rh}`, Bh.current && (Bh.current.style.opacity = Oh > 0 ? "1" : "0"), Zh.current && Th && (Zh.current.textContent = `${(Oh/1e3).toFixed(1)}s`)
          }));
          return () => {
            hh()
          }
        }), [Xh, Th]), (0, vh.jsxs)("div", {
          className: "QTETimedClick",
          ref: Bh,
          style: {
            ...null !== Hh && {
              "--scale": Hh
            },
            ...null !== th && {
              "--rotation": `${th}deg`
            }
          },
          children: [(0, vh.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, vh.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, vh.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, vh.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: oh,
                ref: Vh
              })]
            }), (0, vh.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, vh.jsx)(kh.c, {
                text: [{
                  icon: Wh
                }],
                className: nh()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: fh
                })
              })
            })]
          }), (0, vh.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, vh.jsx)(kh.c, {
              text: Rh,
              className: "QTETimedClickLabelText"
            }), Th && (0, vh.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: Zh
            })]
          })]
        })
      })),
      Th = (0, xh.memo)((function(hh) {
        let {
          initialParameters: bh
        } = hh;
        const Bh = (0, xh.useRef)(null),
          Vh = (0, xh.useRef)(null),
          Zh = (0, xh.useRef)(null),
          Rh = (0, xh.useRef)(!1),
          nh = bh.description,
          oh = null === bh || void 0 === bh ? void 0 : bh.icon,
          Wh = (0, Oh.i)();
        return (0, xh.useEffect)((() => {
          const hh = Wh.onFrame((() => {
            const hh = Wh.getState();
            if (!hh.isActive) return;
            const bh = hh.state;
            if (Bh.current) {
              const hh = 100 * (bh.catchZonePosition - bh.cV / 2);
              Bh.current.style.left = `${hh}%`, Bh.current.style.width = 100 * bh.cV + "%", bh.isCatching !== Rh.current && (Rh.current = bh.isCatching, bh.isCatching ? Bh.current.classList.add("catching") : Bh.current.classList.remove("catching"))
            }
            Vh.current && (Vh.current.style.left = 100 * bh.moverPosition + "%"), Zh.current && (Zh.current.value = bh.progress)
          }));
          return () => {
            hh()
          }
        }), [Wh]), (0, vh.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, vh.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, vh.jsx)(kh.c, {
              text: nh
            })
          }), (0, vh.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: Zh
          }), (0, vh.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, vh.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: Bh
            }), (0, vh.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: Vh,
              children: (0, vh.jsx)("span", {
                children: oh && (0, vh.jsx)(kh.c, {
                  text: [{
                    icon: oh,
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
    var Hh = Bh(419);
    const th = (0, xh.memo)((function(hh) {
        let {
          initialParameters: bh
        } = hh;
        const Bh = (0, xh.useRef)(null),
          Vh = bh.label,
          Zh = bh.rV,
          {
            icon: Rh,
            scale: nh,
            rotation: oh
          } = null !== bh && void 0 !== bh ? bh : {},
          Wh = 100 * (.5 - Zh / 2),
          Th = 100 * Zh,
          th = (0, Oh.i)();
        return (0, xh.useEffect)((() => {
          const hh = th.onFrame((() => {
            const hh = th.getState();
            if (!hh.isActive || !Bh.current) return;
            const bh = hh.state;
            Bh.current.style.left = 100 * bh.markerPosition + "%"
          }));
          return () => {
            hh()
          }
        }), [th]), (0, vh.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, Hh.K)(nh) && {
              "--scale": nh
            },
            ...!(0, Hh.K)(oh) && {
              "--rotation": `${oh}deg`
            }
          },
          children: [Rh && (0, vh.jsx)(kh.c, {
            text: [{
              icon: Rh
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, vh.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, vh.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${Wh}%`,
                width: `${Th}%`
              }
            }), (0, vh.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: Bh
            })]
          }), (0, vh.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, vh.jsx)(kh.c, {
              text: Vh
            })
          })]
        })
      })),
      fh = (0, xh.memo)((function(hh) {
        let {
          initialParameters: bh
        } = hh;
        const Bh = (0, xh.useRef)(null),
          [Vh, Zh] = (0, xh.useState)((() => new Array(bh.MV).fill("pending"))),
          [Rh, nh] = (0, xh.useState)((() => {
            const hh = bh.hk;
            return (0, Hh.K)(hh) || hh <= 0 ? [] : new Array(hh).fill("pending")
          })),
          oh = bh.label,
          {
            icon: Wh
          } = bh,
          Th = (0, xh.useRef)(0),
          th = (0, xh.useRef)(0),
          fh = (0, xh.useRef)([]),
          Xh = (0, Oh.i)();
        return (0, xh.useEffect)((() => {
          const hh = Xh.onFrame((() => {
            const hh = Xh.getState();
            if (!hh.isActive || !Bh.current) return;
            const bh = hh.state,
              xh = 30 + 60 * bh.outerCircleProgress;
            if (Bh.current.setAttribute("r", String(xh)), !0 === bh.lastClickResult && bh.successes > Th.current) {
              Bh.current.classList.remove("QTERhythmClickOuterCircle--miss"), Bh.current.classList.add("QTERhythmClickOuterCircle--hit");
              const hh = setTimeout((() => {
                var hh;
                null === (hh = Bh.current) || void 0 === hh || hh.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              fh.current.push(hh)
            } else if (!1 === bh.lastClickResult && bh.misses > th.current) {
              Bh.current.classList.remove("QTERhythmClickOuterCircle--hit"), Bh.current.classList.add("QTERhythmClickOuterCircle--miss");
              const hh = setTimeout((() => {
                var hh;
                null === (hh = Bh.current) || void 0 === hh || hh.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              fh.current.push(hh)
            }
            bh.successes === Th.current && bh.misses === th.current || (Th.current = bh.successes, th.current = bh.misses, Zh((hh => {
              const Bh = [...hh];
              for (let xh = 0; xh < bh.MV; xh++) Bh[xh] = xh < bh.successes ? "success" : "pending";
              return Bh
            })), nh((hh => {
              if (0 === hh.length) return hh;
              const Bh = [...hh];
              for (let xh = 0; xh < Bh.length; xh++) Bh[xh] = xh < bh.misses ? "miss" : "pending";
              return Bh
            })))
          }));
          return () => {
            hh();
            for (const hh of fh.current) clearTimeout(hh);
            fh.current = []
          }
        }), [Xh]), (0, vh.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, vh.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Vh.map(((hh, bh) => (0, vh.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === hh ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, bh)))
          }), (0, vh.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, vh.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, vh.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, vh.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: Bh
              })]
            }), Wh && (0, vh.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, vh.jsx)(kh.c, {
                text: [{
                  icon: Wh
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), Rh.length > 0 && (0, vh.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: Rh.map(((hh, bh) => (0, vh.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === hh ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, bh)))
          }), (0, vh.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, vh.jsx)(kh.c, {
              text: oh
            })
          })]
        })
      }));

    function Xh(hh) {
      let {
        qte: bh
      } = hh;
      switch (bh.type) {
        case "progressBar":
          return (0, vh.jsx)(Zh, {
            initialParameters: bh.parameters
          });
        case "timedClick":
          return (0, vh.jsx)(Wh, {
            initialParameters: bh.parameters
          });
        case "gravityBar":
          return (0, vh.jsx)(Th, {
            initialParameters: bh.parameters
          });
        case "precisionBar":
          return (0, vh.jsx)(th, {
            initialParameters: bh.parameters
          });
        case "rhythmClick":
          return (0, vh.jsx)(fh, {
            initialParameters: bh.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const Kh = (0, xh.memo)((function() {
      const [hh, bh] = (0, xh.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, Vh.h)("qteStateUpdated", (hh => {
        bh(hh)
      })), hh.isActive && hh.type ? (0, vh.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, vh.jsx)(Xh, {
          qte: hh
        })
      }) : null
    }))
  },
  8367: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      i: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(1594),
      kh = Bh(8375);
    const Oh = {
        getState: () => kh.d.getCurrentState(),
        onFrame: Vh.yb
      },
      vh = (0, xh.createContext)(Oh);

    function Zh() {
      return (0, xh.useContext)(vh)
    }
  },
  8451: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Nh,
      e: () => ah
    });
    var xh = Bh(8454),
      Vh = Bh(429);
    const kh = 120,
      Oh = 260,
      vh = 1.15,
      Zh = 1.2,
      Rh = 2,
      nh = 1.08,
      oh = .8,
      Wh = .95,
      Th = 8,
      Hh = "[\"')\\]\u300d\u300f\uff09]*",
      th = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Hh}$`),
      fh = new RegExp(`[?\uff1f]${Hh}$`),
      Xh = new RegExp(`[!\uff01]${Hh}$`),
      Kh = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      mh = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      wh = new RegExp(`[${mh}]`),
      lh = new RegExp(`[${mh}]|[^${mh}]+`, "g"),
      Ch = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function ih(hh) {
      let bh = 2166136261;
      for (let Bh = 0; Bh < hh.length; Bh++) bh ^= hh.charCodeAt(Bh), bh = Math.imul(bh, 16777619);
      return (bh >>> 0) / 4294967295 * 2 - 1
    }

    function Yh(hh) {
      var bh;
      if (wh.test(hh)) return 1;
      const Bh = hh.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        xh = Bh.replace(/[^0-9]/g, "");
      if (xh.length > 0 && !/\p{L}/u.test(Bh)) return Math.min(xh.length, 4);
      const Vh = null !== (bh = Bh.match(Ch)) && void 0 !== bh ? bh : [];
      if (0 === Vh.length) {
        var kh, Oh;
        const hh = null !== (kh = null === (Oh = Bh.match(/\p{L}/gu)) || void 0 === Oh ? void 0 : Oh.length) && void 0 !== kh ? kh : 0;
        return 0 === hh ? 0 : Math.min(Math.max(1, Math.round(hh / 2.5)), Th)
      }
      const vh = Bh.replace(/[^\p{L}]/gu, ""),
        Zh = Vh.length > 1 && "e" === Vh.at(-1) && vh.endsWith("e") && !vh.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(hh.replace(/[^\p{L}]/gu, ""));
      return Math.min(Vh.length - (Zh ? 1 : 0), Th)
    }

    function Qh(hh) {
      return hh.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Lh(hh) {
      const bh = hh.replace(/[^\p{L}]/gu, "");
      return bh.length >= 2 && bh === bh.toUpperCase() && bh !== bh.toLowerCase()
    }

    function ph(hh, bh) {
      var Bh;
      const Th = bh && (0, xh.j)(bh),
        Hh = null !== (Bh = null === Th || void 0 === Th ? void 0 : Th.syllableMs) && void 0 !== Bh ? Bh : xh.e,
        mh = function(hh) {
          const bh = [];
          for (const xh of (0, Vh.Hc)(hh))
            if ("string" === typeof xh)
              for (const hh of xh.split(/(\s+)/)) {
                if ("" === hh) continue;
                if (/^\s+$/.test(hh)) {
                  bh.push({
                    kind: "space",
                    text: hh
                  });
                  continue
                }
                if (!wh.test(hh)) {
                  bh.push({
                    kind: "word",
                    text: hh,
                    delayMs: 0
                  });
                  continue
                }
                let xh = !0;
                for (const Vh of null !== (Bh = hh.match(lh)) && void 0 !== Bh ? Bh : []) {
                  var Bh;
                  const hh = bh.at(-1);
                  xh || "word" !== (null === hh || void 0 === hh ? void 0 : hh.kind) || wh.test(Vh) || /[\p{L}\p{N}]/u.test(Vh) ? (xh || bh.push({
                    kind: "space",
                    text: "\u200b"
                  }), bh.push({
                    kind: "word",
                    text: Vh,
                    delayMs: 0
                  }), xh = !1) : hh.text += Vh
                }
              } else bh.push({
                kind: "icon",
                text: xh.icon,
                delayMs: 0
              });
          return bh
        }(hh),
        Ch = [];
      let ph = [];
      for (const xh of mh) "space" !== xh.kind && (ph.push(xh), th.test(xh.text) && (Ch.push(ph), ph = []));
      Ch.push(ph);
      const dh = [];
      let Ih = 0;
      for (const xh of Ch) {
        var Jh, Sh;
        const hh = null !== (Jh = null === (Sh = xh.at(-1)) || void 0 === Sh ? void 0 : Sh.text) && void 0 !== Jh ? Jh : "",
          bh = fh.test(hh),
          Bh = Xh.test(hh),
          Vh = xh.map((hh => "word" === hh.kind ? Yh(hh.text) : 1)),
          mh = Vh.findLastIndex((hh => hh > 0));
        for (const [fh, Xh] of xh.entries()) {
          const hh = "word" === Xh.kind,
            xh = Vh[fh];
          Xh.delayMs = Ih;
          for (let Vh = 0; Th && Vh < xh; Vh++) {
            const {
              intonation: kh
            } = Th;
            let Oh = mh > 0 ? -kh.declineSemitones * (fh / mh) : 0;
            Oh += ih(`${Qh(Xh.text)}|${Vh}`) * kh.variationSemitones;
            const th = Math.min(1, kh.variationSemitones);
            let Kh = Th.glideSemitones,
              wh = 1;
            Bh && (Oh += kh.exclaimLiftSemitones, wh *= vh), bh && fh === mh && (Oh += kh.questionRiseSemitones * (xh > 1 ? .5 + .5 * Vh / (xh - 1) : 1), Vh === xh - 1 && (Kh = Math.abs(Kh) + kh.questionRiseSemitones / 2)), hh && Lh(Xh.text) && (Oh += Rh * th, wh *= Zh), xh > 1 && 0 === Vh && (Oh += oh * th, wh *= nh), dh.push({
              atMs: Ih + Vh * Hh,
              semitones: Oh,
              glideSemitones: Kh,
              durationMs: Vh < xh - 1 ? Math.min(Th.durationMs, Hh * Wh) : Th.durationMs,
              level: wh
            })
          }
          Ih += xh * Hh + (th.test(Xh.text) ? Oh : Kh.test(Xh.text) ? kh : 0)
        }
      }
      return {
        pieces: mh.map((hh => "space" === hh.kind ? hh : "icon" === hh.kind ? {
          kind: "icon",
          icon: hh.text,
          delayMs: hh.delayMs
        } : {
          kind: "word",
          text: hh.text,
          delayMs: hh.delayMs
        })),
        blips: dh
      }
    }
    var dh = Bh(1467),
      Ih = Bh(1514),
      Jh = Bh(2647);

    function Sh(hh) {
      if ("string" === typeof hh) return hh;
      const bh = Ih.f.get().getCurrentLanguageCode();
      return (0, dh.u)(bh, hh.translationKey, (0, dh.t)(hh.params, Jh.e.shown))
    }

    function ah(hh) {
      const bh = void 0 === hh.voice ? null : (0, xh.l)(hh.voice),
        Bh = bh && (0, xh.j)(bh);
      return {
        plan: ph(Sh(hh.line), Bh),
        synth: Bh
      }
    }

    function Nh(hh) {
      const bh = [];
      let Bh = [];
      for (const [Vh, kh] of hh.entries()) {
        var xh;
        "space" === kh.kind && (" " !== kh.text || "icon" !== (null === (xh = hh[Vh + 1]) || void 0 === xh ? void 0 : xh.kind)) ? (Bh.length > 0 && bh.push(Bh), bh.push([kh]), Bh = []) : Bh.push(kh)
      }
      return Bh.length > 0 && bh.push(Bh), bh
    }
  },
  8375: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => wh,
      e: () => Xh
    });
    var xh = Bh(1731),
      Vh = Bh(23);
    var kh = Bh(133);
    var Oh = Bh(419);
    var vh = Bh(4835),
      Zh = Bh(8378),
      Rh = Bh(8399),
      nh = Bh(8185);
    class oh {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        this.id = hh, this.type = bh, this.parameters = Bh, this.tearDownNotification = xh, this.onDonePromise = Vh, this.resolveRequest = kh
      }
    }
    const Wh = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Th {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        this.id = hh, this.type = bh, this.parameters = Bh, this.resolveRequest = xh, this.onDonePromise = Vh, this.tearDownNotification = kh, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Oh = Xh[bh];
        if (!Oh) throw console.error(`No QTE implementation registered for type: ${bh}`), new Error(`No QTE implementation registered for type: ${bh}`);
        this.implementation = new Oh(Bh, (hh => {
          this.isCompleted = !0, this.resolveRequest(hh)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Vh.i.subscribe("QTEMouseState", (hh => {
          let {
            isDown: bh
          } = hh;
          this.isCompleted || this.implementation.handleMouseInput(bh)
        })), this.stopInputActions = (0, Rh.i)((hh => {
          this.isCompleted || !Wh.has(hh.action) && !(0, Rh.f)(hh) || this.implementation.handleMouseInput(hh.down)
        })), this.tickSub = Vh.i.subscribe("noaTick", (hh => {
          if (this.isCompleted) return;
          const bh = hh / 1e3;
          this.implementation.handleTick(bh)
        })), this.stopShellTicks = (0, Zh.r)((() => {
          this.isCompleted || this.implementation.handleTick(vh.s / 1e3)
        }))
      }
      cleanup() {
        var hh, bh;
        this.mouseSub && (Vh.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (hh = this.stopInputActions) || void 0 === hh || hh.call(this), this.stopInputActions = null, null === (bh = this.stopShellTicks) || void 0 === bh || bh.call(this), this.stopShellTicks = null, this.tickSub && (Vh.i.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Hh = new xh.e,
      th = new Map;
    let fh = null;
    const Xh = {
      progressBar: class {
        constructor(hh, bh, Bh) {
          var xh, Vh, kh, Oh;
          this.resolveRequest = bh, this.tearDownNotification = Bh, this.progress = 0, this.JV = void 0, this.SV = void 0, this.aV = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const vh = hh;
          this.JV = null !== (xh = vh.JV) && void 0 !== xh ? xh : .075, this.SV = null !== (Vh = vh.SV) && void 0 !== Vh ? Vh : 1, this.progress = null !== (kh = vh.IV) && void 0 !== kh ? kh : 30, this.aV = null !== (Oh = vh.aV) && void 0 !== Oh && Oh, this.parameters = vh
        }
        handleMouseInput(hh) {
          hh && !this.isCompleted && (this.clickCount++, this.progress += this.SV, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.JV, this.aV && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(hh) {
          this.isCompleted = !0, this.resolveRequest(hh)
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
        constructor(hh, bh, Bh) {
          var xh;
          this.resolveRequest = bh, this.tearDownNotification = Bh, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = hh, this.timeWindowMs = null !== (xh = this.parameters.FV) && void 0 !== xh ? xh : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(hh) {
          if (!hh || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(hh) {
          this.isCompleted = !0, this.resolveRequest(hh)
        }
        getState() {
          const hh = Date.now() - this.startTime,
            bh = Math.max(0, this.timeWindowMs - hh);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: bh,
              FV: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(hh, bh, Bh) {
          var xh;
          this.resolveRequest = bh, this.tearDownNotification = Bh, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Vh = hh;
          this.parameters = {
            ...Vh,
            cV: kh.e.clamp(Vh.cV, .05, 1)
          }, this.progress = null !== (xh = Vh.IV) && void 0 !== xh ? xh : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(hh) {
          this.isMouseDown = hh
        }
        handleTick(hh) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(hh))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const hh = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += hh * this.parameters.DV * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const hh = kh.e.clamp(1 - .7 * this.parameters.jV, 0, 1.4);
          return Math.floor(60 * hh + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.eV : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = kh.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const hh = this.parameters.cV / 2,
            bh = hh,
            Bh = 1 - hh;
          this.catchZonePosition <= bh ? (this.catchZonePosition = bh, this.catchZoneVelocity = 0) : this.catchZonePosition >= Bh && (this.catchZonePosition = Bh, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const hh = this.parameters.cV / 2;
          return this.moverPosition >= this.catchZonePosition - hh && this.moverPosition <= this.catchZonePosition + hh
        }
        updateProgress(hh) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.GV * hh : this.progress -= this.parameters.yV * hh, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.aV && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(hh) {
          this.isCompleted = !0, this.resolveRequest(hh)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              cV: this.parameters.cV,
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
        constructor(hh, bh, Bh) {
          var xh, Vh, Oh, vh, Zh;
          this.resolveRequest = bh, this.tearDownNotification = Bh, this.startTime = void 0, this.speed = void 0, this.rV = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Rh = hh;
          this.parameters = {
            ...Rh,
            speed: null !== (xh = Rh.speed) && void 0 !== xh ? xh : .5,
            rV: kh.e.clamp(Rh.rV, .05, 1),
            label: null !== (Vh = Rh.label) && void 0 !== Vh ? Vh : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Oh = Rh.icon) && void 0 !== Oh ? Oh : null,
            scale: null !== (vh = Rh.scale) && void 0 !== vh ? vh : 1,
            rotation: null !== (Zh = Rh.rotation) && void 0 !== Zh ? Zh : 0
          }, this.speed = this.parameters.speed, this.rV = this.parameters.rV, this.startTime = Date.now()
        }
        handleMouseInput(hh) {
          if (hh) {
            this.updateMarkerPosition();
            const hh = Math.abs(this.markerPosition - .5) <= this.rV / 2;
            this.complete(hh)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const hh = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = hh <= .5 ? 2 * hh : 2 - 2 * hh
        }
        complete(hh) {
          this.isCompleted = !0, this.resolveRequest(hh)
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
        constructor(hh, bh, Bh) {
          this.resolveRequest = bh, this.tearDownNotification = Bh, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = hh, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(hh) {
          if (!hh || this.isCompleted) return;
          const bh = this.getOuterCircleProgress();
          if (bh <= this.parameters.uV && bh >= -this.parameters.uV) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.MV) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Oh.K)(this.parameters.hk) && this.misses > this.parameters.hk ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.uV && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.EV
        }
        complete(hh) {
          this.isCompleted = !0, this.resolveRequest(hh)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              MV: this.parameters.MV,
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

    function Kh() {
      (0, nh.e)(vh.z.Qte, fh ? vh.z.Qte : 0), fh ? Vh.i.OW("qteStateUpdated", fh.getState()) : Vh.i.OW("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class mh {
      constructor(hh, bh) {
        this.resultPromise = hh, this.tearDownQTE = bh
      }
      static create(hh, bh, Bh) {
        const xh = Promise.race([hh, bh]);
        return new mh(xh, Bh)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class wh {
      static queueQTE(hh, bh, Bh) {
        let xh, Vh;
        const kh = new Promise((hh => {
            xh = hh
          })),
          Oh = new Promise((hh => {
            Vh = () => {
              hh("qteTornDown")
            }
          })),
          vh = Promise.race([kh, Oh]).then((() => {})),
          Zh = new oh(hh, bh, Bh, Vh, vh, xh);
        return th.set(hh, Zh), Hh.enqueue(Zh), fh || this.processNextQTE(), mh.create(kh, Oh, Vh)
      }
      static async processNextQTE() {
        if (fh || Hh.isEmpty()) return void(Hh.isEmpty() && fh && (fh = null, Kh()));
        const hh = await Hh.dequeue();
        if (!th.has(hh.id)) return void await this.processNextQTE();
        th.delete(hh.id);
        const bh = new Th(hh.id, hh.type, hh.parameters, hh.resolveRequest, hh.onDonePromise, hh.tearDownNotification);
        fh = bh, Kh();
        try {
          await bh.waitUntilDone()
        } catch (Bh) {
          console.error("Error while waiting for QTE to resolve:", Bh.stack)
        }
        fh === bh && (fh.cleanup(), fh = null, Kh()), await this.processNextQTE()
      }
      static cancelQTE(hh) {
        if (fh && fh.id === hh) return fh.tearDown(), fh = null, Kh(), void this.processNextQTE();
        const bh = th.get(hh);
        bh && (th.delete(hh), bh.tearDownNotification())
      }
      static getCurrentState() {
        return fh ? fh.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        fh && (fh.tearDown(), fh = null), th.forEach(((hh, bh) => {
          this.cancelQTE(bh)
        })), Hh.emptyQueue(), th.clear(), Kh()
      }
    }
  },
  8454: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      h: () => xh,
      i: () => kh,
      j: () => Zh,
      l: () => Oh
    });
    const xh = ["sine", "triangle", "square", "sawtooth"],
      Vh = 55,
      kh = {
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

    function Oh(hh) {
      return "string" !== typeof hh ? hh : Object.hasOwn(kh, hh) ? kh[hh] : null
    }

    function vh(hh, bh, Bh) {
      return Math.min(Bh, Math.max(bh, hh))
    }

    function Zh(hh) {
      const bh = vh(hh.durationMs, 10, 500),
        Bh = vh(hh.attackMs, 0, bh),
        {
          intonation: Vh
        } = hh;
      return {
        waveform: xh.includes(hh.waveform) ? hh.waveform : "sine",
        pitchHz: vh(hh.pitchHz, 20, 4e3),
        glideSemitones: vh(hh.glideSemitones, -24, 24),
        durationMs: bh,
        attackMs: Bh,
        releaseMs: vh(hh.releaseMs, 0, bh - Bh),
        lowpassHz: null === hh.lowpassHz ? null : vh(hh.lowpassHz, 20, 2e4),
        volume: vh(hh.volume, 0, 2),
        intonation: {
          variationSemitones: vh(Vh.variationSemitones, 0, 6),
          declineSemitones: vh(Vh.declineSemitones, 0, 12),
          questionRiseSemitones: vh(Vh.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: vh(Vh.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: vh(hh.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
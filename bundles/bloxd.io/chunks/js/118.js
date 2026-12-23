export const id = 118;
export const ids = [118];
export const modules = {
  7918: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => eV,
      e: () => gV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(1565),
      KV = FV(7922),
      yV = FV(2605),
      IV = FV(4304),
      dV = FV(7931),
      XV = FV(1444);
    const MV = new WeakMap;
    let LV = 0;

    function jV(VV) {
      let GV = MV.get(VV);
      return void 0 === GV && (GV = LV++, MV.set(VV, GV)), GV
    }

    function RV(VV) {
      let {
        piece: GV
      } = VV;
      return "space" === GV.kind ? (0, XV.jsx)(XV.Fragment, {
        children: GV.text
      }) : (0, XV.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${GV.delayMs}ms`
        },
        children: (0, XV.jsx)(KV.c, {
          text: "icon" === GV.kind ? `[[${GV.icon}]]` : GV.text
        })
      })
    }

    function eV(VV) {
      let {
        display: GV
      } = VV;
      const {
        selectedLanguage: FV
      } = (0, fV.D)(), kV = (0, lV.useMemo)((() => (0, dV.d)((0, dV.e)(GV).plan.pieces)), [GV, FV.code]);
      return (0, XV.jsxs)("div", {
        className: iV()("Dialogue", {
          DialogueAnimateIn: !1 !== GV.animateIn
        }),
        children: [GV.speakerName && (0, XV.jsx)(yV.c, {
          text: GV.speakerName,
          className: "DialogueSpeaker"
        }), (0, XV.jsx)("p", {
          className: "DialogueLine",
          children: kV.map(((VV, GV) => 1 === VV.length && "space" === VV[0].kind ? VV[0].text : (0, XV.jsx)("span", {
            className: "DialogueGlue",
            children: VV.map(((VV, GV) => (0, XV.jsx)(RV, {
              piece: VV
            }, GV)))
          }, GV)))
        })]
      })
    }
    const gV = (0, lV.memo)((function() {
      const VV = (0, IV.l)("dialogue");
      return (0, XV.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: VV && (0, XV.jsx)(eV, {
          display: VV
        }, jV(VV))
      })
    }))
  },
  7922: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV
    });
    var kV = FV(76),
      iV = FV(481),
      lV = FV(2812),
      fV = FV(1444);

    function KV(VV) {
      let {
        text: GV
      } = VV;
      const FV = [];
      let KV = "";
      return (0, iV.Vc)(GV).forEach(((VV, GV) => {
        if ("string" === typeof VV || !(0, lV.f)(VV.icon)) return void(KV += "string" === typeof VV ? VV : VV.icon);
        const iV = Math.max(0, KV.trimEnd().search(/\S{1,12}$/));
        FV.push((0, fV.jsxs)(kV.Fragment, {
          children: [KV.slice(0, iV), (0, fV.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [KV.slice(iV), (0, fV.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": VV.icon,
              children: (0, fV.jsx)(lV.e, {
                itemName: VV.icon,
                amount: 0
              })
            })]
          })]
        }, GV)), KV = ""
      })), FV.push(KV), (0, fV.jsx)(fV.Fragment, {
        children: FV
      })
    }
  },
  7827: (VV, GV, FV) => {
    FV.d(GV, {
      h: () => YV,
      d: () => gV
    });
    var kV = FV(76),
      iV = FV(1966),
      lV = FV(2605),
      fV = FV(7832),
      KV = FV(1444);
    const yV = (0, kV.memo)((function(VV) {
      let {
        initialParameters: GV
      } = VV;
      const FV = (0, kV.useRef)(null),
        iV = (0, kV.useRef)(null),
        yV = (0, kV.useRef)(0),
        IV = (0, kV.useRef)(null),
        dV = GV.description,
        XV = GV.Fl,
        {
          scale: MV,
          rotation: LV
        } = null !== GV && void 0 !== GV ? GV : {},
        jV = (0, fV.g)();
      return (0, kV.useEffect)((() => {
        const VV = jV.onFrame((() => {
          const VV = jV.getState();
          if (!VV.isActive || !FV.current || !iV.current) return;
          const GV = VV.state;
          if (FV.current.value = GV.progress, GV.clickCount > yV.current) {
            yV.current = GV.clickCount;
            const VV = iV.current;
            VV.classList.add("pulse"), IV.current = setTimeout((() => {
              VV.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(IV.current), VV()
        }
      }), [jV]), (0, KV.jsx)(KV.Fragment, {
        children: (0, KV.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== MV && {
              "--scale": MV
            },
            ...null !== LV && {
              "--rotation": `${LV}deg`
            }
          },
          children: [(0, KV.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: FV
          }), (0, KV.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: iV,
            children: (0, KV.jsx)(lV.c, {
              text: [{
                icon: XV
              }]
            })
          }), (0, KV.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, KV.jsx)(lV.c, {
              text: dV
            })
          })]
        })
      })
    }));
    var IV = FV(1414),
      dV = FV.n(IV);
    const XV = 2 * Math.PI * 90,
      MV = (0, kV.memo)((function(VV) {
        let {
          initialParameters: GV
        } = VV;
        const FV = (0, kV.useRef)(null),
          iV = (0, kV.useRef)(null),
          yV = (0, kV.useRef)(null),
          IV = GV.label,
          MV = GV.icon,
          LV = GV.fl,
          {
            scale: jV,
            rotation: RV,
            Kl: eV
          } = null !== GV && void 0 !== GV ? GV : {},
          gV = (0, fV.g)();
        return (0, kV.useEffect)((() => {
          const VV = gV.onFrame((() => {
            var VV, GV;
            const kV = gV.getState();
            if (!kV.isActive || !iV.current) return;
            const lV = kV.state,
              fV = null !== (VV = lV.timeRemaining) && void 0 !== VV ? VV : 0,
              KV = null !== (GV = lV.il) && void 0 !== GV ? GV : 1,
              IV = XV * (1 - fV / KV);
            iV.current.style.strokeDashoffset = `${IV}`, FV.current && (FV.current.style.opacity = fV > 0 ? "1" : "0"), yV.current && LV && (yV.current.textContent = `${(fV/1e3).toFixed(1)}s`)
          }));
          return () => {
            VV()
          }
        }), [gV, LV]), (0, KV.jsxs)("div", {
          className: "QTETimedClick",
          ref: FV,
          style: {
            ...null !== jV && {
              "--scale": jV
            },
            ...null !== RV && {
              "--rotation": `${RV}deg`
            }
          },
          children: [(0, KV.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, KV.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, KV.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, KV.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: XV,
                ref: iV
              })]
            }), (0, KV.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, KV.jsx)(lV.c, {
                text: [{
                  icon: MV
                }],
                className: dV()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: eV
                })
              })
            })]
          }), (0, KV.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, KV.jsx)(lV.c, {
              text: IV,
              className: "QTETimedClickLabelText"
            }), LV && (0, KV.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: yV
            })]
          })]
        })
      })),
      LV = (0, kV.memo)((function(VV) {
        let {
          initialParameters: GV
        } = VV;
        const FV = (0, kV.useRef)(null),
          iV = (0, kV.useRef)(null),
          yV = (0, kV.useRef)(null),
          IV = (0, kV.useRef)(!1),
          dV = GV.description,
          XV = null === GV || void 0 === GV ? void 0 : GV.icon,
          MV = (0, fV.g)();
        return (0, kV.useEffect)((() => {
          const VV = MV.onFrame((() => {
            const VV = MV.getState();
            if (!VV.isActive) return;
            const GV = VV.state;
            if (FV.current) {
              const VV = 100 * (GV.catchZonePosition - GV.Il / 2);
              FV.current.style.left = `${VV}%`, FV.current.style.width = 100 * GV.Il + "%", GV.isCatching !== IV.current && (IV.current = GV.isCatching, GV.isCatching ? FV.current.classList.add("catching") : FV.current.classList.remove("catching"))
            }
            iV.current && (iV.current.style.left = 100 * GV.moverPosition + "%"), yV.current && (yV.current.value = GV.progress)
          }));
          return () => {
            VV()
          }
        }), [MV]), (0, KV.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, KV.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, KV.jsx)(lV.c, {
              text: dV
            })
          }), (0, KV.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: yV
          }), (0, KV.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, KV.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: FV
            }), (0, KV.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: iV,
              children: (0, KV.jsx)("span", {
                children: XV && (0, KV.jsx)(lV.c, {
                  text: [{
                    icon: XV,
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
    var jV = FV(472);
    const RV = (0, kV.memo)((function(VV) {
        let {
          initialParameters: GV
        } = VV;
        const FV = (0, kV.useRef)(null),
          iV = GV.label,
          yV = GV.el,
          {
            icon: IV,
            scale: dV,
            rotation: XV
          } = null !== GV && void 0 !== GV ? GV : {},
          MV = 100 * (.5 - yV / 2),
          LV = 100 * yV,
          RV = (0, fV.g)();
        return (0, kV.useEffect)((() => {
          const VV = RV.onFrame((() => {
            const VV = RV.getState();
            if (!VV.isActive || !FV.current) return;
            const GV = VV.state;
            FV.current.style.left = 100 * GV.markerPosition + "%"
          }));
          return () => {
            VV()
          }
        }), [RV]), (0, KV.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, jV.E)(dV) && {
              "--scale": dV
            },
            ...!(0, jV.E)(XV) && {
              "--rotation": `${XV}deg`
            }
          },
          children: [IV && (0, KV.jsx)(lV.c, {
            text: [{
              icon: IV
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, KV.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, KV.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${MV}%`,
                width: `${LV}%`
              }
            }), (0, KV.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: FV
            })]
          }), (0, KV.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, KV.jsx)(lV.c, {
              text: iV
            })
          })]
        })
      })),
      eV = (0, kV.memo)((function(VV) {
        let {
          initialParameters: GV
        } = VV;
        const FV = (0, kV.useRef)(null),
          [iV, yV] = (0, kV.useState)((() => new Array(GV.Yl).fill("pending"))),
          [IV, dV] = (0, kV.useState)((() => {
            const VV = GV.Ol;
            return (0, jV.E)(VV) || VV <= 0 ? [] : new Array(VV).fill("pending")
          })),
          XV = GV.label,
          {
            icon: MV
          } = GV,
          LV = (0, kV.useRef)(0),
          RV = (0, kV.useRef)(0),
          eV = (0, kV.useRef)([]),
          gV = (0, fV.g)();
        return (0, kV.useEffect)((() => {
          const VV = gV.onFrame((() => {
            const VV = gV.getState();
            if (!VV.isActive || !FV.current) return;
            const GV = VV.state,
              kV = 30 + 60 * GV.outerCircleProgress;
            if (FV.current.setAttribute("r", String(kV)), !0 === GV.lastClickResult && GV.successes > LV.current) {
              FV.current.classList.remove("QTERhythmClickOuterCircle--miss"), FV.current.classList.add("QTERhythmClickOuterCircle--hit");
              const VV = setTimeout((() => {
                var VV;
                null === (VV = FV.current) || void 0 === VV || VV.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              eV.current.push(VV)
            } else if (!1 === GV.lastClickResult && GV.misses > RV.current) {
              FV.current.classList.remove("QTERhythmClickOuterCircle--hit"), FV.current.classList.add("QTERhythmClickOuterCircle--miss");
              const VV = setTimeout((() => {
                var VV;
                null === (VV = FV.current) || void 0 === VV || VV.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              eV.current.push(VV)
            }
            GV.successes === LV.current && GV.misses === RV.current || (LV.current = GV.successes, RV.current = GV.misses, yV((VV => {
              const FV = [...VV];
              for (let kV = 0; kV < GV.Yl; kV++) FV[kV] = kV < GV.successes ? "success" : "pending";
              return FV
            })), dV((VV => {
              if (0 === VV.length) return VV;
              const FV = [...VV];
              for (let kV = 0; kV < FV.length; kV++) FV[kV] = kV < GV.misses ? "miss" : "pending";
              return FV
            })))
          }));
          return () => {
            VV();
            for (const VV of eV.current) clearTimeout(VV);
            eV.current = []
          }
        }), [gV]), (0, KV.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, KV.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: iV.map(((VV, GV) => (0, KV.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === VV ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, GV)))
          }), (0, KV.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, KV.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, KV.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, KV.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: FV
              })]
            }), MV && (0, KV.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, KV.jsx)(lV.c, {
                text: [{
                  icon: MV
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), IV.length > 0 && (0, KV.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: IV.map(((VV, GV) => (0, KV.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === VV ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, GV)))
          }), (0, KV.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, KV.jsx)(lV.c, {
              text: XV
            })
          })]
        })
      }));

    function gV(VV) {
      let {
        qte: GV
      } = VV;
      switch (GV.type) {
        case "progressBar":
          return (0, KV.jsx)(yV, {
            initialParameters: GV.parameters
          });
        case "timedClick":
          return (0, KV.jsx)(MV, {
            initialParameters: GV.parameters
          });
        case "gravityBar":
          return (0, KV.jsx)(LV, {
            initialParameters: GV.parameters
          });
        case "precisionBar":
          return (0, KV.jsx)(RV, {
            initialParameters: GV.parameters
          });
        case "rhythmClick":
          return (0, KV.jsx)(eV, {
            initialParameters: GV.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const YV = (0, kV.memo)((function() {
      const [VV, GV] = (0, kV.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, iV.d)("qteStateUpdated", (VV => {
        GV(VV)
      })), VV.isActive && VV.type ? (0, KV.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, KV.jsx)(gV, {
          qte: VV
        })
      }) : null
    }))
  },
  7832: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      g: () => yV
    });
    var kV = FV(76),
      iV = FV(1695),
      lV = FV(7840);
    const fV = {
        getState: () => lV.c.getCurrentState(),
        onFrame: iV.ab
      },
      KV = (0, kV.createContext)(fV);

    function yV() {
      return (0, kV.useContext)(KV)
    }
  },
  7931: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => UV,
      e: () => CV
    });
    var kV = FV(7934),
      iV = FV(481);
    const lV = 120,
      fV = 260,
      KV = 1.15,
      yV = 1.2,
      IV = 2,
      dV = 1.08,
      XV = .8,
      MV = .95,
      LV = 8,
      jV = "[\"')\\]\u300d\u300f\uff09]*",
      RV = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${jV}$`),
      eV = new RegExp(`[?\uff1f]${jV}$`),
      gV = new RegExp(`[!\uff01]${jV}$`),
      YV = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      wV = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      oV = new RegExp(`[${wV}]`),
      OV = new RegExp(`[${wV}]|[^${wV}]+`, "g"),
      tV = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function qV(VV) {
      let GV = 2166136261;
      for (let FV = 0; FV < VV.length; FV++) GV ^= VV.charCodeAt(FV), GV = Math.imul(GV, 16777619);
      return (GV >>> 0) / 4294967295 * 2 - 1
    }

    function AV(VV) {
      var GV;
      if (oV.test(VV)) return 1;
      const FV = VV.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        kV = FV.replace(/[^0-9]/g, "");
      if (kV.length > 0 && !/\p{L}/u.test(FV)) return Math.min(kV.length, 4);
      const iV = null !== (GV = FV.match(tV)) && void 0 !== GV ? GV : [];
      if (0 === iV.length) {
        var lV, fV;
        const VV = null !== (lV = null === (fV = FV.match(/\p{L}/gu)) || void 0 === fV ? void 0 : fV.length) && void 0 !== lV ? lV : 0;
        return 0 === VV ? 0 : Math.min(Math.max(1, Math.round(VV / 2.5)), LV)
      }
      const KV = FV.replace(/[^\p{L}]/gu, ""),
        yV = iV.length > 1 && "e" === iV.at(-1) && KV.endsWith("e") && !KV.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(VV.replace(/[^\p{L}]/gu, ""));
      return Math.min(iV.length - (yV ? 1 : 0), LV)
    }

    function TV(VV) {
      return VV.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function cV(VV) {
      const GV = VV.replace(/[^\p{L}]/gu, "");
      return GV.length >= 2 && GV === GV.toUpperCase() && GV !== GV.toLowerCase()
    }

    function pV(VV, GV) {
      var FV;
      const LV = GV && (0, kV.g)(GV),
        jV = null !== (FV = null === LV || void 0 === LV ? void 0 : LV.syllableMs) && void 0 !== FV ? FV : kV.c,
        wV = function(VV) {
          const GV = [];
          for (const kV of (0, iV.Vc)(VV))
            if ("string" === typeof kV)
              for (const VV of kV.split(/(\s+)/)) {
                if ("" === VV) continue;
                if (/^\s+$/.test(VV)) {
                  GV.push({
                    kind: "space",
                    text: VV
                  });
                  continue
                }
                if (!oV.test(VV)) {
                  GV.push({
                    kind: "word",
                    text: VV,
                    delayMs: 0
                  });
                  continue
                }
                let kV = !0;
                for (const iV of null !== (FV = VV.match(OV)) && void 0 !== FV ? FV : []) {
                  var FV;
                  const VV = GV.at(-1);
                  kV || "word" !== (null === VV || void 0 === VV ? void 0 : VV.kind) || oV.test(iV) || /[\p{L}\p{N}]/u.test(iV) ? (kV || GV.push({
                    kind: "space",
                    text: "\u200b"
                  }), GV.push({
                    kind: "word",
                    text: iV,
                    delayMs: 0
                  }), kV = !1) : VV.text += iV
                }
              } else GV.push({
                kind: "icon",
                text: kV.icon,
                delayMs: 0
              });
          return GV
        }(VV),
        tV = [];
      let pV = [];
      for (const kV of wV) "space" !== kV.kind && (pV.push(kV), RV.test(kV.text) && (tV.push(pV), pV = []));
      tV.push(pV);
      const aV = [];
      let BV = 0;
      for (const kV of tV) {
        var mV, DV;
        const VV = null !== (mV = null === (DV = kV.at(-1)) || void 0 === DV ? void 0 : DV.text) && void 0 !== mV ? mV : "",
          GV = eV.test(VV),
          FV = gV.test(VV),
          iV = kV.map((VV => "word" === VV.kind ? AV(VV.text) : 1)),
          wV = iV.findLastIndex((VV => VV > 0));
        for (const [eV, gV] of kV.entries()) {
          const VV = "word" === gV.kind,
            kV = iV[eV];
          gV.delayMs = BV;
          for (let iV = 0; LV && iV < kV; iV++) {
            const {
              intonation: lV
            } = LV;
            let fV = wV > 0 ? -lV.declineSemitones * (eV / wV) : 0;
            fV += qV(`${TV(gV.text)}|${iV}`) * lV.variationSemitones;
            const RV = Math.min(1, lV.variationSemitones);
            let YV = LV.glideSemitones,
              oV = 1;
            FV && (fV += lV.exclaimLiftSemitones, oV *= KV), GV && eV === wV && (fV += lV.questionRiseSemitones * (kV > 1 ? .5 + .5 * iV / (kV - 1) : 1), iV === kV - 1 && (YV = Math.abs(YV) + lV.questionRiseSemitones / 2)), VV && cV(gV.text) && (fV += IV * RV, oV *= yV), kV > 1 && 0 === iV && (fV += XV * RV, oV *= dV), aV.push({
              atMs: BV + iV * jV,
              semitones: fV,
              glideSemitones: YV,
              durationMs: iV < kV - 1 ? Math.min(LV.durationMs, jV * MV) : LV.durationMs,
              level: oV
            })
          }
          BV += kV * jV + (RV.test(gV.text) ? fV : YV.test(gV.text) ? lV : 0)
        }
      }
      return {
        pieces: wV.map((VV => "space" === VV.kind ? VV : "icon" === VV.kind ? {
          kind: "icon",
          icon: VV.text,
          delayMs: VV.delayMs
        } : {
          kind: "word",
          text: VV.text,
          delayMs: VV.delayMs
        })),
        blips: aV
      }
    }
    var aV = FV(1565),
      BV = FV(1623),
      mV = FV(2653);

    function DV(VV) {
      if ("string" === typeof VV) return VV;
      const GV = BV.f.get().getCurrentLanguageCode();
      return (0, aV.w)(GV, VV.translationKey, (0, aV.s)(VV.params, mV.b.shown))
    }

    function CV(VV) {
      const GV = void 0 === VV.voice ? null : (0, kV.i)(VV.voice),
        FV = GV && (0, kV.g)(GV);
      return {
        plan: pV(DV(VV.line), FV),
        synth: FV
      }
    }

    function UV(VV) {
      const GV = [];
      let FV = [];
      for (const [iV, lV] of VV.entries()) {
        var kV;
        "space" === lV.kind && (" " !== lV.text || "icon" !== (null === (kV = VV[iV + 1]) || void 0 === kV ? void 0 : kV.kind)) ? (FV.length > 0 && GV.push(FV), GV.push([lV]), FV = []) : FV.push(lV)
      }
      return FV.length > 0 && GV.push(FV), GV
    }
  },
  7840: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => oV,
      d: () => gV
    });
    var kV = FV(1821),
      iV = FV(27);
    var lV = FV(169);
    var fV = FV(472);
    var KV = FV(4268),
      yV = FV(7847),
      IV = FV(7876),
      dV = FV(7735);
    class XV {
      constructor(VV, GV, FV, kV, iV, lV) {
        this.id = VV, this.type = GV, this.parameters = FV, this.tearDownNotification = kV, this.onDonePromise = iV, this.resolveRequest = lV
      }
    }
    const MV = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class LV {
      constructor(VV, GV, FV, kV, iV, lV) {
        this.id = VV, this.type = GV, this.parameters = FV, this.resolveRequest = kV, this.onDonePromise = iV, this.tearDownNotification = lV, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const fV = gV[GV];
        if (!fV) throw console.error(`No QTE implementation registered for type: ${GV}`), new Error(`No QTE implementation registered for type: ${GV}`);
        this.implementation = new fV(FV, (VV => {
          this.isCompleted = !0, this.resolveRequest(VV)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = iV.i.subscribe("QTEMouseState", (VV => {
          let {
            isDown: GV
          } = VV;
          this.isCompleted || this.implementation.handleMouseInput(GV)
        })), this.stopInputActions = (0, IV.h)((VV => {
          this.isCompleted || !MV.has(VV.action) && !(0, IV.f)(VV) || this.implementation.handleMouseInput(VV.down)
        })), this.tickSub = iV.i.subscribe("noaTick", (VV => {
          if (this.isCompleted) return;
          const GV = VV / 1e3;
          this.implementation.handleTick(GV)
        })), this.stopShellTicks = (0, yV.t)((() => {
          this.isCompleted || this.implementation.handleTick(KV.q / 1e3)
        }))
      }
      cleanup() {
        var VV, GV;
        this.mouseSub && (iV.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (VV = this.stopInputActions) || void 0 === VV || VV.call(this), this.stopInputActions = null, null === (GV = this.stopShellTicks) || void 0 === GV || GV.call(this), this.stopShellTicks = null, this.tickSub && (iV.i.unsubscribe(this.tickSub), this.tickSub = null)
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
    const jV = new kV.b,
      RV = new Map;
    let eV = null;
    const gV = {
      progressBar: class {
        constructor(VV, GV, FV) {
          var kV, iV, lV, fV;
          this.resolveRequest = GV, this.tearDownNotification = FV, this.progress = 0, this.Qi = void 0, this.Vl = void 0, this.Gl = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const KV = VV;
          this.Qi = null !== (kV = KV.Qi) && void 0 !== kV ? kV : .075, this.Vl = null !== (iV = KV.Vl) && void 0 !== iV ? iV : 1, this.progress = null !== (lV = KV.bi) && void 0 !== lV ? lV : 30, this.Gl = null !== (fV = KV.Gl) && void 0 !== fV && fV, this.parameters = KV
        }
        handleMouseInput(VV) {
          VV && !this.isCompleted && (this.clickCount++, this.progress += this.Vl, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Qi, this.Gl && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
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
        constructor(VV, GV, FV) {
          var kV;
          this.resolveRequest = GV, this.tearDownNotification = FV, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = VV, this.timeWindowMs = null !== (kV = this.parameters.il) && void 0 !== kV ? kV : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(VV) {
          if (!VV || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
        }
        getState() {
          const VV = Date.now() - this.startTime,
            GV = Math.max(0, this.timeWindowMs - VV);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: GV,
              il: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(VV, GV, FV) {
          var kV;
          this.resolveRequest = GV, this.tearDownNotification = FV, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const iV = VV;
          this.parameters = {
            ...iV,
            Il: lV.b.clamp(iV.Il, .05, 1)
          }, this.progress = null !== (kV = iV.bi) && void 0 !== kV ? kV : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(VV) {
          this.isMouseDown = VV
        }
        handleTick(VV) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(VV))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const VV = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += VV * this.parameters.dl * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const VV = lV.b.clamp(1 - .7 * this.parameters.Xl, 0, 1.4);
          return Math.floor(60 * VV + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Ml : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = lV.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const VV = this.parameters.Il / 2,
            GV = VV,
            FV = 1 - VV;
          this.catchZonePosition <= GV ? (this.catchZonePosition = GV, this.catchZoneVelocity = 0) : this.catchZonePosition >= FV && (this.catchZonePosition = FV, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const VV = this.parameters.Il / 2;
          return this.moverPosition >= this.catchZonePosition - VV && this.moverPosition <= this.catchZonePosition + VV
        }
        updateProgress(VV) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Ll * VV : this.progress -= this.parameters.jl * VV, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Gl && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Il: this.parameters.Il,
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
        constructor(VV, GV, FV) {
          var kV, iV, fV, KV, yV;
          this.resolveRequest = GV, this.tearDownNotification = FV, this.startTime = void 0, this.speed = void 0, this.el = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const IV = VV;
          this.parameters = {
            ...IV,
            speed: null !== (kV = IV.speed) && void 0 !== kV ? kV : .5,
            el: lV.b.clamp(IV.el, .05, 1),
            label: null !== (iV = IV.label) && void 0 !== iV ? iV : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (fV = IV.icon) && void 0 !== fV ? fV : null,
            scale: null !== (KV = IV.scale) && void 0 !== KV ? KV : 1,
            rotation: null !== (yV = IV.rotation) && void 0 !== yV ? yV : 0
          }, this.speed = this.parameters.speed, this.el = this.parameters.el, this.startTime = Date.now()
        }
        handleMouseInput(VV) {
          if (VV) {
            this.updateMarkerPosition();
            const VV = Math.abs(this.markerPosition - .5) <= this.el / 2;
            this.complete(VV)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const VV = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = VV <= .5 ? 2 * VV : 2 - 2 * VV
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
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
        constructor(VV, GV, FV) {
          this.resolveRequest = GV, this.tearDownNotification = FV, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = VV, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(VV) {
          if (!VV || this.isCompleted) return;
          const GV = this.getOuterCircleProgress();
          if (GV <= this.parameters.ol && GV >= -this.parameters.ol) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Yl) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, fV.E)(this.parameters.Ol) && this.misses > this.parameters.Ol ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.ol && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.wl
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Yl: this.parameters.Yl,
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

    function YV() {
      (0, dV.l)(KV.w.Qte, eV ? KV.w.Qte : 0), eV ? iV.i.wX("qteStateUpdated", eV.getState()) : iV.i.wX("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class wV {
      constructor(VV, GV) {
        this.resultPromise = VV, this.tearDownQTE = GV
      }
      static create(VV, GV, FV) {
        const kV = Promise.race([VV, GV]);
        return new wV(kV, FV)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class oV {
      static queueQTE(VV, GV, FV) {
        let kV, iV;
        const lV = new Promise((VV => {
            kV = VV
          })),
          fV = new Promise((VV => {
            iV = () => {
              VV("qteTornDown")
            }
          })),
          KV = Promise.race([lV, fV]).then((() => {})),
          yV = new XV(VV, GV, FV, iV, KV, kV);
        return RV.set(VV, yV), jV.enqueue(yV), eV || this.processNextQTE(), wV.create(lV, fV, iV)
      }
      static async processNextQTE() {
        if (eV || jV.isEmpty()) return void(jV.isEmpty() && eV && (eV = null, YV()));
        const VV = await jV.dequeue();
        if (!RV.has(VV.id)) return void await this.processNextQTE();
        RV.delete(VV.id);
        const GV = new LV(VV.id, VV.type, VV.parameters, VV.resolveRequest, VV.onDonePromise, VV.tearDownNotification);
        eV = GV, YV();
        try {
          await GV.waitUntilDone()
        } catch (FV) {
          console.error("Error while waiting for QTE to resolve:", FV.stack)
        }
        eV === GV && (eV.cleanup(), eV = null, YV()), await this.processNextQTE()
      }
      static cancelQTE(VV) {
        if (eV && eV.id === VV) return eV.tearDown(), eV = null, YV(), void this.processNextQTE();
        const GV = RV.get(VV);
        GV && (RV.delete(VV), GV.tearDownNotification())
      }
      static getCurrentState() {
        return eV ? eV.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        eV && (eV.tearDown(), eV = null), RV.forEach(((VV, GV) => {
          this.cancelQTE(GV)
        })), jV.emptyQueue(), RV.clear(), YV()
      }
    }
  },
  7934: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV,
      d: () => kV,
      e: () => lV,
      g: () => yV,
      i: () => fV
    });
    const kV = ["sine", "triangle", "square", "sawtooth"],
      iV = 55,
      lV = {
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

    function fV(VV) {
      return "string" !== typeof VV ? VV : Object.hasOwn(lV, VV) ? lV[VV] : null
    }

    function KV(VV, GV, FV) {
      return Math.min(FV, Math.max(GV, VV))
    }

    function yV(VV) {
      const GV = KV(VV.durationMs, 10, 500),
        FV = KV(VV.attackMs, 0, GV),
        {
          intonation: iV
        } = VV;
      return {
        waveform: kV.includes(VV.waveform) ? VV.waveform : "sine",
        pitchHz: KV(VV.pitchHz, 20, 4e3),
        glideSemitones: KV(VV.glideSemitones, -24, 24),
        durationMs: GV,
        attackMs: FV,
        releaseMs: KV(VV.releaseMs, 0, GV - FV),
        lowpassHz: null === VV.lowpassHz ? null : KV(VV.lowpassHz, 20, 2e4),
        volume: KV(VV.volume, 0, 2),
        intonation: {
          variationSemitones: KV(iV.variationSemitones, 0, 6),
          declineSemitones: KV(iV.declineSemitones, 0, 12),
          questionRiseSemitones: KV(iV.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: KV(iV.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: KV(VV.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
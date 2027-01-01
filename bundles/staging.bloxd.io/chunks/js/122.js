export const id = 122;
export const ids = [122];
export const modules = {
  8761: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => tC,
      h: () => JC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(1598),
      yC = zC(8768),
      kC = zC(2715),
      GC = zC(5096),
      vC = zC(8774),
      pC = zC(1449);
    const nC = new WeakMap;
    let MC = 0;

    function NC(CC) {
      let FC = nC.get(CC);
      return void 0 === FC && (FC = MC++, nC.set(CC, FC)), FC
    }

    function iC(CC) {
      let {
        piece: FC
      } = CC;
      return "space" === FC.kind ? (0, pC.jsx)(pC.Fragment, {
        children: FC.text
      }) : (0, pC.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${FC.delayMs}ms`
        },
        children: (0, pC.jsx)(yC.c, {
          text: "icon" === FC.kind ? `[[${FC.icon}]]` : FC.text
        })
      })
    }

    function tC(CC) {
      let {
        display: FC
      } = CC;
      const {
        selectedLanguage: zC
      } = (0, gC.D)(), IC = (0, cC.useMemo)((() => (0, vC.b)((0, vC.d)(FC).plan.pieces)), [FC, zC.code]);
      return (0, pC.jsxs)("div", {
        className: wC()("Dialogue", {
          DialogueAnimateIn: !1 !== FC.animateIn
        }),
        children: [FC.speakerName && (0, pC.jsx)(kC.d, {
          text: FC.speakerName,
          className: "DialogueSpeaker"
        }), (0, pC.jsx)("p", {
          className: "DialogueLine",
          children: IC.map(((CC, FC) => 1 === CC.length && "space" === CC[0].kind ? CC[0].text : (0, pC.jsx)("span", {
            className: "DialogueGlue",
            children: CC.map(((CC, FC) => (0, pC.jsx)(iC, {
              piece: CC
            }, FC)))
          }, FC)))
        })]
      })
    }
    const JC = (0, cC.memo)((function() {
      const CC = (0, GC.l)("dialogue");
      return (0, pC.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: CC && (0, pC.jsx)(tC, {
          display: CC
        }, NC(CC))
      })
    }))
  },
  8768: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(81),
      wC = zC(481),
      cC = zC(2925),
      gC = zC(1449);

    function yC(CC) {
      let {
        text: FC
      } = CC;
      const zC = [];
      let yC = "";
      return (0, wC.Gc)(FC).forEach(((CC, FC) => {
        if ("string" === typeof CC || !(0, cC.d)(CC.icon)) return void(yC += "string" === typeof CC ? CC : CC.icon);
        const wC = Math.max(0, yC.trimEnd().search(/\S{1,12}$/));
        zC.push((0, gC.jsxs)(IC.Fragment, {
          children: [yC.slice(0, wC), (0, gC.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [yC.slice(wC), (0, gC.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": CC.icon,
              children: (0, gC.jsx)(cC.b, {
                itemName: CC.icon,
                amount: 0
              })
            })]
          })]
        }, FC)), yC = ""
      })), zC.push(yC), (0, gC.jsx)(gC.Fragment, {
        children: zC
      })
    }
  },
  8679: (CC, FC, zC) => {
    zC.d(FC, {
      g: () => fC,
      d: () => JC
    });
    var IC = zC(81),
      wC = zC(1981),
      cC = zC(2715),
      gC = zC(8683),
      yC = zC(1449);
    const kC = (0, IC.memo)((function(CC) {
      let {
        initialParameters: FC
      } = CC;
      const zC = (0, IC.useRef)(null),
        wC = (0, IC.useRef)(null),
        kC = (0, IC.useRef)(0),
        GC = (0, IC.useRef)(null),
        vC = FC.description,
        pC = FC.Qc,
        {
          scale: nC,
          rotation: MC
        } = null !== FC && void 0 !== FC ? FC : {},
        NC = (0, gC.d)();
      return (0, IC.useEffect)((() => {
        const CC = NC.onFrame((() => {
          const CC = NC.getState();
          if (!CC.isActive || !zC.current || !wC.current) return;
          const FC = CC.state;
          if (zC.current.value = FC.progress, FC.clickCount > kC.current) {
            kC.current = FC.clickCount;
            const CC = wC.current;
            CC.classList.add("pulse"), GC.current = setTimeout((() => {
              CC.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(GC.current), CC()
        }
      }), [NC]), (0, yC.jsx)(yC.Fragment, {
        children: (0, yC.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== nC && {
              "--scale": nC
            },
            ...null !== MC && {
              "--rotation": `${MC}deg`
            }
          },
          children: [(0, yC.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: zC
          }), (0, yC.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: wC,
            children: (0, yC.jsx)(cC.d, {
              text: [{
                icon: pC
              }]
            })
          }), (0, yC.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, yC.jsx)(cC.d, {
              text: vC
            })
          })]
        })
      })
    }));
    var GC = zC(1420),
      vC = zC.n(GC);
    const pC = 2 * Math.PI * 90,
      nC = (0, IC.memo)((function(CC) {
        let {
          initialParameters: FC
        } = CC;
        const zC = (0, IC.useRef)(null),
          wC = (0, IC.useRef)(null),
          kC = (0, IC.useRef)(null),
          GC = FC.label,
          nC = FC.icon,
          MC = FC.qc,
          {
            scale: NC,
            rotation: iC,
            dc: tC
          } = null !== FC && void 0 !== FC ? FC : {},
          JC = (0, gC.d)();
        return (0, IC.useEffect)((() => {
          const CC = JC.onFrame((() => {
            var CC, FC;
            const IC = JC.getState();
            if (!IC.isActive || !wC.current) return;
            const cC = IC.state,
              gC = null !== (CC = cC.timeRemaining) && void 0 !== CC ? CC : 0,
              yC = null !== (FC = cC.uc) && void 0 !== FC ? FC : 1,
              GC = pC * (1 - gC / yC);
            wC.current.style.strokeDashoffset = `${GC}`, zC.current && (zC.current.style.opacity = gC > 0 ? "1" : "0"), kC.current && MC && (kC.current.textContent = `${(gC/1e3).toFixed(1)}s`)
          }));
          return () => {
            CC()
          }
        }), [JC, MC]), (0, yC.jsxs)("div", {
          className: "QTETimedClick",
          ref: zC,
          style: {
            ...null !== NC && {
              "--scale": NC
            },
            ...null !== iC && {
              "--rotation": `${iC}deg`
            }
          },
          children: [(0, yC.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, yC.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, yC.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, yC.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: pC,
                ref: wC
              })]
            }), (0, yC.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, yC.jsx)(cC.d, {
                text: [{
                  icon: nC
                }],
                className: vC()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: tC
                })
              })
            })]
          }), (0, yC.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, yC.jsx)(cC.d, {
              text: GC,
              className: "QTETimedClickLabelText"
            }), MC && (0, yC.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: kC
            })]
          })]
        })
      })),
      MC = (0, IC.memo)((function(CC) {
        let {
          initialParameters: FC
        } = CC;
        const zC = (0, IC.useRef)(null),
          wC = (0, IC.useRef)(null),
          kC = (0, IC.useRef)(null),
          GC = (0, IC.useRef)(!1),
          vC = FC.description,
          pC = null === FC || void 0 === FC ? void 0 : FC.icon,
          nC = (0, gC.d)();
        return (0, IC.useEffect)((() => {
          const CC = nC.onFrame((() => {
            const CC = nC.getState();
            if (!CC.isActive) return;
            const FC = CC.state;
            if (zC.current) {
              const CC = 100 * (FC.catchZonePosition - FC.Tc / 2);
              zC.current.style.left = `${CC}%`, zC.current.style.width = 100 * FC.Tc + "%", FC.isCatching !== GC.current && (GC.current = FC.isCatching, FC.isCatching ? zC.current.classList.add("catching") : zC.current.classList.remove("catching"))
            }
            wC.current && (wC.current.style.left = 100 * FC.moverPosition + "%"), kC.current && (kC.current.value = FC.progress)
          }));
          return () => {
            CC()
          }
        }), [nC]), (0, yC.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, yC.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, yC.jsx)(cC.d, {
              text: vC
            })
          }), (0, yC.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: kC
          }), (0, yC.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, yC.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: zC
            }), (0, yC.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: wC,
              children: (0, yC.jsx)("span", {
                children: pC && (0, yC.jsx)(cC.d, {
                  text: [{
                    icon: pC,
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
    var NC = zC(467);
    const iC = (0, IC.memo)((function(CC) {
        let {
          initialParameters: FC
        } = CC;
        const zC = (0, IC.useRef)(null),
          wC = FC.label,
          kC = FC.jc,
          {
            icon: GC,
            scale: vC,
            rotation: pC
          } = null !== FC && void 0 !== FC ? FC : {},
          nC = 100 * (.5 - kC / 2),
          MC = 100 * kC,
          iC = (0, gC.d)();
        return (0, IC.useEffect)((() => {
          const CC = iC.onFrame((() => {
            const CC = iC.getState();
            if (!CC.isActive || !zC.current) return;
            const FC = CC.state;
            zC.current.style.left = 100 * FC.markerPosition + "%"
          }));
          return () => {
            CC()
          }
        }), [iC]), (0, yC.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, NC.C)(vC) && {
              "--scale": vC
            },
            ...!(0, NC.C)(pC) && {
              "--rotation": `${pC}deg`
            }
          },
          children: [GC && (0, yC.jsx)(cC.d, {
            text: [{
              icon: GC
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, yC.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, yC.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${nC}%`,
                width: `${MC}%`
              }
            }), (0, yC.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: zC
            })]
          }), (0, yC.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, yC.jsx)(cC.d, {
              text: wC
            })
          })]
        })
      })),
      tC = (0, IC.memo)((function(CC) {
        let {
          initialParameters: FC
        } = CC;
        const zC = (0, IC.useRef)(null),
          [wC, kC] = (0, IC.useState)((() => new Array(FC.Yc).fill("pending"))),
          [GC, vC] = (0, IC.useState)((() => {
            const CC = FC.oc;
            return (0, NC.C)(CC) || CC <= 0 ? [] : new Array(CC).fill("pending")
          })),
          pC = FC.label,
          {
            icon: nC
          } = FC,
          MC = (0, IC.useRef)(0),
          iC = (0, IC.useRef)(0),
          tC = (0, IC.useRef)([]),
          JC = (0, gC.d)();
        return (0, IC.useEffect)((() => {
          const CC = JC.onFrame((() => {
            const CC = JC.getState();
            if (!CC.isActive || !zC.current) return;
            const FC = CC.state,
              IC = 30 + 60 * FC.outerCircleProgress;
            if (zC.current.setAttribute("r", String(IC)), !0 === FC.lastClickResult && FC.successes > MC.current) {
              zC.current.classList.remove("QTERhythmClickOuterCircle--miss"), zC.current.classList.add("QTERhythmClickOuterCircle--hit");
              const CC = setTimeout((() => {
                var CC;
                null === (CC = zC.current) || void 0 === CC || CC.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              tC.current.push(CC)
            } else if (!1 === FC.lastClickResult && FC.misses > iC.current) {
              zC.current.classList.remove("QTERhythmClickOuterCircle--hit"), zC.current.classList.add("QTERhythmClickOuterCircle--miss");
              const CC = setTimeout((() => {
                var CC;
                null === (CC = zC.current) || void 0 === CC || CC.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              tC.current.push(CC)
            }
            FC.successes === MC.current && FC.misses === iC.current || (MC.current = FC.successes, iC.current = FC.misses, kC((CC => {
              const zC = [...CC];
              for (let IC = 0; IC < FC.Yc; IC++) zC[IC] = IC < FC.successes ? "success" : "pending";
              return zC
            })), vC((CC => {
              if (0 === CC.length) return CC;
              const zC = [...CC];
              for (let IC = 0; IC < zC.length; IC++) zC[IC] = IC < FC.misses ? "miss" : "pending";
              return zC
            })))
          }));
          return () => {
            CC();
            for (const CC of tC.current) clearTimeout(CC);
            tC.current = []
          }
        }), [JC]), (0, yC.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, yC.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: wC.map(((CC, FC) => (0, yC.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === CC ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, FC)))
          }), (0, yC.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, yC.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, yC.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, yC.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: zC
              })]
            }), nC && (0, yC.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, yC.jsx)(cC.d, {
                text: [{
                  icon: nC
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), GC.length > 0 && (0, yC.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: GC.map(((CC, FC) => (0, yC.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === CC ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, FC)))
          }), (0, yC.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, yC.jsx)(cC.d, {
              text: pC
            })
          })]
        })
      }));

    function JC(CC) {
      let {
        qte: FC
      } = CC;
      switch (FC.type) {
        case "progressBar":
          return (0, yC.jsx)(kC, {
            initialParameters: FC.parameters
          });
        case "timedClick":
          return (0, yC.jsx)(nC, {
            initialParameters: FC.parameters
          });
        case "gravityBar":
          return (0, yC.jsx)(MC, {
            initialParameters: FC.parameters
          });
        case "precisionBar":
          return (0, yC.jsx)(iC, {
            initialParameters: FC.parameters
          });
        case "rhythmClick":
          return (0, yC.jsx)(tC, {
            initialParameters: FC.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const fC = (0, IC.memo)((function() {
      const [CC, FC] = (0, IC.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, wC.d)("qteStateUpdated", (CC => {
        FC(CC)
      })), CC.isActive && CC.type ? (0, yC.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, yC.jsx)(JC, {
          qte: CC
        })
      }) : null
    }))
  },
  8683: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      d: () => kC
    });
    var IC = zC(81),
      wC = zC(1701),
      cC = zC(8690);
    const gC = {
        getState: () => cC.e.getCurrentState(),
        onFrame: wC.ob
      },
      yC = (0, IC.createContext)(gC);

    function kC() {
      return (0, IC.useContext)(yC)
    }
  },
  8774: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => uC,
      d: () => DC
    });
    var IC = zC(8778),
      wC = zC(481);
    const cC = 120,
      gC = 260,
      yC = 1.15,
      kC = 1.2,
      GC = 2,
      vC = 1.08,
      pC = .8,
      nC = .95,
      MC = 8,
      NC = "[\"')\\]\u300d\u300f\uff09]*",
      iC = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${NC}$`),
      tC = new RegExp(`[?\uff1f]${NC}$`),
      JC = new RegExp(`[!\uff01]${NC}$`),
      fC = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      UC = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      SC = new RegExp(`[${UC}]`),
      PC = new RegExp(`[${UC}]|[^${UC}]+`, "g"),
      WC = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function VC(CC) {
      let FC = 2166136261;
      for (let zC = 0; zC < CC.length; zC++) FC ^= CC.charCodeAt(zC), FC = Math.imul(FC, 16777619);
      return (FC >>> 0) / 4294967295 * 2 - 1
    }

    function aC(CC) {
      var FC;
      if (SC.test(CC)) return 1;
      const zC = CC.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        IC = zC.replace(/[^0-9]/g, "");
      if (IC.length > 0 && !/\p{L}/u.test(zC)) return Math.min(IC.length, 4);
      const wC = null !== (FC = zC.match(WC)) && void 0 !== FC ? FC : [];
      if (0 === wC.length) {
        var cC, gC;
        const CC = null !== (cC = null === (gC = zC.match(/\p{L}/gu)) || void 0 === gC ? void 0 : gC.length) && void 0 !== cC ? cC : 0;
        return 0 === CC ? 0 : Math.min(Math.max(1, Math.round(CC / 2.5)), MC)
      }
      const yC = zC.replace(/[^\p{L}]/gu, ""),
        kC = wC.length > 1 && "e" === wC.at(-1) && yC.endsWith("e") && !yC.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(CC.replace(/[^\p{L}]/gu, ""));
      return Math.min(wC.length - (kC ? 1 : 0), MC)
    }

    function HC(CC) {
      return CC.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function RC(CC) {
      const FC = CC.replace(/[^\p{L}]/gu, "");
      return FC.length >= 2 && FC === FC.toUpperCase() && FC !== FC.toLowerCase()
    }

    function OC(CC) {
      const FC = [];
      for (const IC of (0, wC.Gc)(CC))
        if ("string" === typeof IC)
          for (const CC of IC.split(/(\s+)/)) {
            if ("" === CC) continue;
            if (/^\s+$/.test(CC)) {
              FC.push({
                kind: "space",
                text: CC
              });
              continue
            }
            if (!SC.test(CC)) {
              FC.push({
                kind: "word",
                text: CC,
                delayMs: 0
              });
              continue
            }
            let IC = !0;
            for (const wC of null !== (zC = CC.match(PC)) && void 0 !== zC ? zC : []) {
              var zC;
              const CC = FC.at(-1);
              IC || "word" !== (null === CC || void 0 === CC ? void 0 : CC.kind) || SC.test(wC) || /[\p{L}\p{N}]/u.test(wC) ? (IC || FC.push({
                kind: "space",
                text: "\u200b"
              }), FC.push({
                kind: "word",
                text: wC,
                delayMs: 0
              }), IC = !1) : CC.text += wC
            }
          } else FC.push({
            kind: "icon",
            text: IC.icon,
            delayMs: 0
          });
      return FC
    }

    function bC(CC, FC) {
      var zC;
      const wC = FC && (0, IC.m)(FC),
        MC = null !== (zC = null === wC || void 0 === wC ? void 0 : wC.syllableMs) && void 0 !== zC ? zC : IC.d,
        NC = OC(CC),
        UC = [];
      let SC = [];
      for (const IC of NC) "space" !== IC.kind && (SC.push(IC), iC.test(IC.text) && (UC.push(SC), SC = []));
      UC.push(SC);
      const PC = [];
      let WC = 0;
      for (const IC of UC) {
        var bC, xC;
        const CC = null !== (bC = null === (xC = IC.at(-1)) || void 0 === xC ? void 0 : xC.text) && void 0 !== bC ? bC : "",
          FC = tC.test(CC),
          zC = JC.test(CC),
          NC = IC.map((CC => "word" === CC.kind ? aC(CC.text) : 1)),
          UC = NC.findLastIndex((CC => CC > 0));
        for (const [tC, JC] of IC.entries()) {
          const CC = "word" === JC.kind,
            IC = NC[tC];
          JC.delayMs = WC;
          for (let cC = 0; wC && cC < IC; cC++) {
            const {
              intonation: gC
            } = wC;
            let NC = UC > 0 ? -gC.declineSemitones * (tC / UC) : 0;
            NC += VC(`${HC(JC.text)}|${cC}`) * gC.variationSemitones;
            const iC = Math.min(1, gC.variationSemitones);
            let fC = wC.glideSemitones,
              SC = 1;
            zC && (NC += gC.exclaimLiftSemitones, SC *= yC), FC && tC === UC && (NC += gC.questionRiseSemitones * (IC > 1 ? .5 + .5 * cC / (IC - 1) : 1), cC === IC - 1 && (fC = Math.abs(fC) + gC.questionRiseSemitones / 2)), CC && RC(JC.text) && (NC += GC * iC, SC *= kC), IC > 1 && 0 === cC && (NC += pC * iC, SC *= vC), PC.push({
              atMs: WC + cC * MC,
              semitones: NC,
              glideSemitones: fC,
              durationMs: cC < IC - 1 ? Math.min(wC.durationMs, MC * nC) : wC.durationMs,
              level: SC
            })
          }
          WC += IC * MC + (iC.test(JC.text) ? gC : fC.test(JC.text) ? cC : 0)
        }
      }
      return {
        pieces: NC.map((CC => "space" === CC.kind ? CC : "icon" === CC.kind ? {
          kind: "icon",
          icon: CC.text,
          delayMs: CC.delayMs
        } : {
          kind: "word",
          text: CC.text,
          delayMs: CC.delayMs
        })),
        blips: PC
      }
    }
    var xC = zC(1598),
      ZC = zC(1623),
      EC = zC(2753);

    function QC(CC) {
      if ("string" === typeof CC) return CC;
      const FC = ZC.e.get().getCurrentLanguageCode();
      return (0, xC.s)(FC, CC.translationKey, (0, xC.r)(CC.params, EC.d.shown))
    }

    function DC(CC) {
      const FC = void 0 === CC.voice ? null : (0, IC.o)(CC.voice),
        zC = FC && (0, IC.m)(FC);
      return {
        plan: bC(QC(CC.line), zC),
        synth: zC
      }
    }

    function uC(CC) {
      const FC = [];
      let zC = [];
      for (const [wC, cC] of CC.entries()) {
        var IC;
        "space" === cC.kind && (" " !== cC.text || "icon" !== (null === (IC = CC[wC + 1]) || void 0 === IC ? void 0 : IC.kind)) ? (zC.length > 0 && FC.push(zC), FC.push([cC]), zC = []) : zC.push(cC)
      }
      return zC.length > 0 && FC.push(zC), FC
    }
  },
  8690: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => SC,
      g: () => JC
    });
    var IC = zC(1803),
      wC = zC(37);
    var cC = zC(169);
    var gC = zC(467);
    var yC = zC(5071),
      kC = zC(8695),
      GC = zC(8717),
      vC = zC(8506);
    class pC {
      constructor(CC, FC, zC, IC, wC, cC) {
        this.id = CC, this.type = FC, this.parameters = zC, this.tearDownNotification = IC, this.onDonePromise = wC, this.resolveRequest = cC
      }
    }
    const nC = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class MC {
      constructor(CC, FC, zC, IC, wC, cC) {
        this.id = CC, this.type = FC, this.parameters = zC, this.resolveRequest = IC, this.onDonePromise = wC, this.tearDownNotification = cC, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const gC = JC[FC];
        if (!gC) throw console.error(`No QTE implementation registered for type: ${FC}`), new Error(`No QTE implementation registered for type: ${FC}`);
        this.implementation = new gC(zC, (CC => {
          this.isCompleted = !0, this.resolveRequest(CC)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = wC.k.subscribe("QTEMouseState", (CC => {
          let {
            isDown: FC
          } = CC;
          this.isCompleted || this.implementation.handleMouseInput(FC)
        })), this.stopInputActions = (0, GC.h)((CC => {
          this.isCompleted || !nC.has(CC.action) && !(0, GC.d)(CC) || this.implementation.handleMouseInput(CC.down)
        })), this.tickSub = wC.k.subscribe("noaTick", (CC => {
          if (this.isCompleted) return;
          const FC = CC / 1e3;
          this.implementation.handleTick(FC)
        })), this.stopShellTicks = (0, kC.w)((() => {
          this.isCompleted || this.implementation.handleTick(yC.u / 1e3)
        }))
      }
      cleanup() {
        var CC, FC;
        this.mouseSub && (wC.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (CC = this.stopInputActions) || void 0 === CC || CC.call(this), this.stopInputActions = null, null === (FC = this.stopShellTicks) || void 0 === FC || FC.call(this), this.stopShellTicks = null, this.tickSub && (wC.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const NC = new IC.b,
      iC = new Map;
    let tC = null;
    const JC = {
      progressBar: class {
        constructor(CC, FC, zC) {
          var IC, wC, cC, gC;
          this.resolveRequest = FC, this.tearDownNotification = zC, this.progress = 0, this.xc = void 0, this.Zc = void 0, this.Ec = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const yC = CC;
          this.xc = null !== (IC = yC.xc) && void 0 !== IC ? IC : .075, this.Zc = null !== (wC = yC.Zc) && void 0 !== wC ? wC : 1, this.progress = null !== (cC = yC.bc) && void 0 !== cC ? cC : 30, this.Ec = null !== (gC = yC.Ec) && void 0 !== gC && gC, this.parameters = yC
        }
        handleMouseInput(CC) {
          CC && !this.isCompleted && (this.clickCount++, this.progress += this.Zc, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.xc, this.Ec && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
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
        constructor(CC, FC, zC) {
          var IC;
          this.resolveRequest = FC, this.tearDownNotification = zC, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = CC, this.timeWindowMs = null !== (IC = this.parameters.uc) && void 0 !== IC ? IC : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(CC) {
          if (!CC || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
        }
        getState() {
          const CC = Date.now() - this.startTime,
            FC = Math.max(0, this.timeWindowMs - CC);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: FC,
              uc: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(CC, FC, zC) {
          var IC;
          this.resolveRequest = FC, this.tearDownNotification = zC, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const wC = CC;
          this.parameters = {
            ...wC,
            Tc: cC.e.clamp(wC.Tc, .05, 1)
          }, this.progress = null !== (IC = wC.bc) && void 0 !== IC ? IC : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(CC) {
          this.isMouseDown = CC
        }
        handleTick(CC) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(CC))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const CC = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += CC * this.parameters.Bc * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const CC = cC.e.clamp(1 - .7 * this.parameters.Xc, 0, 1.4);
          return Math.floor(60 * CC + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.mc : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = cC.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const CC = this.parameters.Tc / 2,
            FC = CC,
            zC = 1 - CC;
          this.catchZonePosition <= FC ? (this.catchZonePosition = FC, this.catchZoneVelocity = 0) : this.catchZonePosition >= zC && (this.catchZonePosition = zC, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const CC = this.parameters.Tc / 2;
          return this.moverPosition >= this.catchZonePosition - CC && this.moverPosition <= this.catchZonePosition + CC
        }
        updateProgress(CC) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Lc * CC : this.progress -= this.parameters.lc * CC, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Ec && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Tc: this.parameters.Tc,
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
        constructor(CC, FC, zC) {
          var IC, wC, gC, yC, kC;
          this.resolveRequest = FC, this.tearDownNotification = zC, this.startTime = void 0, this.speed = void 0, this.jc = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const GC = CC;
          this.parameters = {
            ...GC,
            speed: null !== (IC = GC.speed) && void 0 !== IC ? IC : .5,
            jc: cC.e.clamp(GC.jc, .05, 1),
            label: null !== (wC = GC.label) && void 0 !== wC ? wC : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (gC = GC.icon) && void 0 !== gC ? gC : null,
            scale: null !== (yC = GC.scale) && void 0 !== yC ? yC : 1,
            rotation: null !== (kC = GC.rotation) && void 0 !== kC ? kC : 0
          }, this.speed = this.parameters.speed, this.jc = this.parameters.jc, this.startTime = Date.now()
        }
        handleMouseInput(CC) {
          if (CC) {
            this.updateMarkerPosition();
            const CC = Math.abs(this.markerPosition - .5) <= this.jc / 2;
            this.complete(CC)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const CC = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = CC <= .5 ? 2 * CC : 2 - 2 * CC
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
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
        constructor(CC, FC, zC) {
          this.resolveRequest = FC, this.tearDownNotification = zC, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = CC, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(CC) {
          if (!CC || this.isCompleted) return;
          const FC = this.getOuterCircleProgress();
          if (FC <= this.parameters.Ac && FC >= -this.parameters.Ac) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Yc) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, gC.C)(this.parameters.oc) && this.misses > this.parameters.oc ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Ac && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.rc
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Yc: this.parameters.Yc,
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

    function fC() {
      (0, vC.g)(yC.z.Qte, tC ? yC.z.Qte : 0), tC ? wC.k.sp("qteStateUpdated", tC.getState()) : wC.k.sp("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class UC {
      constructor(CC, FC) {
        this.resultPromise = CC, this.tearDownQTE = FC
      }
      static create(CC, FC, zC) {
        const IC = Promise.race([CC, FC]);
        return new UC(IC, zC)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class SC {
      static queueQTE(CC, FC, zC) {
        let IC, wC;
        const cC = new Promise((CC => {
            IC = CC
          })),
          gC = new Promise((CC => {
            wC = () => {
              CC("qteTornDown")
            }
          })),
          yC = Promise.race([cC, gC]).then((() => {})),
          kC = new pC(CC, FC, zC, wC, yC, IC);
        return iC.set(CC, kC), NC.enqueue(kC), tC || this.processNextQTE(), UC.create(cC, gC, wC)
      }
      static async processNextQTE() {
        if (tC || NC.isEmpty()) return void(NC.isEmpty() && tC && (tC = null, fC()));
        const CC = await NC.dequeue();
        if (!iC.has(CC.id)) return void await this.processNextQTE();
        iC.delete(CC.id);
        const FC = new MC(CC.id, CC.type, CC.parameters, CC.resolveRequest, CC.onDonePromise, CC.tearDownNotification);
        tC = FC, fC();
        try {
          await FC.waitUntilDone()
        } catch (zC) {
          console.error("Error while waiting for QTE to resolve:", zC.stack)
        }
        tC === FC && (tC.cleanup(), tC = null, fC()), await this.processNextQTE()
      }
      static cancelQTE(CC) {
        if (tC && tC.id === CC) return tC.tearDown(), tC = null, fC(), void this.processNextQTE();
        const FC = iC.get(CC);
        FC && (iC.delete(CC), FC.tearDownNotification())
      }
      static getCurrentState() {
        return tC ? tC.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        tC && (tC.tearDown(), tC = null), iC.forEach(((CC, FC) => {
          this.cancelQTE(FC)
        })), NC.emptyQueue(), iC.clear(), fC()
      }
    }
  },
  8778: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      f: () => IC,
      j: () => cC,
      m: () => kC,
      o: () => gC
    });
    const IC = ["sine", "triangle", "square", "sawtooth"],
      wC = 55,
      cC = {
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

    function gC(CC) {
      return "string" !== typeof CC ? CC : Object.hasOwn(cC, CC) ? cC[CC] : null
    }

    function yC(CC, FC, zC) {
      return Math.min(zC, Math.max(FC, CC))
    }

    function kC(CC) {
      const FC = yC(CC.durationMs, 10, 500),
        zC = yC(CC.attackMs, 0, FC),
        {
          intonation: wC
        } = CC;
      return {
        waveform: IC.includes(CC.waveform) ? CC.waveform : "sine",
        pitchHz: yC(CC.pitchHz, 20, 4e3),
        glideSemitones: yC(CC.glideSemitones, -24, 24),
        durationMs: FC,
        attackMs: zC,
        releaseMs: yC(CC.releaseMs, 0, FC - zC),
        lowpassHz: null === CC.lowpassHz ? null : yC(CC.lowpassHz, 20, 2e4),
        volume: yC(CC.volume, 0, 2),
        intonation: {
          variationSemitones: yC(wC.variationSemitones, 0, 6),
          declineSemitones: yC(wC.declineSemitones, 0, 12),
          questionRiseSemitones: yC(wC.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: yC(wC.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: yC(CC.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
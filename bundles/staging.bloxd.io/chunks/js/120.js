export const id = 120;
export const ids = [120];
export const modules = {
  8413: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => qZ,
      g: () => zZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(1509),
      yZ = QZ(8420),
      rZ = QZ(2593),
      NZ = QZ(4573),
      gZ = QZ(8425),
      IZ = QZ(1395);
    const CZ = new WeakMap;
    let KZ = 0;

    function vZ(ZZ) {
      let fZ = CZ.get(ZZ);
      return void 0 === fZ && (fZ = KZ++, CZ.set(ZZ, fZ)), fZ
    }

    function uZ(ZZ) {
      let {
        piece: fZ
      } = ZZ;
      return "space" === fZ.kind ? (0, IZ.jsx)(IZ.Fragment, {
        children: fZ.text
      }) : (0, IZ.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${fZ.delayMs}ms`
        },
        children: (0, IZ.jsx)(yZ.b, {
          text: "icon" === fZ.kind ? `[[${fZ.icon}]]` : fZ.text
        })
      })
    }

    function qZ(ZZ) {
      let {
        display: fZ
      } = ZZ;
      const {
        selectedLanguage: QZ
      } = (0, pZ.J)(), aZ = (0, GZ.useMemo)((() => (0, gZ.d)((0, gZ.h)(fZ).plan.pieces)), [fZ, QZ.code]);
      return (0, IZ.jsxs)("div", {
        className: sZ()("Dialogue", {
          DialogueAnimateIn: !1 !== fZ.animateIn
        }),
        children: [fZ.speakerName && (0, IZ.jsx)(rZ.c, {
          text: fZ.speakerName,
          className: "DialogueSpeaker"
        }), (0, IZ.jsx)("p", {
          className: "DialogueLine",
          children: aZ.map(((ZZ, fZ) => 1 === ZZ.length && "space" === ZZ[0].kind ? ZZ[0].text : (0, IZ.jsx)("span", {
            className: "DialogueGlue",
            children: ZZ.map(((ZZ, fZ) => (0, IZ.jsx)(uZ, {
              piece: ZZ
            }, fZ)))
          }, fZ)))
        })]
      })
    }
    const zZ = (0, GZ.memo)((function() {
      const ZZ = (0, NZ.i)("dialogue");
      return (0, IZ.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ZZ && (0, IZ.jsx)(qZ, {
          display: ZZ
        }, vZ(ZZ))
      })
    }))
  },
  8420: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ
    });
    var aZ = QZ(74),
      sZ = QZ(481),
      GZ = QZ(2820),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        text: fZ
      } = ZZ;
      const QZ = [];
      let yZ = "";
      return (0, sZ.Bc)(fZ).forEach(((ZZ, fZ) => {
        if ("string" === typeof ZZ || !(0, GZ.h)(ZZ.icon)) return void(yZ += "string" === typeof ZZ ? ZZ : ZZ.icon);
        const sZ = Math.max(0, yZ.trimEnd().search(/\S{1,12}$/));
        QZ.push((0, pZ.jsxs)(aZ.Fragment, {
          children: [yZ.slice(0, sZ), (0, pZ.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [yZ.slice(sZ), (0, pZ.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ZZ.icon,
              children: (0, pZ.jsx)(GZ.d, {
                itemName: ZZ.icon,
                amount: 0
              })
            })]
          })]
        }, fZ)), yZ = ""
      })), QZ.push(yZ), (0, pZ.jsx)(pZ.Fragment, {
        children: QZ
      })
    }
  },
  8351: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => hZ,
      c: () => zZ
    });
    var aZ = QZ(74),
      sZ = QZ(1900),
      GZ = QZ(2593),
      pZ = QZ(8356),
      yZ = QZ(1395);
    const rZ = (0, aZ.memo)((function(ZZ) {
      let {
        initialParameters: fZ
      } = ZZ;
      const QZ = (0, aZ.useRef)(null),
        sZ = (0, aZ.useRef)(null),
        rZ = (0, aZ.useRef)(0),
        NZ = (0, aZ.useRef)(null),
        gZ = fZ.description,
        IZ = fZ.AQ,
        {
          scale: CZ,
          rotation: KZ
        } = null !== fZ && void 0 !== fZ ? fZ : {},
        vZ = (0, pZ.f)();
      return (0, aZ.useEffect)((() => {
        const ZZ = vZ.onFrame((() => {
          const ZZ = vZ.getState();
          if (!ZZ.isActive || !QZ.current || !sZ.current) return;
          const fZ = ZZ.state;
          if (QZ.current.value = fZ.progress, fZ.clickCount > rZ.current) {
            rZ.current = fZ.clickCount;
            const ZZ = sZ.current;
            ZZ.classList.add("pulse"), NZ.current = setTimeout((() => {
              ZZ.classList.remove("pulse")
            }), 100)
          }
        }));
        return () => {
          clearTimeout(NZ.current), ZZ()
        }
      }), [vZ]), (0, yZ.jsx)(yZ.Fragment, {
        children: (0, yZ.jsxs)("div", {
          className: "QTEProgressBarWrapper",
          style: {
            ...null !== CZ && {
              "--scale": CZ
            },
            ...null !== KZ && {
              "--rotation": `${KZ}deg`
            }
          },
          children: [(0, yZ.jsx)("progress", {
            id: "catch",
            max: 100,
            className: "QTEProgressBar",
            ref: QZ
          }), (0, yZ.jsx)("span", {
            className: "QTEProgressBarInteractionIndicator",
            ref: sZ,
            children: (0, yZ.jsx)(GZ.c, {
              text: [{
                icon: IZ
              }]
            })
          }), (0, yZ.jsx)("div", {
            className: "QTEProgressBarDescription",
            children: (0, yZ.jsx)(GZ.c, {
              text: gZ
            })
          })]
        })
      })
    }));
    var NZ = QZ(1360),
      gZ = QZ.n(NZ);
    const IZ = 2 * Math.PI * 90,
      CZ = (0, aZ.memo)((function(ZZ) {
        let {
          initialParameters: fZ
        } = ZZ;
        const QZ = (0, aZ.useRef)(null),
          sZ = (0, aZ.useRef)(null),
          rZ = (0, aZ.useRef)(null),
          NZ = fZ.label,
          CZ = fZ.icon,
          KZ = fZ.LQ,
          {
            scale: vZ,
            rotation: uZ,
            eQ: qZ
          } = null !== fZ && void 0 !== fZ ? fZ : {},
          zZ = (0, pZ.f)();
        return (0, aZ.useEffect)((() => {
          const ZZ = zZ.onFrame((() => {
            var ZZ, fZ;
            const aZ = zZ.getState();
            if (!aZ.isActive || !sZ.current) return;
            const GZ = aZ.state,
              pZ = null !== (ZZ = GZ.timeRemaining) && void 0 !== ZZ ? ZZ : 0,
              yZ = null !== (fZ = GZ.SQ) && void 0 !== fZ ? fZ : 1,
              NZ = IZ * (1 - pZ / yZ);
            sZ.current.style.strokeDashoffset = `${NZ}`, QZ.current && (QZ.current.style.opacity = pZ > 0 ? "1" : "0"), rZ.current && KZ && (rZ.current.textContent = `${(pZ/1e3).toFixed(1)}s`)
          }));
          return () => {
            ZZ()
          }
        }), [zZ, KZ]), (0, yZ.jsxs)("div", {
          className: "QTETimedClick",
          ref: QZ,
          style: {
            ...null !== vZ && {
              "--scale": vZ
            },
            ...null !== uZ && {
              "--rotation": `${uZ}deg`
            }
          },
          children: [(0, yZ.jsxs)("div", {
            className: "QTETimedClickCircleContainer",
            children: [(0, yZ.jsxs)("svg", {
              className: "QTETimedClickCircularProgress",
              viewBox: "0 0 200 200",
              children: [(0, yZ.jsx)("circle", {
                className: "QTETimedClickProgressTrack",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12"
              }), (0, yZ.jsx)("circle", {
                className: "QTETimedClickProgressArc",
                cx: "100",
                cy: "100",
                r: 90,
                fill: "none",
                strokeWidth: "12",
                strokeLinecap: "square",
                strokeDasharray: IZ,
                ref: sZ
              })]
            }), (0, yZ.jsx)("div", {
              className: "QTETimedClickCenterContent",
              children: (0, yZ.jsx)(GZ.c, {
                text: [{
                  icon: CZ
                }],
                className: gZ()("QTETimedClickInnerText", {
                  QTETimedClickBreathe: qZ
                })
              })
            })]
          }), (0, yZ.jsxs)("div", {
            className: "QTETimedClickRightTextContainer",
            children: [(0, yZ.jsx)(GZ.c, {
              text: NZ,
              className: "QTETimedClickLabelText"
            }), KZ && (0, yZ.jsx)("span", {
              className: "QTETimedClickTimeText",
              ref: rZ
            })]
          })]
        })
      })),
      KZ = (0, aZ.memo)((function(ZZ) {
        let {
          initialParameters: fZ
        } = ZZ;
        const QZ = (0, aZ.useRef)(null),
          sZ = (0, aZ.useRef)(null),
          rZ = (0, aZ.useRef)(null),
          NZ = (0, aZ.useRef)(!1),
          gZ = fZ.description,
          IZ = null === fZ || void 0 === fZ ? void 0 : fZ.icon,
          CZ = (0, pZ.f)();
        return (0, aZ.useEffect)((() => {
          const ZZ = CZ.onFrame((() => {
            const ZZ = CZ.getState();
            if (!ZZ.isActive) return;
            const fZ = ZZ.state;
            if (QZ.current) {
              const ZZ = 100 * (fZ.catchZonePosition - fZ.dQ / 2);
              QZ.current.style.left = `${ZZ}%`, QZ.current.style.width = 100 * fZ.dQ + "%", fZ.isCatching !== NZ.current && (NZ.current = fZ.isCatching, fZ.isCatching ? QZ.current.classList.add("catching") : QZ.current.classList.remove("catching"))
            }
            sZ.current && (sZ.current.style.left = 100 * fZ.moverPosition + "%"), rZ.current && (rZ.current.value = fZ.progress)
          }));
          return () => {
            ZZ()
          }
        }), [CZ]), (0, yZ.jsxs)("div", {
          className: "QTEGravityBar",
          children: [(0, yZ.jsx)("div", {
            className: "QTEGravityBarDescription",
            children: (0, yZ.jsx)(GZ.c, {
              text: gZ
            })
          }), (0, yZ.jsx)("progress", {
            max: 100,
            className: "QTEGravityBarProgress",
            ref: rZ
          }), (0, yZ.jsxs)("div", {
            className: "QTEGravityBarTrack",
            children: [(0, yZ.jsx)("div", {
              className: "QTEGravityBarCatchZone",
              ref: QZ
            }), (0, yZ.jsx)("div", {
              className: "QTEGravityBarMover",
              ref: sZ,
              children: (0, yZ.jsx)("span", {
                children: IZ && (0, yZ.jsx)(GZ.c, {
                  text: [{
                    icon: IZ,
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
    var vZ = QZ(472);
    const uZ = (0, aZ.memo)((function(ZZ) {
        let {
          initialParameters: fZ
        } = ZZ;
        const QZ = (0, aZ.useRef)(null),
          sZ = fZ.label,
          rZ = fZ.DQ,
          {
            icon: NZ,
            scale: gZ,
            rotation: IZ
          } = null !== fZ && void 0 !== fZ ? fZ : {},
          CZ = 100 * (.5 - rZ / 2),
          KZ = 100 * rZ,
          uZ = (0, pZ.f)();
        return (0, aZ.useEffect)((() => {
          const ZZ = uZ.onFrame((() => {
            const ZZ = uZ.getState();
            if (!ZZ.isActive || !QZ.current) return;
            const fZ = ZZ.state;
            QZ.current.style.left = 100 * fZ.markerPosition + "%"
          }));
          return () => {
            ZZ()
          }
        }), [uZ]), (0, yZ.jsxs)("div", {
          className: "QTEPrecisionBarWrapper",
          style: {
            ...!(0, vZ.I)(gZ) && {
              "--scale": gZ
            },
            ...!(0, vZ.I)(IZ) && {
              "--rotation": `${IZ}deg`
            }
          },
          children: [NZ && (0, yZ.jsx)(GZ.c, {
            text: [{
              icon: NZ
            }],
            className: "QTEPrecisionBarIcon"
          }), (0, yZ.jsxs)("div", {
            className: "QTEPrecisionBarTrack",
            children: [(0, yZ.jsx)("div", {
              className: "QTEPrecisionBarSuccessZone",
              style: {
                left: `${CZ}%`,
                width: `${KZ}%`
              }
            }), (0, yZ.jsx)("div", {
              className: "QTEPrecisionBarMarker",
              ref: QZ
            })]
          }), (0, yZ.jsx)("div", {
            className: "QTEPrecisionBarLabel",
            children: (0, yZ.jsx)(GZ.c, {
              text: sZ
            })
          })]
        })
      })),
      qZ = (0, aZ.memo)((function(ZZ) {
        let {
          initialParameters: fZ
        } = ZZ;
        const QZ = (0, aZ.useRef)(null),
          [sZ, rZ] = (0, aZ.useState)((() => new Array(fZ.OQ).fill("pending"))),
          [NZ, gZ] = (0, aZ.useState)((() => {
            const ZZ = fZ.RQ;
            return (0, vZ.I)(ZZ) || ZZ <= 0 ? [] : new Array(ZZ).fill("pending")
          })),
          IZ = fZ.label,
          {
            icon: CZ
          } = fZ,
          KZ = (0, aZ.useRef)(0),
          uZ = (0, aZ.useRef)(0),
          qZ = (0, aZ.useRef)([]),
          zZ = (0, pZ.f)();
        return (0, aZ.useEffect)((() => {
          const ZZ = zZ.onFrame((() => {
            const ZZ = zZ.getState();
            if (!ZZ.isActive || !QZ.current) return;
            const fZ = ZZ.state,
              aZ = 30 + 60 * fZ.outerCircleProgress;
            if (QZ.current.setAttribute("r", String(aZ)), !0 === fZ.lastClickResult && fZ.successes > KZ.current) {
              QZ.current.classList.remove("QTERhythmClickOuterCircle--miss"), QZ.current.classList.add("QTERhythmClickOuterCircle--hit");
              const ZZ = setTimeout((() => {
                var ZZ;
                null === (ZZ = QZ.current) || void 0 === ZZ || ZZ.classList.remove("QTERhythmClickOuterCircle--hit")
              }), 200);
              qZ.current.push(ZZ)
            } else if (!1 === fZ.lastClickResult && fZ.misses > uZ.current) {
              QZ.current.classList.remove("QTERhythmClickOuterCircle--hit"), QZ.current.classList.add("QTERhythmClickOuterCircle--miss");
              const ZZ = setTimeout((() => {
                var ZZ;
                null === (ZZ = QZ.current) || void 0 === ZZ || ZZ.classList.remove("QTERhythmClickOuterCircle--miss")
              }), 200);
              qZ.current.push(ZZ)
            }
            fZ.successes === KZ.current && fZ.misses === uZ.current || (KZ.current = fZ.successes, uZ.current = fZ.misses, rZ((ZZ => {
              const QZ = [...ZZ];
              for (let aZ = 0; aZ < fZ.OQ; aZ++) QZ[aZ] = aZ < fZ.successes ? "success" : "pending";
              return QZ
            })), gZ((ZZ => {
              if (0 === ZZ.length) return ZZ;
              const QZ = [...ZZ];
              for (let aZ = 0; aZ < QZ.length; aZ++) QZ[aZ] = aZ < fZ.misses ? "miss" : "pending";
              return QZ
            })))
          }));
          return () => {
            ZZ();
            for (const ZZ of qZ.current) clearTimeout(ZZ);
            qZ.current = []
          }
        }), [zZ]), (0, yZ.jsxs)("div", {
          className: "QTERhythmClickWrapper",
          children: [(0, yZ.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: sZ.map(((ZZ, fZ) => (0, yZ.jsx)("div", {
              className: "QTERhythmClickDot" + ("success" === ZZ ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
            }, fZ)))
          }), (0, yZ.jsxs)("div", {
            className: "QTERhythmClickCircleContainer",
            children: [(0, yZ.jsxs)("svg", {
              className: "QTERhythmClickSvg",
              viewBox: "0 0 200 200",
              children: [(0, yZ.jsx)("circle", {
                className: "QTERhythmClickInnerCircle",
                cx: "100",
                cy: "100",
                r: 30
              }), (0, yZ.jsx)("circle", {
                className: "QTERhythmClickOuterCircle",
                cx: "100",
                cy: "100",
                r: 90,
                ref: QZ
              })]
            }), CZ && (0, yZ.jsx)("div", {
              className: "QTERhythmClickCenterContent",
              children: (0, yZ.jsx)(GZ.c, {
                text: [{
                  icon: CZ
                }],
                className: "QTERhythmClickIcon"
              })
            })]
          }), NZ.length > 0 && (0, yZ.jsx)("div", {
            className: "QTERhythmClickProgress",
            children: NZ.map(((ZZ, fZ) => (0, yZ.jsx)("div", {
              className: "QTERhythmClickDot" + ("miss" === ZZ ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
            }, fZ)))
          }), (0, yZ.jsx)("div", {
            className: "QTERhythmClickLabel",
            children: (0, yZ.jsx)(GZ.c, {
              text: IZ
            })
          })]
        })
      }));

    function zZ(ZZ) {
      let {
        qte: fZ
      } = ZZ;
      switch (fZ.type) {
        case "progressBar":
          return (0, yZ.jsx)(rZ, {
            initialParameters: fZ.parameters
          });
        case "timedClick":
          return (0, yZ.jsx)(CZ, {
            initialParameters: fZ.parameters
          });
        case "gravityBar":
          return (0, yZ.jsx)(KZ, {
            initialParameters: fZ.parameters
          });
        case "precisionBar":
          return (0, yZ.jsx)(uZ, {
            initialParameters: fZ.parameters
          });
        case "rhythmClick":
          return (0, yZ.jsx)(qZ, {
            initialParameters: fZ.parameters
          });
        default:
          return console.warn("Unknown QTE type"), null
      }
    }
    const hZ = (0, aZ.memo)((function() {
      const [ZZ, fZ] = (0, aZ.useState)({
        type: null,
        parameters: null,
        state: null,
        isActive: !1
      });
      return (0, sZ.i)("qteStateUpdated", (ZZ => {
        fZ(ZZ)
      })), ZZ.isActive && ZZ.type ? (0, yZ.jsx)("div", {
        className: "QTE",
        "data-camera-keeper": "",
        children: (0, yZ.jsx)(zZ, {
          qte: ZZ
        })
      }) : null
    }))
  },
  8356: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      f: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(1614),
      GZ = QZ(8359);
    const pZ = {
        getState: () => GZ.b.getCurrentState(),
        onFrame: sZ.db
      },
      yZ = (0, aZ.createContext)(pZ);

    function rZ() {
      return (0, aZ.useContext)(yZ)
    }
  },
  8425: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => tZ,
      h: () => EZ
    });
    var aZ = QZ(8434),
      sZ = QZ(481);
    const GZ = 120,
      pZ = 260,
      yZ = 1.15,
      rZ = 1.2,
      NZ = 2,
      gZ = 1.08,
      IZ = .8,
      CZ = .95,
      KZ = 8,
      vZ = "[\"')\\]\u300d\u300f\uff09]*",
      uZ = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${vZ}$`),
      qZ = new RegExp(`[?\uff1f]${vZ}$`),
      zZ = new RegExp(`[!\uff01]${vZ}$`),
      hZ = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      oZ = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      nZ = new RegExp(`[${oZ}]`),
      JZ = new RegExp(`[${oZ}]|[^${oZ}]+`, "g"),
      cZ = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function bZ(ZZ) {
      let fZ = 2166136261;
      for (let QZ = 0; QZ < ZZ.length; QZ++) fZ ^= ZZ.charCodeAt(QZ), fZ = Math.imul(fZ, 16777619);
      return (fZ >>> 0) / 4294967295 * 2 - 1
    }

    function AZ(ZZ) {
      var fZ;
      if (nZ.test(ZZ)) return 1;
      const QZ = ZZ.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        aZ = QZ.replace(/[^0-9]/g, "");
      if (aZ.length > 0 && !/\p{L}/u.test(QZ)) return Math.min(aZ.length, 4);
      const sZ = null !== (fZ = QZ.match(cZ)) && void 0 !== fZ ? fZ : [];
      if (0 === sZ.length) {
        var GZ, pZ;
        const ZZ = null !== (GZ = null === (pZ = QZ.match(/\p{L}/gu)) || void 0 === pZ ? void 0 : pZ.length) && void 0 !== GZ ? GZ : 0;
        return 0 === ZZ ? 0 : Math.min(Math.max(1, Math.round(ZZ / 2.5)), KZ)
      }
      const yZ = QZ.replace(/[^\p{L}]/gu, ""),
        rZ = sZ.length > 1 && "e" === sZ.at(-1) && yZ.endsWith("e") && !yZ.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ZZ.replace(/[^\p{L}]/gu, ""));
      return Math.min(sZ.length - (rZ ? 1 : 0), KZ)
    }

    function WZ(ZZ) {
      return ZZ.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function SZ(ZZ) {
      const fZ = ZZ.replace(/[^\p{L}]/gu, "");
      return fZ.length >= 2 && fZ === fZ.toUpperCase() && fZ !== fZ.toLowerCase()
    }

    function LZ(ZZ, fZ) {
      var QZ;
      const KZ = fZ && (0, aZ.k)(fZ),
        vZ = null !== (QZ = null === KZ || void 0 === KZ ? void 0 : KZ.syllableMs) && void 0 !== QZ ? QZ : aZ.c,
        oZ = function(ZZ) {
          const fZ = [];
          for (const aZ of (0, sZ.Bc)(ZZ))
            if ("string" === typeof aZ)
              for (const ZZ of aZ.split(/(\s+)/)) {
                if ("" === ZZ) continue;
                if (/^\s+$/.test(ZZ)) {
                  fZ.push({
                    kind: "space",
                    text: ZZ
                  });
                  continue
                }
                if (!nZ.test(ZZ)) {
                  fZ.push({
                    kind: "word",
                    text: ZZ,
                    delayMs: 0
                  });
                  continue
                }
                let aZ = !0;
                for (const sZ of null !== (QZ = ZZ.match(JZ)) && void 0 !== QZ ? QZ : []) {
                  var QZ;
                  const ZZ = fZ.at(-1);
                  aZ || "word" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) || nZ.test(sZ) || /[\p{L}\p{N}]/u.test(sZ) ? (aZ || fZ.push({
                    kind: "space",
                    text: "\u200b"
                  }), fZ.push({
                    kind: "word",
                    text: sZ,
                    delayMs: 0
                  }), aZ = !1) : ZZ.text += sZ
                }
              } else fZ.push({
                kind: "icon",
                text: aZ.icon,
                delayMs: 0
              });
          return fZ
        }(ZZ),
        cZ = [];
      let LZ = [];
      for (const aZ of oZ) "space" !== aZ.kind && (LZ.push(aZ), uZ.test(aZ.text) && (cZ.push(LZ), LZ = []));
      cZ.push(LZ);
      const eZ = [];
      let MZ = 0;
      for (const aZ of cZ) {
        var XZ, dZ;
        const ZZ = null !== (XZ = null === (dZ = aZ.at(-1)) || void 0 === dZ ? void 0 : dZ.text) && void 0 !== XZ ? XZ : "",
          fZ = qZ.test(ZZ),
          QZ = zZ.test(ZZ),
          sZ = aZ.map((ZZ => "word" === ZZ.kind ? AZ(ZZ.text) : 1)),
          oZ = sZ.findLastIndex((ZZ => ZZ > 0));
        for (const [qZ, zZ] of aZ.entries()) {
          const ZZ = "word" === zZ.kind,
            aZ = sZ[qZ];
          zZ.delayMs = MZ;
          for (let sZ = 0; KZ && sZ < aZ; sZ++) {
            const {
              intonation: GZ
            } = KZ;
            let pZ = oZ > 0 ? -GZ.declineSemitones * (qZ / oZ) : 0;
            pZ += bZ(`${WZ(zZ.text)}|${sZ}`) * GZ.variationSemitones;
            const uZ = Math.min(1, GZ.variationSemitones);
            let hZ = KZ.glideSemitones,
              nZ = 1;
            QZ && (pZ += GZ.exclaimLiftSemitones, nZ *= yZ), fZ && qZ === oZ && (pZ += GZ.questionRiseSemitones * (aZ > 1 ? .5 + .5 * sZ / (aZ - 1) : 1), sZ === aZ - 1 && (hZ = Math.abs(hZ) + GZ.questionRiseSemitones / 2)), ZZ && SZ(zZ.text) && (pZ += NZ * uZ, nZ *= rZ), aZ > 1 && 0 === sZ && (pZ += IZ * uZ, nZ *= gZ), eZ.push({
              atMs: MZ + sZ * vZ,
              semitones: pZ,
              glideSemitones: hZ,
              durationMs: sZ < aZ - 1 ? Math.min(KZ.durationMs, vZ * CZ) : KZ.durationMs,
              level: nZ
            })
          }
          MZ += aZ * vZ + (uZ.test(zZ.text) ? pZ : hZ.test(zZ.text) ? GZ : 0)
        }
      }
      return {
        pieces: oZ.map((ZZ => "space" === ZZ.kind ? ZZ : "icon" === ZZ.kind ? {
          kind: "icon",
          icon: ZZ.text,
          delayMs: ZZ.delayMs
        } : {
          kind: "word",
          text: ZZ.text,
          delayMs: ZZ.delayMs
        })),
        blips: eZ
      }
    }
    var eZ = QZ(1509),
      MZ = QZ(1559),
      XZ = QZ(2645);

    function dZ(ZZ) {
      if ("string" === typeof ZZ) return ZZ;
      const fZ = MZ.f.get().getCurrentLanguageCode();
      return (0, eZ.z)(fZ, ZZ.translationKey, (0, eZ.v)(ZZ.params, XZ.b.shown))
    }

    function EZ(ZZ) {
      const fZ = void 0 === ZZ.voice ? null : (0, aZ.n)(ZZ.voice),
        QZ = fZ && (0, aZ.k)(fZ);
      return {
        plan: LZ(dZ(ZZ.line), QZ),
        synth: QZ
      }
    }

    function tZ(ZZ) {
      const fZ = [];
      let QZ = [];
      for (const [sZ, GZ] of ZZ.entries()) {
        var aZ;
        "space" === GZ.kind && (" " !== GZ.text || "icon" !== (null === (aZ = ZZ[sZ + 1]) || void 0 === aZ ? void 0 : aZ.kind)) ? (QZ.length > 0 && fZ.push(QZ), fZ.push([GZ]), QZ = []) : QZ.push(GZ)
      }
      return QZ.length > 0 && fZ.push(QZ), fZ
    }
  },
  8359: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => nZ,
      d: () => zZ
    });
    var aZ = QZ(1732),
      sZ = QZ(23);
    var GZ = QZ(167);
    var pZ = QZ(472);
    var yZ = QZ(4543),
      rZ = QZ(8367),
      NZ = QZ(8389),
      gZ = QZ(8169);
    class IZ {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.id = ZZ, this.type = fZ, this.parameters = QZ, this.tearDownNotification = aZ, this.onDonePromise = sZ, this.resolveRequest = GZ
      }
    }
    const CZ = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class KZ {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.id = ZZ, this.type = fZ, this.parameters = QZ, this.resolveRequest = aZ, this.onDonePromise = sZ, this.tearDownNotification = GZ, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const pZ = zZ[fZ];
        if (!pZ) throw console.error(`No QTE implementation registered for type: ${fZ}`), new Error(`No QTE implementation registered for type: ${fZ}`);
        this.implementation = new pZ(QZ, (ZZ => {
          this.isCompleted = !0, this.resolveRequest(ZZ)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = sZ.l.subscribe("QTEMouseState", (ZZ => {
          let {
            isDown: fZ
          } = ZZ;
          this.isCompleted || this.implementation.handleMouseInput(fZ)
        })), this.stopInputActions = (0, NZ.h)((ZZ => {
          this.isCompleted || !CZ.has(ZZ.action) && !(0, NZ.d)(ZZ) || this.implementation.handleMouseInput(ZZ.down)
        })), this.tickSub = sZ.l.subscribe("noaTick", (ZZ => {
          if (this.isCompleted) return;
          const fZ = ZZ / 1e3;
          this.implementation.handleTick(fZ)
        })), this.stopShellTicks = (0, rZ.x)((() => {
          this.isCompleted || this.implementation.handleTick(yZ.u / 1e3)
        }))
      }
      cleanup() {
        var ZZ, fZ;
        this.mouseSub && (sZ.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ZZ = this.stopInputActions) || void 0 === ZZ || ZZ.call(this), this.stopInputActions = null, null === (fZ = this.stopShellTicks) || void 0 === fZ || fZ.call(this), this.stopShellTicks = null, this.tickSub && (sZ.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const vZ = new aZ.d,
      uZ = new Map;
    let qZ = null;
    const zZ = {
      progressBar: class {
        constructor(ZZ, fZ, QZ) {
          var aZ, sZ, GZ, pZ;
          this.resolveRequest = fZ, this.tearDownNotification = QZ, this.progress = 0, this.JQ = void 0, this.cQ = void 0, this.bQ = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const yZ = ZZ;
          this.JQ = null !== (aZ = yZ.JQ) && void 0 !== aZ ? aZ : .075, this.cQ = null !== (sZ = yZ.cQ) && void 0 !== sZ ? sZ : 1, this.progress = null !== (GZ = yZ.nQ) && void 0 !== GZ ? GZ : 30, this.bQ = null !== (pZ = yZ.bQ) && void 0 !== pZ && pZ, this.parameters = yZ
        }
        handleMouseInput(ZZ) {
          ZZ && !this.isCompleted && (this.clickCount++, this.progress += this.cQ, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.JQ, this.bQ && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ZZ) {
          this.isCompleted = !0, this.resolveRequest(ZZ)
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
        constructor(ZZ, fZ, QZ) {
          var aZ;
          this.resolveRequest = fZ, this.tearDownNotification = QZ, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ZZ, this.timeWindowMs = null !== (aZ = this.parameters.SQ) && void 0 !== aZ ? aZ : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ZZ) {
          if (!ZZ || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ZZ) {
          this.isCompleted = !0, this.resolveRequest(ZZ)
        }
        getState() {
          const ZZ = Date.now() - this.startTime,
            fZ = Math.max(0, this.timeWindowMs - ZZ);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: fZ,
              SQ: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ZZ, fZ, QZ) {
          var aZ;
          this.resolveRequest = fZ, this.tearDownNotification = QZ, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const sZ = ZZ;
          this.parameters = {
            ...sZ,
            dQ: GZ.d.clamp(sZ.dQ, .05, 1)
          }, this.progress = null !== (aZ = sZ.nQ) && void 0 !== aZ ? aZ : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ZZ) {
          this.isMouseDown = ZZ
        }
        handleTick(ZZ) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ZZ))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ZZ = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ZZ * this.parameters.EQ * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ZZ = GZ.d.clamp(1 - .7 * this.parameters.tQ, 0, 1.4);
          return Math.floor(60 * ZZ + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.iQ : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = GZ.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ZZ = this.parameters.dQ / 2,
            fZ = ZZ,
            QZ = 1 - ZZ;
          this.catchZonePosition <= fZ ? (this.catchZonePosition = fZ, this.catchZoneVelocity = 0) : this.catchZonePosition >= QZ && (this.catchZonePosition = QZ, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ZZ = this.parameters.dQ / 2;
          return this.moverPosition >= this.catchZonePosition - ZZ && this.moverPosition <= this.catchZonePosition + ZZ
        }
        updateProgress(ZZ) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.UQ * ZZ : this.progress -= this.parameters.kQ * ZZ, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.bQ && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ZZ) {
          this.isCompleted = !0, this.resolveRequest(ZZ)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              dQ: this.parameters.dQ,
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
        constructor(ZZ, fZ, QZ) {
          var aZ, sZ, pZ, yZ, rZ;
          this.resolveRequest = fZ, this.tearDownNotification = QZ, this.startTime = void 0, this.speed = void 0, this.DQ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const NZ = ZZ;
          this.parameters = {
            ...NZ,
            speed: null !== (aZ = NZ.speed) && void 0 !== aZ ? aZ : .5,
            DQ: GZ.d.clamp(NZ.DQ, .05, 1),
            label: null !== (sZ = NZ.label) && void 0 !== sZ ? sZ : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (pZ = NZ.icon) && void 0 !== pZ ? pZ : null,
            scale: null !== (yZ = NZ.scale) && void 0 !== yZ ? yZ : 1,
            rotation: null !== (rZ = NZ.rotation) && void 0 !== rZ ? rZ : 0
          }, this.speed = this.parameters.speed, this.DQ = this.parameters.DQ, this.startTime = Date.now()
        }
        handleMouseInput(ZZ) {
          if (ZZ) {
            this.updateMarkerPosition();
            const ZZ = Math.abs(this.markerPosition - .5) <= this.DQ / 2;
            this.complete(ZZ)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ZZ = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ZZ <= .5 ? 2 * ZZ : 2 - 2 * ZZ
        }
        complete(ZZ) {
          this.isCompleted = !0, this.resolveRequest(ZZ)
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
        constructor(ZZ, fZ, QZ) {
          this.resolveRequest = fZ, this.tearDownNotification = QZ, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ZZ, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ZZ) {
          if (!ZZ || this.isCompleted) return;
          const fZ = this.getOuterCircleProgress();
          if (fZ <= this.parameters.TQ && fZ >= -this.parameters.TQ) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.OQ) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, pZ.I)(this.parameters.RQ) && this.misses > this.parameters.RQ ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.TQ && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.FQ
        }
        complete(ZZ) {
          this.isCompleted = !0, this.resolveRequest(ZZ)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              OQ: this.parameters.OQ,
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

    function hZ() {
      (0, gZ.e)(yZ.B.Qte, qZ ? yZ.B.Qte : 0), qZ ? sZ.l.jI("qteStateUpdated", qZ.getState()) : sZ.l.jI("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class oZ {
      constructor(ZZ, fZ) {
        this.resultPromise = ZZ, this.tearDownQTE = fZ
      }
      static create(ZZ, fZ, QZ) {
        const aZ = Promise.race([ZZ, fZ]);
        return new oZ(aZ, QZ)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class nZ {
      static queueQTE(ZZ, fZ, QZ) {
        let aZ, sZ;
        const GZ = new Promise((ZZ => {
            aZ = ZZ
          })),
          pZ = new Promise((ZZ => {
            sZ = () => {
              ZZ("qteTornDown")
            }
          })),
          yZ = Promise.race([GZ, pZ]).then((() => {})),
          rZ = new IZ(ZZ, fZ, QZ, sZ, yZ, aZ);
        return uZ.set(ZZ, rZ), vZ.enqueue(rZ), qZ || this.processNextQTE(), oZ.create(GZ, pZ, sZ)
      }
      static async processNextQTE() {
        if (qZ || vZ.isEmpty()) return void(vZ.isEmpty() && qZ && (qZ = null, hZ()));
        const ZZ = await vZ.dequeue();
        if (!uZ.has(ZZ.id)) return void await this.processNextQTE();
        uZ.delete(ZZ.id);
        const fZ = new KZ(ZZ.id, ZZ.type, ZZ.parameters, ZZ.resolveRequest, ZZ.onDonePromise, ZZ.tearDownNotification);
        qZ = fZ, hZ();
        try {
          await fZ.waitUntilDone()
        } catch (QZ) {
          console.error("Error while waiting for QTE to resolve:", QZ.stack)
        }
        qZ === fZ && (qZ.cleanup(), qZ = null, hZ()), await this.processNextQTE()
      }
      static cancelQTE(ZZ) {
        if (qZ && qZ.id === ZZ) return qZ.tearDown(), qZ = null, hZ(), void this.processNextQTE();
        const fZ = uZ.get(ZZ);
        fZ && (uZ.delete(ZZ), fZ.tearDownNotification())
      }
      static getCurrentState() {
        return qZ ? qZ.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        qZ && (qZ.tearDown(), qZ = null), uZ.forEach(((ZZ, fZ) => {
          this.cancelQTE(fZ)
        })), vZ.emptyQueue(), uZ.clear(), hZ()
      }
    }
  },
  8434: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      g: () => aZ,
      j: () => GZ,
      k: () => rZ,
      n: () => pZ
    });
    const aZ = ["sine", "triangle", "square", "sawtooth"],
      sZ = 55,
      GZ = {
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

    function pZ(ZZ) {
      return "string" !== typeof ZZ ? ZZ : Object.hasOwn(GZ, ZZ) ? GZ[ZZ] : null
    }

    function yZ(ZZ, fZ, QZ) {
      return Math.min(QZ, Math.max(fZ, ZZ))
    }

    function rZ(ZZ) {
      const fZ = yZ(ZZ.durationMs, 10, 500),
        QZ = yZ(ZZ.attackMs, 0, fZ),
        {
          intonation: sZ
        } = ZZ;
      return {
        waveform: aZ.includes(ZZ.waveform) ? ZZ.waveform : "sine",
        pitchHz: yZ(ZZ.pitchHz, 20, 4e3),
        glideSemitones: yZ(ZZ.glideSemitones, -24, 24),
        durationMs: fZ,
        attackMs: QZ,
        releaseMs: yZ(ZZ.releaseMs, 0, fZ - QZ),
        lowpassHz: null === ZZ.lowpassHz ? null : yZ(ZZ.lowpassHz, 20, 2e4),
        volume: yZ(ZZ.volume, 0, 2),
        intonation: {
          variationSemitones: yZ(sZ.variationSemitones, 0, 6),
          declineSemitones: yZ(sZ.declineSemitones, 0, 12),
          questionRiseSemitones: yZ(sZ.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: yZ(sZ.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: yZ(ZZ.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
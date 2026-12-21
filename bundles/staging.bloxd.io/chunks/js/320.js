export const id = 320;
export const ids = [320];
export const modules = {
  42859: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => kE
    });
    XE(9537);
    var uE = XE(86),
      OE = XE(42865),
      pE = XE(43151),
      lE = XE(43273),
      UE = XE(43296),
      DE = XE(43302),
      qE = XE(43391),
      CE = XE(43396),
      IE = XE(43404),
      cE = XE(43438),
      LE = (XE(43445), XE(441)),
      ME = XE(939),
      eE = XE(1530),
      AE = XE(25),
      PE = XE(5680),
      oE = XE(1991),
      JE = XE(1897),
      TE = XE(9533),
      yE = XE(9541),
      bE = XE(43452),
      HE = XE(41986),
      hE = XE(1412);
    const jE = 1.2,
      zE = .2,
      QE = new Set(["Escape", "KeyG"]),
      SE = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      iE = "ArrowUp",
      sE = new Set([...Object.keys(SE), iE, "ArrowDown"]),
      RE = 32,
      BE = 1,
      fE = 10,
      KE = "F4",
      gE = "Period",
      WE = Math.PI / 2 - .001,
      xE = Math.PI / 6,
      NE = Math.PI / 6,
      FE = 1.08,
      wE = [{
        name: "X",
        direction: [1, 0, 0],
        colour: "#e5534b"
      }, {
        name: "Y",
        direction: [0, 1, 0],
        colour: "#57ab5a"
      }, {
        name: "Z",
        direction: [0, 0, 1],
        colour: "#539bf5"
      }],
      GE = 24,
      vE = 7,
      nE = 4,
      VE = .01,
      YE = 4;

    function kE(EE) {
      let {
        heatmap: mE,
        scale: XE,
        fullyOpaqueFrom: BE,
        bounds: xE,
        fitBounds: NE,
        schematic: FE,
        controls: wE,
        onStepTime: GE,
        onShowAllTime: vE,
        onTogglePlaying: nE,
        getReadout: YE = null
      } = EE;
      const {
        t: kE
      } = (0, eE.F)(), {
        clientEscMenuOptions: pm
      } = (0, AE.m)(["clientEscMenuOptions"]), Dm = (0, uE.useRef)(null), qm = (0, uE.useRef)(null), Cm = (0, uE.useRef)(null), Im = (0, PE.d)(Dm), [cm, Lm] = (0, uE.useState)(!1), [Mm, em] = (0, uE.useState)(!1), [Am, Pm] = (0, uE.useState)(!0), om = (0, uE.useRef)(!1), [Jm, Tm] = (0, uE.useState)(!1), ym = Mm || !Am && Jm, [bm, Hm] = (0, uE.useState)(!1), [hm, jm] = (0, uE.useState)(!0), [zm, Qm] = (0, uE.useState)(null), Sm = xE.min, [im, sm] = (0, uE.useState)(Sm);
      im[0] === Sm[0] && im[1] === Sm[1] && im[2] === Sm[2] || (sm(Sm), null !== zm && Qm({
        ...zm,
        position: lm(zm.position, lm(im, Um(Sm, -1)))
      }));
      const Rm = (0, uE.useMemo)((() => function(EE) {
          return [EE.max[0] - EE.min[0] + 1, EE.max[1] - EE.min[1] + 1, EE.max[2] - EE.min[2] + 1]
        }(xE)), [xE]),
        Bm = (0, uE.useMemo)((() => function(EE, mE) {
          const XE = [],
            uE = [];
          for (const [OE, pE] of Object.entries(EE.frequencies)) {
            const EE = Number(OE);
            for (const [OE, lE] of Object.entries(pE)) {
              const pE = Number(OE);
              for (const [OE, UE] of Object.entries(lE)) UE <= 0 || (XE.push(EE - mE[0], pE - mE[1], Number(OE) - mE[2]), uE.push(UE))
            }
          }
          return {
            positions: Int32Array.from(XE),
            values: Float64Array.from(uE),
            count: uE.length
          }
        }(mE, Sm)), [mE, Sm]),
        fm = jE * pm.cameraFOV / 100,
        Km = Im.height > 0 ? Im.width / Im.height : 1,
        gm = (0, uE.useMemo)((() => function(EE, mE) {
          return {
            min: [EE.min[0] - mE[0], EE.min[1] - mE[1], EE.min[2] - mE[2]],
            max: [EE.max[0] - mE[0] + 1, EE.max[1] - mE[1] + 1, EE.max[2] - mE[2] + 1]
          }
        }(NE, Sm)), [NE, Sm]),
        Wm = Xm(gm, Km, fm),
        xm = null !== zm && void 0 !== zm ? zm : Wm,
        Nm = (0, uE.useRef)({
          fittedView: Wm,
          fieldOfView: fm,
          mouseSensitivity: pm.mouseSensitivity,
          canLock: Am
        });
      Nm.current = {
        fittedView: Wm,
        fieldOfView: fm,
        mouseSensitivity: pm.mouseSensitivity,
        canLock: Am
      };
      const Fm = (0, uE.useMemo)((() => {
          if (!ym) return null;
          const EE = (EE, XE, uE) => {
              var OE, pE, lE;
              return null !== (OE = null === (pE = mE.frequencies[EE + Sm[0]]) || void 0 === pE || null === (lE = pE[XE + Sm[1]]) || void 0 === lE ? void 0 : lE[uE + Sm[2]]) && void 0 !== OE ? OE : 0
            },
            uE = function(EE, mE, XE, uE) {
              let OE = 0,
                pE = 1 / 0;
              for (const IE of [0, 1, 2]) {
                if (0 === mE[IE]) {
                  if (EE[IE] < 0 || EE[IE] > XE[IE]) return null;
                  continue
                }
                const uE = (0 - EE[IE]) / mE[IE],
                  lE = (XE[IE] - EE[IE]) / mE[IE];
                OE = Math.max(OE, Math.min(uE, lE)), pE = Math.min(pE, Math.max(uE, lE))
              }
              if (OE > pE) return null;
              const lE = [0, 1, 2].map((uE => Math.min(XE[uE] - 1, Math.max(0, Math.floor(EE[uE] + mE[uE] * OE))))),
                UE = [0, 1, 2].map((EE => Math.sign(mE[EE]))),
                DE = [0, 1, 2].map((XE => {
                  if (0 === UE[XE]) return 1 / 0;
                  return ((UE[XE] > 0 ? lE[XE] + 1 : lE[XE]) - EE[XE]) / mE[XE]
                })),
                qE = [0, 1, 2].map((EE => 0 === UE[EE] ? 1 / 0 : Math.abs(1 / mE[EE])));
              let CE = null;
              for (;;) {
                const EE = uE(lE[0], lE[1], lE[2]);
                if (EE >= 1) return lE;
                EE > 0 && (CE = [lE[0], lE[1], lE[2]]);
                const mE = DE[0] < DE[1] ? DE[0] < DE[2] ? 0 : 2 : DE[1] < DE[2] ? 1 : 2;
                if (DE[mE] > pE) return CE;
                if (lE[mE] += UE[mE], DE[mE] += qE[mE], lE[mE] < 0 || lE[mE] >= XE[mE]) return CE
              }
            }(xm.position, Em(xm), Rm, ((mE, uE, OE) => (0, TE.u)(EE(mE, uE, OE), XE, BE)));
          return null === uE ? null : {
            x: uE[0] + Sm[0],
            y: uE[1] + Sm[1],
            z: uE[2] + Sm[2],
            value: EE(uE[0], uE[1], uE[2])
          }
        }), [ym, mE, Sm, xm, Rm, XE, BE]),
        {
          keyHandlers: wm
        } = (0, yE.d)({
          isEnabled: ym,
          claimedKeyCodes: sE,
          Mw: EE => {
            Qm((mE => function(EE, mE) {
              const XE = [Math.sin(EE.heading), 0, Math.cos(EE.heading)],
                uE = lm(lm(Um(XE, mE.forward), Um(mm(EE.heading), mE.right)), [0, mE.up, 0]);
              return {
                ...EE,
                position: lm(EE.position, uE)
              }
            }(null !== mE && void 0 !== mE ? mE : Nm.current.fittedView, EE)))
          },
          onZoomChange: Hm
        });
      (0, uE.useEffect)((() => {
        const EE = qm.current;
        if (!EE) return;
        let mE;
        try {
          mE = function(EE, mE) {
            const XE = new OE.c(EE, !0, {
                stencil: !1
              }, !0),
              uE = new pE.e(XE),
              [LE, ME, eE] = TE.T;
            uE.clearColor = new qE.f(LE / 255, ME / 255, eE / 255, 1);
            const AE = new lE.c("Heatmap3DCamera", CE.d.Zero(), uE);
            AE.fov = mE, AE.minZ = .05;
            const PE = new UE.b("Heatmap3DLight", new CE.d(.4, 1, -.6), uE);
            PE.diffuse = qE.e.White(), PE.groundColor = qE.e.Black(), PE.specular = qE.e.Black();
            const oE = new DE.d("Heatmap3DCellMaterial", uE);
            oE.diffuseColor = new qE.e(.4, .4, .4), oE.emissiveColor = new qE.e(.62, .62, .62), oE.specularColor = qE.e.Black();
            const JE = (0, IE.c)("Heatmap3DCells", {
              size: 1
            }, uE);
            JE.material = oE, JE.fn = !1, JE.mV = !0, JE.isVisible = !1;
            const yE = (0, IE.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, uE);
            yE.material = oE, yE.hasVertexAlpha = !0, yE.fn = !1, yE.mV = !0, yE.isVisible = !1;
            const bE = new DE.d("Heatmap3DSchematicMaterial", uE);
            bE.diffuseColor = new qE.e(.6, .6, .6), bE.emissiveColor = new qE.e(.4, .4, .4), bE.specularColor = qE.e.Black();
            const HE = (0, IE.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, uE);
            HE.material = bE, HE.fn = !1, HE.mV = !0, HE.isVisible = !1;
            const hE = (0, cE.b)("Heatmap3DTarget", {
              lines: tE([-.52, -.52, -.52], [.52, .52, .52])
            }, uE);
            return hE.color = new qE.e(.06, .14, .23), hE.renderingGroupId = 1, hE.fn = !1, hE.isVisible = !1, {
              engine: XE,
              TO: uE,
              camera: AE,
              cells: JE,
              translucentCells: yE,
              translucent: {
                UW: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: HE,
              targetOutline: hE,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: mE,
              needsRender: !0
            }
          }(EE, Nm.current.fieldOfView)
        } catch (XE) {
          return console.error("Failed to start the 3D heatmap", XE), void Lm(!0)
        }
        return Cm.current = mE, mE.engine.runRenderLoop((() => {
          const EE = mE.camera;
          EE.fov !== mE.targetFieldOfView && (EE.fov += (mE.targetFieldOfView - EE.fov) * (EE.fov > mE.targetFieldOfView ? .3 : .2), Math.abs(mE.targetFieldOfView - EE.fov) < 5e-4 && (EE.fov = mE.targetFieldOfView), mE.needsRender = !0), mE.needsRender && (mE.TO.render(), mE.needsRender = !mE.TO.isReady() || !mE.engine.areAllEffectsReady())
        })), () => {
          Cm.current = null, mE.engine.dispose()
        }
      }), []), (0, uE.useEffect)((() => {
        const EE = qm.current;
        if (!EE) return;
        const mE = () => {
            om.current = !1, em(document.pointerLockElement === EE)
          },
          XE = () => {
            om.current && (om.current = !1, Pm(!1))
          },
          uE = mE => {
            const XE = !Nm.current.canLock && document.activeElement === EE && 0 !== (1 & mE.buttons);
            if (document.pointerLockElement !== EE && !XE) return;
            const uE = Nm.current.mouseSensitivity * HE.e;
            Qm((EE => function(EE, mE, XE) {
              const uE = 2 * Math.PI;
              return {
                ...EE,
                heading: ((EE.heading + mE) % uE + uE) % uE,
                pitch: Math.max(-WE, Math.min(WE, EE.pitch + XE))
              }
            }(null !== EE && void 0 !== EE ? EE : Nm.current.fittedView, mE.movementX * uE, mE.movementY * uE)))
          };
        return document.addEventListener("pointerlockchange", mE), document.addEventListener("pointerlockerror", XE), document.addEventListener("pointermove", uE), () => {
          document.removeEventListener("pointerlockchange", mE), document.removeEventListener("pointerlockerror", XE), document.removeEventListener("pointermove", uE), document.pointerLockElement === EE && (0, bE.d)()
        }
      }), []), (0, uE.useEffect)((() => {
        const EE = Cm.current;
        null !== EE && 0 !== Im.width && 0 !== Im.height && (EE.engine.resize(), EE.needsRender = !0)
      }), [Im.width, Im.height]), (0, uE.useEffect)((() => {
        const EE = Cm.current;
        null !== EE && (EE.targetFieldOfView = fm * (bm ? zE : 1))
      }), [fm, bm]), (0, uE.useEffect)((() => {
        const EE = Cm.current;
        null !== EE && function(EE, mE, XE, uE) {
          const OE = [],
            pE = [],
            lE = [],
            UE = [];
          for (let DE = 0; DE < mE.count; DE++) {
            const EE = mE.values[DE],
              qE = (0, TE.u)(EE, XE, uE);
            if (qE <= 0) continue;
            const [CE, IE, cE] = (0, TE.o)((0, TE.I)(EE, XE)), LE = qE >= 1;
            (LE ? OE : lE).push(mE.positions[3 * DE] + .5, mE.positions[3 * DE + 1] + .5, mE.positions[3 * DE + 2] + .5), (LE ? pE : UE).push(CE / 255, IE / 255, cE / 255, qE)
          }
          dE(EE.cells, Float32Array.from(OE), Float32Array.from(pE), pE.length / 4), EE.translucent = {
            UW: Float32Array.from(lE),
            colours: Float32Array.from(UE),
            count: UE.length / 4
          }, EE.translucentSortedFrom = null, aE(EE), EE.needsRender = !0
        }(EE, Bm, XE, BE)
      }), [Bm, XE, BE]), (0, uE.useEffect)((() => {
        const EE = Cm.current;
        null !== EE && function(EE, mE) {
          EE.chunkGridOrigin = mE, EE.chunkGridCentre = null, ZE(EE)
        }(EE, xE.min)
      }), [xE]), (0, uE.useEffect)((() => {
        const EE = Cm.current;
        null !== EE && function(EE, mE, XE) {
          const uE = [],
            OE = [];
          if (null !== mE) {
            const {
              positions: EE,
              colours: pE,
              count: lE
            } = mE.surface;
            for (let mE = 0; mE < lE; mE++) {
              const lE = [EE[3 * mE], EE[3 * mE + 1], EE[3 * mE + 2]];
              [0, 1, 2].every((EE => lE[EE] >= XE.min[EE] - RE && lE[EE] <= XE.max[EE] + RE)) && (uE.push(lE[0] - XE.min[0] + .5, lE[1] - XE.min[1] + .5, lE[2] - XE.min[2] + .5), OE.push(pE[3 * mE] / 255, pE[3 * mE + 1] / 255, pE[3 * mE + 2] / 255, 1))
            }
          }
          dE(EE.schematicBlocks, Float32Array.from(uE), Float32Array.from(OE), OE.length / 4), EE.needsRender = !0
        }(EE, FE, xE)
      }), [FE, xE]), (0, uE.useEffect)((() => {
        const EE = Cm.current;
        null !== EE && null !== EE.chunkGrid && (EE.chunkGrid.isVisible = hm, EE.needsRender = !0)
      }), [hm, xE]), (0, uE.useEffect)((() => {
        const EE = Cm.current;
        null !== EE && function(EE, mE, XE) {
          const {
            camera: uE
          } = EE;
          uE.position.set(mE.position[0], mE.position[1], mE.position[2]), uE.rotation.set(mE.pitch, mE.heading, 0);
          const OE = (fE + 1) * ME.f.hI * Math.sqrt(3);
          uE.maxZ = Math.max(OE, Math.hypot(...lm(mE.position, Um(Om({
            min: [0, 0, 0],
            max: XE
          }), -1))) + 2 * Math.hypot(...XE)), ZE(EE), aE(EE), EE.needsRender = !0
        }(EE, xm, Rm)
      }), [xm, Rm]), (0, uE.useEffect)((() => {
        const EE = Cm.current;
        null !== EE && (EE.targetOutline.isVisible = null !== Fm, null !== Fm && EE.targetOutline.position.set(Fm.x - Sm[0] + .5, Fm.y - Sm[1] + .5, Fm.z - Sm[2] + .5), EE.needsRender = !0)
      }), [Fm, Sm]);
      return (0, hE.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Dm,
        children: [(0, hE.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: qm,
          style: {
            width: `${Im.width}px`,
            height: `${Im.height}px`
          },
          tabIndex: 0,
          "aria-label": kE("3D heatmap"),
          onClick: () => {
            const EE = qm.current;
            if (null === EE) return;
            if (EE.focus({
                preventScroll: !0
              }), Mm || !Am) return;
            const mE = EE.requestPointerLock();
            mE instanceof Promise ? mE.catch((EE => {
              EE instanceof DOMException && ("WrongDocumentError" === EE.name || "NotSupportedError" === EE.name) && Pm(!1)
            })) : om.current = !0
          },
          ...wm,
          onKeyDown: EE => {
            if (ym && QE.has(EE.code)) return EE.preventDefault(), void(() => {
              const EE = qm.current;
              null !== EE && document.pointerLockElement === EE ? (0, bE.d)() : null === EE || void 0 === EE || EE.blur()
            })();
            const mE = SE[EE.code];
            return ym && void 0 !== mE ? (EE.preventDefault(), void GE(mE)) : ym && (0, yE.b)("replayPlayPause", EE.code) && !(0, yE.b)("Zoom", EE.code) ? (EE.preventDefault(), void(EE.repeat || nE())) : ym && EE.code === iE ? (EE.preventDefault(), void vE()) : ym && EE.code === gE ? (EE.preventDefault(), void Qm(null)) : ym && EE.code === KE ? (EE.preventDefault(), void jm((EE => !EE))) : void wm.onKeyDown(EE)
          },
          onFocus: () => {
            Tm(!0)
          },
          onBlur: () => {
            Tm(!1), wm.onBlur()
          }
        }), cm && (0, hE.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: kE("3D view isn't available in this browser.")
        }), ym && (0, hE.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, hE.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: xm.position.map(((EE, mE) => (EE + Sm[mE]).toFixed(2))).join(" ")
        }), hm && (0, hE.jsx)(rE, {
          heading: xm.heading,
          pitch: xm.pitch,
          onViewFrom: EE => {
            const mE = Um(EE, -1),
              XE = 0 === mE[1] ? {
                heading: Math.atan2(mE[0], mE[2]),
                pitch: 0
              } : {
                heading: xm.heading,
                pitch: mE[1] < 0 ? WE : -WE
              };
            Qm(Xm(gm, Km, fm, XE))
          },
          onTurn: (EE, mE) => {
            Qm((XE => function(EE, mE, XE, uE) {
              return um(EE, mE, {
                heading: EE.heading + XE * VE,
                pitch: Math.max(-WE, Math.min(WE, EE.pitch + uE * VE))
              })
            }(null !== XE && void 0 !== XE ? XE : Nm.current.fittedView, Om(gm), EE, mE)))
          },
          onFlip: () => {
            Qm((EE => function(EE, mE) {
              return um(EE, mE, {
                heading: EE.heading + Math.PI,
                pitch: -EE.pitch
              })
            }(null !== EE && void 0 !== EE ? EE : Nm.current.fittedView, Om(gm))))
          }
        }), null !== Fm && (0, hE.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === YE ? kE("studio:heatmapBlockReadout", {
            x: Fm.x,
            y: Fm.y,
            z: Fm.z,
            count: (0, LE.F)(Fm.value)
          }) : YE(Fm.x, Fm.y, Fm.z, Fm.value)
        }), (0, hE.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [wE, (0, hE.jsx)(oE.V, {
            active: null === zm,
            onClick: () => {
              Qm(null)
            },
            children: (0, hE.jsx)(JE.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function rE(EE) {
      let {
        heading: mE,
        pitch: XE,
        onViewFrom: OE,
        onTurn: pE,
        onFlip: lE
      } = EE;
      const {
        t: UE
      } = (0, eE.F)(), DE = (0, uE.useRef)(null), qE = Em({
        heading: mE,
        pitch: XE
      }), CE = mm(mE), IE = qm(qE, CE), cE = GE + vE + 2, LE = wE.flatMap((EE => [1, -1].map((mE => {
        const XE = Um(EE.direction, mE);
        return {
          ...EE,
          sign: mE,
          direction: XE,
          endX: cE + Dm(XE, CE) * GE,
          endY: cE - Dm(XE, IE) * GE,
          depth: Dm(XE, qE)
        }
      })))).sort(((EE, mE) => mE.depth - EE.depth));
      return (0, hE.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * cE,
        height: 2 * cE,
        "aria-hidden": !0,
        onPointerDown: EE => {
          var mE, XE;
          EE.currentTarget.setPointerCapture(EE.pointerId);
          const uE = EE.target,
            OE = uE.getAttribute("data-end");
          DE.current = {
            pointerId: EE.pointerId,
            x: EE.clientX,
            y: EE.clientY,
            travel: 0,
            side: null === OE ? null : null !== (mE = null === (XE = LE[Number(OE)]) || void 0 === XE ? void 0 : XE.direction) && void 0 !== mE ? mE : null,
            isOnMiddle: uE.hasAttribute("data-middle")
          }
        },
        onPointerMove: EE => {
          const mE = DE.current;
          if (null === mE || mE.pointerId !== EE.pointerId) return;
          const XE = EE.clientX - mE.x,
            uE = EE.clientY - mE.y;
          mE.x = EE.clientX, mE.y = EE.clientY, mE.travel += Math.abs(XE) + Math.abs(uE), mE.travel >= YE && pE(XE, uE)
        },
        onPointerUp: EE => {
          const mE = DE.current;
          DE.current = null, null === mE || mE.pointerId !== EE.pointerId || mE.travel >= YE || (null !== mE.side ? OE(mE.side) : mE.isOnMiddle && lE())
        },
        onPointerCancel: () => {
          DE.current = null
        },
        children: [LE.map(((EE, mE) => {
          const XE = EE.sign > 0;
          return (0, hE.jsxs)("g", {
            children: [(0, hE.jsx)("line", {
              x1: cE,
              y1: cE,
              x2: EE.endX,
              y2: EE.endY,
              stroke: EE.colour,
              strokeOpacity: XE ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, hE.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": mE,
              cx: EE.endX,
              cy: EE.endY,
              r: XE ? vE : vE - 1,
              fill: EE.colour,
              fillOpacity: XE ? 1 : .3,
              stroke: EE.colour,
              strokeWidth: XE ? 0 : 1.5,
              children: (0, hE.jsx)("title", {
                children: `${UE("View from")} ${XE?"+":"\u2212"}${EE.name}`
              })
            }), XE && (0, hE.jsx)("text", {
              pointerEvents: "none",
              x: EE.endX,
              y: EE.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: EE.name
            })]
          }, `${XE?"+":"-"}${EE.name}`)
        })), (0, hE.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: cE,
          cy: cE,
          r: nE,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, hE.jsx)("title", {
            children: UE("View from the opposite side")
          })
        })]
      })
    }

    function ZE(EE) {
      var mE, XE, uE;
      const {
        chunkGridOrigin: OE,
        camera: pE
      } = EE;
      if (null === OE) return;
      const lE = [pE.position.x, pE.position.y, pE.position.z],
        UE = [0, 2].map((EE => Math.floor((lE[EE] + OE[EE]) / ME.f.hI))),
        DE = EE.chunkGridCentre;
      if (null !== DE && DE.every(((EE, mE) => EE === UE[mE]))) return;
      const IE = null === (mE = null === (XE = EE.chunkGrid) || void 0 === XE ? void 0 : XE.isVisible) || void 0 === mE || mE;
      null === (uE = EE.chunkGrid) || void 0 === uE || uE.dispose();
      const [LE, eE] = [0, 2].map(((EE, mE) => {
        const XE = [];
        for (let uE = UE[mE] - fE; uE <= UE[mE] + fE + 1; uE++) XE.push(uE * ME.f.hI - OE[EE]);
        return XE
      })), AE = -OE[1], PE = [];
      for (const qE of eE) PE.push([new CE.d(LE[0], AE, qE), new CE.d(LE[LE.length - 1], AE, qE)]);
      for (const qE of LE) PE.push([new CE.d(qE, AE, eE[0]), new CE.d(qE, AE, eE[eE.length - 1])]);
      const oE = (0, cE.b)("Heatmap3DChunkGrid", {
        lines: PE
      }, EE.TO);
      oE.color = new qE.e(.45, .6, .78), oE.fn = !1, oE.isVisible = IE, EE.chunkGrid = oE, EE.chunkGridCentre = UE, EE.needsRender = !0
    }

    function dE(EE, mE, XE, uE) {
      EE.cV("matrix", function(EE, mE) {
        const XE = new Float32Array(16 * mE);
        for (let uE = 0; uE < mE; uE++) {
          const mE = 16 * uE;
          XE[mE] = 1, XE[mE + 5] = 1, XE[mE + 10] = 1, XE[mE + 12] = EE[3 * uE], XE[mE + 13] = EE[3 * uE + 1], XE[mE + 14] = EE[3 * uE + 2], XE[mE + 15] = 1
        }
        return XE
      }(mE, uE), 16, !0), EE.cV("color", XE, 4, !0), EE.isVisible = uE > 0
    }

    function aE(EE) {
      const {
        camera: mE,
        translucent: XE
      } = EE, uE = [mE.position.x, mE.position.y, mE.position.z], OE = EE.translucentSortedFrom;
      if (null !== OE && Math.hypot(uE[0] - OE[0], uE[1] - OE[1], uE[2] - OE[2]) < BE) return;
      EE.translucentSortedFrom = uE;
      const pE = new Float64Array(XE.count),
        lE = new Uint32Array(XE.count);
      for (let qE = 0; qE < XE.count; qE++) {
        const EE = XE.UW[3 * qE] - uE[0],
          mE = XE.UW[3 * qE + 1] - uE[1],
          OE = XE.UW[3 * qE + 2] - uE[2];
        pE[qE] = EE * EE + mE * mE + OE * OE, lE[qE] = qE
      }
      lE.sort(((EE, mE) => pE[mE] - pE[EE]));
      const UE = new Float32Array(3 * XE.count),
        DE = new Float32Array(4 * XE.count);
      lE.forEach(((EE, mE) => {
        UE.set(XE.UW.subarray(3 * EE, 3 * EE + 3), 3 * mE), DE.set(XE.colours.subarray(4 * EE, 4 * EE + 4), 4 * mE)
      })), dE(EE.translucentCells, UE, DE, XE.count), EE.needsRender = !0
    }

    function tE(EE, mE) {
      const XE = (XE, uE, OE) => new CE.d(0 === XE ? EE[0] : mE[0], 0 === uE ? EE[1] : mE[1], 0 === OE ? EE[2] : mE[2]),
        uE = [];
      for (const OE of [0, 1])
        for (const EE of [0, 1]) uE.push([XE(0, OE, EE), XE(1, OE, EE)], [XE(OE, 0, EE), XE(OE, 1, EE)], [XE(OE, EE, 0), XE(OE, EE, 1)]);
      return uE
    }

    function Em(EE) {
      return [Math.sin(EE.heading) * Math.cos(EE.pitch), -Math.sin(EE.pitch), Math.cos(EE.heading) * Math.cos(EE.pitch)]
    }

    function mm(EE) {
      return [Math.cos(EE), 0, -Math.sin(EE)]
    }

    function Xm(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: xE,
        pitch: NE
      };
      const OE = [EE.max[0] - EE.min[0], EE.max[1] - EE.min[1], EE.max[2] - EE.min[2]],
        pE = Em(uE),
        lE = mm(uE.heading),
        UE = qm(pE, lE),
        DE = Math.tan(XE / 2),
        qE = DE * mE;
      let CE = 1;
      for (const IE of [-OE[0] / 2, OE[0] / 2])
        for (const EE of [-OE[1] / 2, OE[1] / 2])
          for (const mE of [-OE[2] / 2, OE[2] / 2]) {
            const XE = [IE, EE, mE],
              uE = Dm(XE, pE);
            CE = Math.max(CE, Math.abs(Dm(XE, lE)) / qE - uE, Math.abs(Dm(XE, UE)) / DE - uE)
          }
      return {
        position: lm([EE.min[0] + OE[0] / 2, EE.min[1] + OE[1] / 2, EE.min[2] + OE[2] / 2], Um(pE, -CE * FE)),
        heading: uE.heading,
        pitch: uE.pitch
      }
    }

    function um(EE, mE, XE) {
      const uE = pm(EE),
        OE = pm(XE),
        pE = lm(EE.position, Um(mE, -1)),
        lE = [0, 1, 2].reduce(((EE, mE) => lm(EE, Um(OE[mE], Dm(pE, uE[mE])))), [0, 0, 0]);
      return {
        position: lm(mE, lE),
        heading: XE.heading,
        pitch: XE.pitch
      }
    }

    function Om(EE) {
      return Um(lm(EE.min, EE.max), .5)
    }

    function pm(EE) {
      const mE = Em(EE),
        XE = mm(EE.heading);
      return [mE, XE, qm(mE, XE)]
    }

    function lm(EE, mE) {
      return [EE[0] + mE[0], EE[1] + mE[1], EE[2] + mE[2]]
    }

    function Um(EE, mE) {
      return [EE[0] * mE, EE[1] * mE, EE[2] * mE]
    }

    function Dm(EE, mE) {
      return EE[0] * mE[0] + EE[1] * mE[1] + EE[2] * mE[2]
    }

    function qm(EE, mE) {
      return [EE[1] * mE[2] - EE[2] * mE[1], EE[2] * mE[0] - EE[0] * mE[2], EE[0] * mE[1] - EE[1] * mE[0]]
    }
  },
  41986: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => CE,
      b: () => uE,
      e: () => OE,
      h: () => cE,
      k: () => IE,
      n: () => UE,
      p: () => ME,
      s: () => eE,
      u: () => qE,
      y: () => DE
    });
    const uE = Math.PI / 2 - .001,
      OE = .0066 * Math.PI / 180,
      pE = 2 * Math.PI,
      lE = 1e-9;

    function UE(EE, mE) {
      mE.heading = EE.heading, mE.pitch = EE.pitch
    }

    function DE(EE, mE) {
      const XE = mE - EE;
      return XE - pE * Math.floor((XE + Math.PI) / pE)
    }

    function qE(EE) {
      if (!Number.isFinite(EE)) return EE;
      const mE = EE - pE * Math.floor(EE / pE);
      return mE < pE ? mE : 0
    }

    function CE(EE, mE) {
      return EE + DE(EE, mE)
    }

    function IE(EE) {
      return Math.max(-uE, Math.min(uE, EE))
    }

    function cE(EE, mE, XE) {
      const uE = Math.cos(mE);
      return XE[0] = uE * Math.sin(EE), XE[1] = -Math.sin(mE), XE[2] = uE * Math.cos(EE), XE
    }

    function LE(EE, mE, XE, uE) {
      const OE = Math.sqrt(EE * EE + XE * XE);
      return OE < lE && Math.abs(mE) < lE || (OE >= lE && (uE.heading = Math.atan2(EE, XE)), uE.pitch = IE(Math.atan2(-mE, OE) + 0)), uE
    }

    function ME(EE, mE) {
      return LE(EE[0], EE[1], EE[2], mE)
    }

    function eE(EE, mE, XE) {
      return LE(mE[0] - EE[0], mE[1] - EE[1], mE[2] - EE[2], XE)
    }
  },
  43452: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE
    });
    var uE = XE(4218),
      OE = XE(4221);

    function pE() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function lE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pE;
      (0, OE.n)(uE.i.PointerLock, uE.l.Releasing, 0, 0, 0), EE()
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
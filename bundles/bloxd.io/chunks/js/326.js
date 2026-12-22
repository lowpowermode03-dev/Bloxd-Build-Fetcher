export const id = 326;
export const ids = [326];
export const modules = {
  43264: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => tI
    });
    eI(9343);
    var AI = eI(73),
      XI = eI(43272),
      aI = eI(43531),
      KI = eI(43634),
      SI = eI(43656),
      fI = eI(43660),
      GI = eI(43736),
      uI = eI(43738),
      yI = eI(43742),
      TI = eI(43778),
      HI = (eI(43786), eI(424)),
      vI = eI(896),
      cI = eI(1438),
      JI = eI(26),
      BI = eI(5594),
      hI = eI(1853),
      pI = eI(1771),
      zI = eI(9335),
      dI = eI(9351),
      CI = eI(43791),
      wI = eI(42406),
      mI = eI(1336);
    const UI = 1.2,
      sI = .2,
      WI = new Set(["Escape", "KeyG"]),
      FI = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      lI = "ArrowUp",
      nI = new Set([...Object.keys(FI), lI, "ArrowDown"]),
      DI = 32,
      OI = 1,
      MI = 10,
      NI = "F4",
      ZI = "Period",
      jI = Math.PI / 2 - .001,
      QI = Math.PI / 6,
      iI = Math.PI / 6,
      VI = 1.08,
      EI = [{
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
      xI = 24,
      YI = 7,
      rI = 4,
      RI = .01,
      qI = 4;

    function tI(II) {
      let {
        heatmap: LI,
        scale: eI,
        fullyOpaqueFrom: OI,
        bounds: QI,
        fitBounds: iI,
        schematic: VI,
        controls: EI,
        onStepTime: xI,
        onShowAllTime: YI,
        onTogglePlaying: rI,
        getReadout: qI = null
      } = II;
      const {
        t: tI
      } = (0, cI.C)(), {
        clientEscMenuOptions: aL
      } = (0, JI.n)(["clientEscMenuOptions"]), fL = (0, AI.useRef)(null), GL = (0, AI.useRef)(null), uL = (0, AI.useRef)(null), yL = (0, BI.c)(fL), [TL, HL] = (0, AI.useState)(!1), [vL, cL] = (0, AI.useState)(!1), [JL, BL] = (0, AI.useState)(!0), hL = (0, AI.useRef)(!1), [pL, zL] = (0, AI.useState)(!1), dL = vL || !JL && pL, [CL, wL] = (0, AI.useState)(!1), [mL, UL] = (0, AI.useState)(!0), [sL, WL] = (0, AI.useState)(null), FL = QI.min, [lL, nL] = (0, AI.useState)(FL);
      lL[0] === FL[0] && lL[1] === FL[1] && lL[2] === FL[2] || (nL(FL), null !== sL && WL({
        ...sL,
        position: KL(sL.position, KL(lL, SL(FL, -1)))
      }));
      const DL = (0, AI.useMemo)((() => function(II) {
          return [II.max[0] - II.min[0] + 1, II.max[1] - II.min[1] + 1, II.max[2] - II.min[2] + 1]
        }(QI)), [QI]),
        OL = (0, AI.useMemo)((() => function(II, LI) {
          const eI = [],
            AI = [];
          for (const [XI, aI] of Object.entries(II.frequencies)) {
            const II = Number(XI);
            for (const [XI, KI] of Object.entries(aI)) {
              const aI = Number(XI);
              for (const [XI, SI] of Object.entries(KI)) SI <= 0 || (eI.push(II - LI[0], aI - LI[1], Number(XI) - LI[2]), AI.push(SI))
            }
          }
          return {
            positions: Int32Array.from(eI),
            values: Float64Array.from(AI),
            count: AI.length
          }
        }(LI, FL)), [LI, FL]),
        ML = UI * aL.cameraFOV / 100,
        NL = yL.height > 0 ? yL.width / yL.height : 1,
        ZL = (0, AI.useMemo)((() => function(II, LI) {
          return {
            min: [II.min[0] - LI[0], II.min[1] - LI[1], II.min[2] - LI[2]],
            max: [II.max[0] - LI[0] + 1, II.max[1] - LI[1] + 1, II.max[2] - LI[2] + 1]
          }
        }(iI, FL)), [iI, FL]),
        jL = eL(ZL, NL, ML),
        QL = null !== sL && void 0 !== sL ? sL : jL,
        iL = (0, AI.useRef)({
          fittedView: jL,
          fieldOfView: ML,
          mouseSensitivity: aL.mouseSensitivity,
          canLock: JL
        });
      iL.current = {
        fittedView: jL,
        fieldOfView: ML,
        mouseSensitivity: aL.mouseSensitivity,
        canLock: JL
      };
      const VL = (0, AI.useMemo)((() => {
          if (!dL) return null;
          const II = (II, eI, AI) => {
              var XI, aI, KI;
              return null !== (XI = null === (aI = LI.frequencies[II + FL[0]]) || void 0 === aI || null === (KI = aI[eI + FL[1]]) || void 0 === KI ? void 0 : KI[AI + FL[2]]) && void 0 !== XI ? XI : 0
            },
            AI = function(II, LI, eI, AI) {
              let XI = 0,
                aI = 1 / 0;
              for (const yI of [0, 1, 2]) {
                if (0 === LI[yI]) {
                  if (II[yI] < 0 || II[yI] > eI[yI]) return null;
                  continue
                }
                const AI = (0 - II[yI]) / LI[yI],
                  KI = (eI[yI] - II[yI]) / LI[yI];
                XI = Math.max(XI, Math.min(AI, KI)), aI = Math.min(aI, Math.max(AI, KI))
              }
              if (XI > aI) return null;
              const KI = [0, 1, 2].map((AI => Math.min(eI[AI] - 1, Math.max(0, Math.floor(II[AI] + LI[AI] * XI))))),
                SI = [0, 1, 2].map((II => Math.sign(LI[II]))),
                fI = [0, 1, 2].map((eI => {
                  if (0 === SI[eI]) return 1 / 0;
                  return ((SI[eI] > 0 ? KI[eI] + 1 : KI[eI]) - II[eI]) / LI[eI]
                })),
                GI = [0, 1, 2].map((II => 0 === SI[II] ? 1 / 0 : Math.abs(1 / LI[II])));
              let uI = null;
              for (;;) {
                const II = AI(KI[0], KI[1], KI[2]);
                if (II >= 1) return KI;
                II > 0 && (uI = [KI[0], KI[1], KI[2]]);
                const LI = fI[0] < fI[1] ? fI[0] < fI[2] ? 0 : 2 : fI[1] < fI[2] ? 1 : 2;
                if (fI[LI] > aI) return uI;
                if (KI[LI] += SI[LI], fI[LI] += GI[LI], KI[LI] < 0 || KI[LI] >= eI[LI]) return uI
              }
            }(QL.position, IL(QL), DL, ((LI, AI, XI) => (0, zI.x)(II(LI, AI, XI), eI, OI)));
          return null === AI ? null : {
            x: AI[0] + FL[0],
            y: AI[1] + FL[1],
            z: AI[2] + FL[2],
            value: II(AI[0], AI[1], AI[2])
          }
        }), [dL, LI, FL, QL, DL, eI, OI]),
        {
          keyHandlers: EL
        } = (0, dI.h)({
          isEnabled: dL,
          claimedKeyCodes: nI,
          rM: II => {
            WL((LI => function(II, LI) {
              const eI = [Math.sin(II.heading), 0, Math.cos(II.heading)],
                AI = KL(KL(SL(eI, LI.forward), SL(LL(II.heading), LI.right)), [0, LI.up, 0]);
              return {
                ...II,
                position: KL(II.position, AI)
              }
            }(null !== LI && void 0 !== LI ? LI : iL.current.fittedView, II)))
          },
          onZoomChange: wL
        });
      (0, AI.useEffect)((() => {
        const II = GL.current;
        if (!II) return;
        let LI;
        try {
          LI = function(II, LI) {
            const eI = new XI.c(II, !0, {
                stencil: !1
              }, !0),
              AI = new aI.d(eI),
              [HI, vI, cI] = zI.Q;
            AI.clearColor = new GI.f(HI / 255, vI / 255, cI / 255, 1);
            const JI = new KI.c("Heatmap3DCamera", uI.c.Zero(), AI);
            JI.fov = LI, JI.minZ = .05;
            const BI = new SI.b("Heatmap3DLight", new uI.c(.4, 1, -.6), AI);
            BI.diffuse = GI.e.White(), BI.groundColor = GI.e.Black(), BI.specular = GI.e.Black();
            const hI = new fI.b("Heatmap3DCellMaterial", AI);
            hI.diffuseColor = new GI.e(.4, .4, .4), hI.emissiveColor = new GI.e(.62, .62, .62), hI.specularColor = GI.e.Black();
            const pI = (0, yI.e)("Heatmap3DCells", {
              size: 1
            }, AI);
            pI.material = hI, pI.VZ = !1, pI.GV = !0, pI.isVisible = !1;
            const dI = (0, yI.e)("Heatmap3DTranslucentCells", {
              size: 1
            }, AI);
            dI.material = hI, dI.hasVertexAlpha = !0, dI.VZ = !1, dI.GV = !0, dI.isVisible = !1;
            const CI = new fI.b("Heatmap3DSchematicMaterial", AI);
            CI.diffuseColor = new GI.e(.6, .6, .6), CI.emissiveColor = new GI.e(.4, .4, .4), CI.specularColor = GI.e.Black();
            const wI = (0, yI.e)("Heatmap3DSchematicBlocks", {
              size: 1
            }, AI);
            wI.material = CI, wI.VZ = !1, wI.GV = !0, wI.isVisible = !1;
            const mI = (0, TI.d)("Heatmap3DTarget", {
              lines: oI([-.52, -.52, -.52], [.52, .52, .52])
            }, AI);
            return mI.color = new GI.e(.06, .14, .23), mI.renderingGroupId = 1, mI.VZ = !1, mI.isVisible = !1, {
              engine: eI,
              IS: AI,
              camera: JI,
              cells: pI,
              translucentCells: dI,
              translucent: {
                eD: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: wI,
              targetOutline: mI,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: LI,
              needsRender: !0
            }
          }(II, iL.current.fieldOfView)
        } catch (eI) {
          return console.error("Failed to start the 3D heatmap", eI), void HL(!0)
        }
        return uL.current = LI, LI.engine.runRenderLoop((() => {
          const II = LI.camera;
          II.fov !== LI.targetFieldOfView && (II.fov += (LI.targetFieldOfView - II.fov) * (II.fov > LI.targetFieldOfView ? .3 : .2), Math.abs(LI.targetFieldOfView - II.fov) < 5e-4 && (II.fov = LI.targetFieldOfView), LI.needsRender = !0), LI.needsRender && (LI.IS.render(), LI.needsRender = !LI.IS.isReady() || !LI.engine.areAllEffectsReady())
        })), () => {
          uL.current = null, LI.engine.dispose()
        }
      }), []), (0, AI.useEffect)((() => {
        const II = GL.current;
        if (!II) return;
        const LI = () => {
            hL.current = !1, cL(document.pointerLockElement === II)
          },
          eI = () => {
            hL.current && (hL.current = !1, BL(!1))
          },
          AI = LI => {
            const eI = !iL.current.canLock && document.activeElement === II && 0 !== (1 & LI.buttons);
            if (document.pointerLockElement !== II && !eI) return;
            const AI = iL.current.mouseSensitivity * wI.f;
            WL((II => function(II, LI, eI) {
              const AI = 2 * Math.PI;
              return {
                ...II,
                heading: ((II.heading + LI) % AI + AI) % AI,
                pitch: Math.max(-jI, Math.min(jI, II.pitch + eI))
              }
            }(null !== II && void 0 !== II ? II : iL.current.fittedView, LI.movementX * AI, LI.movementY * AI)))
          };
        return document.addEventListener("pointerlockchange", LI), document.addEventListener("pointerlockerror", eI), document.addEventListener("pointermove", AI), () => {
          document.removeEventListener("pointerlockchange", LI), document.removeEventListener("pointerlockerror", eI), document.removeEventListener("pointermove", AI), document.pointerLockElement === II && (0, CI.d)()
        }
      }), []), (0, AI.useEffect)((() => {
        const II = uL.current;
        null !== II && 0 !== yL.width && 0 !== yL.height && (II.engine.resize(), II.needsRender = !0)
      }), [yL.width, yL.height]), (0, AI.useEffect)((() => {
        const II = uL.current;
        null !== II && (II.targetFieldOfView = ML * (CL ? sI : 1))
      }), [ML, CL]), (0, AI.useEffect)((() => {
        const II = uL.current;
        null !== II && function(II, LI, eI, AI) {
          const XI = [],
            aI = [],
            KI = [],
            SI = [];
          for (let fI = 0; fI < LI.count; fI++) {
            const II = LI.values[fI],
              GI = (0, zI.x)(II, eI, AI);
            if (GI <= 0) continue;
            const [uI, yI, TI] = (0, zI.q)((0, zI.I)(II, eI)), HI = GI >= 1;
            (HI ? XI : KI).push(LI.positions[3 * fI] + .5, LI.positions[3 * fI + 1] + .5, LI.positions[3 * fI + 2] + .5), (HI ? aI : SI).push(uI / 255, yI / 255, TI / 255, GI)
          }
          bI(II.cells, Float32Array.from(XI), Float32Array.from(aI), aI.length / 4), II.translucent = {
            eD: Float32Array.from(KI),
            colours: Float32Array.from(SI),
            count: SI.length / 4
          }, II.translucentSortedFrom = null, kI(II), II.needsRender = !0
        }(II, OL, eI, OI)
      }), [OL, eI, OI]), (0, AI.useEffect)((() => {
        const II = uL.current;
        null !== II && function(II, LI) {
          II.chunkGridOrigin = LI, II.chunkGridCentre = null, PI(II)
        }(II, QI.min)
      }), [QI]), (0, AI.useEffect)((() => {
        const II = uL.current;
        null !== II && function(II, LI, eI) {
          const AI = [],
            XI = [];
          if (null !== LI) {
            const {
              positions: II,
              colours: aI,
              count: KI
            } = LI.surface;
            for (let LI = 0; LI < KI; LI++) {
              const KI = [II[3 * LI], II[3 * LI + 1], II[3 * LI + 2]];
              [0, 1, 2].every((II => KI[II] >= eI.min[II] - DI && KI[II] <= eI.max[II] + DI)) && (AI.push(KI[0] - eI.min[0] + .5, KI[1] - eI.min[1] + .5, KI[2] - eI.min[2] + .5), XI.push(aI[3 * LI] / 255, aI[3 * LI + 1] / 255, aI[3 * LI + 2] / 255, 1))
            }
          }
          bI(II.schematicBlocks, Float32Array.from(AI), Float32Array.from(XI), XI.length / 4), II.needsRender = !0
        }(II, VI, QI)
      }), [VI, QI]), (0, AI.useEffect)((() => {
        const II = uL.current;
        null !== II && null !== II.chunkGrid && (II.chunkGrid.isVisible = mL, II.needsRender = !0)
      }), [mL, QI]), (0, AI.useEffect)((() => {
        const II = uL.current;
        null !== II && function(II, LI, eI) {
          const {
            camera: AI
          } = II;
          AI.position.set(LI.position[0], LI.position[1], LI.position[2]), AI.rotation.set(LI.pitch, LI.heading, 0);
          const XI = (MI + 1) * vI.i.jy * Math.sqrt(3);
          AI.maxZ = Math.max(XI, Math.hypot(...KL(LI.position, SL(XL({
            min: [0, 0, 0],
            max: eI
          }), -1))) + 2 * Math.hypot(...eI)), PI(II), kI(II), II.needsRender = !0
        }(II, QL, DL)
      }), [QL, DL]), (0, AI.useEffect)((() => {
        const II = uL.current;
        null !== II && (II.targetOutline.isVisible = null !== VL, null !== VL && II.targetOutline.position.set(VL.x - FL[0] + .5, VL.y - FL[1] + .5, VL.z - FL[2] + .5), II.needsRender = !0)
      }), [VL, FL]);
      return (0, mI.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: fL,
        children: [(0, mI.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: GL,
          style: {
            width: `${yL.width}px`,
            height: `${yL.height}px`
          },
          tabIndex: 0,
          "aria-label": tI("3D heatmap"),
          onClick: () => {
            const II = GL.current;
            if (null === II) return;
            if (II.focus({
                preventScroll: !0
              }), vL || !JL) return;
            const LI = II.requestPointerLock();
            LI instanceof Promise ? LI.catch((II => {
              II instanceof DOMException && ("WrongDocumentError" === II.name || "NotSupportedError" === II.name) && BL(!1)
            })) : hL.current = !0
          },
          ...EL,
          onKeyDown: II => {
            if (dL && WI.has(II.code)) return II.preventDefault(), void(() => {
              const II = GL.current;
              null !== II && document.pointerLockElement === II ? (0, CI.d)() : null === II || void 0 === II || II.blur()
            })();
            const LI = FI[II.code];
            return dL && void 0 !== LI ? (II.preventDefault(), void xI(LI)) : dL && (0, dI.e)("replayPlayPause", II.code) && !(0, dI.e)("Zoom", II.code) ? (II.preventDefault(), void(II.repeat || rI())) : dL && II.code === lI ? (II.preventDefault(), void YI()) : dL && II.code === ZI ? (II.preventDefault(), void WL(null)) : dL && II.code === NI ? (II.preventDefault(), void UL((II => !II))) : void EL.onKeyDown(II)
          },
          onFocus: () => {
            zL(!0)
          },
          onBlur: () => {
            zL(!1), EL.onBlur()
          }
        }), TL && (0, mI.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: tI("3D view isn't available in this browser.")
        }), dL && (0, mI.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, mI.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: QL.position.map(((II, LI) => (II + FL[LI]).toFixed(2))).join(" ")
        }), mL && (0, mI.jsx)(gI, {
          heading: QL.heading,
          pitch: QL.pitch,
          onViewFrom: II => {
            const LI = SL(II, -1),
              eI = 0 === LI[1] ? {
                heading: Math.atan2(LI[0], LI[2]),
                pitch: 0
              } : {
                heading: QL.heading,
                pitch: LI[1] < 0 ? jI : -jI
              };
            WL(eL(ZL, NL, ML, eI))
          },
          onTurn: (II, LI) => {
            WL((eI => function(II, LI, eI, AI) {
              return AL(II, LI, {
                heading: II.heading + eI * RI,
                pitch: Math.max(-jI, Math.min(jI, II.pitch + AI * RI))
              })
            }(null !== eI && void 0 !== eI ? eI : iL.current.fittedView, XL(ZL), II, LI)))
          },
          onFlip: () => {
            WL((II => function(II, LI) {
              return AL(II, LI, {
                heading: II.heading + Math.PI,
                pitch: -II.pitch
              })
            }(null !== II && void 0 !== II ? II : iL.current.fittedView, XL(ZL))))
          }
        }), null !== VL && (0, mI.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === qI ? tI("studio:heatmapBlockReadout", {
            x: VL.x,
            y: VL.y,
            z: VL.z,
            count: (0, HI.D)(VL.value)
          }) : qI(VL.x, VL.y, VL.z, VL.value)
        }), (0, mI.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [EI, (0, mI.jsx)(hI.W, {
            active: null === sL,
            onClick: () => {
              WL(null)
            },
            children: (0, mI.jsx)(pI.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function gI(II) {
      let {
        heading: LI,
        pitch: eI,
        onViewFrom: XI,
        onTurn: aI,
        onFlip: KI
      } = II;
      const {
        t: SI
      } = (0, cI.C)(), fI = (0, AI.useRef)(null), GI = IL({
        heading: LI,
        pitch: eI
      }), uI = LL(LI), yI = GL(GI, uI), TI = xI + YI + 2, HI = EI.flatMap((II => [1, -1].map((LI => {
        const eI = SL(II.direction, LI);
        return {
          ...II,
          sign: LI,
          direction: eI,
          endX: TI + fL(eI, uI) * xI,
          endY: TI - fL(eI, yI) * xI,
          depth: fL(eI, GI)
        }
      })))).sort(((II, LI) => LI.depth - II.depth));
      return (0, mI.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * TI,
        height: 2 * TI,
        "aria-hidden": !0,
        onPointerDown: II => {
          var LI, eI;
          II.currentTarget.setPointerCapture(II.pointerId);
          const AI = II.target,
            XI = AI.getAttribute("data-end");
          fI.current = {
            pointerId: II.pointerId,
            x: II.clientX,
            y: II.clientY,
            travel: 0,
            side: null === XI ? null : null !== (LI = null === (eI = HI[Number(XI)]) || void 0 === eI ? void 0 : eI.direction) && void 0 !== LI ? LI : null,
            isOnMiddle: AI.hasAttribute("data-middle")
          }
        },
        onPointerMove: II => {
          const LI = fI.current;
          if (null === LI || LI.pointerId !== II.pointerId) return;
          const eI = II.clientX - LI.x,
            AI = II.clientY - LI.y;
          LI.x = II.clientX, LI.y = II.clientY, LI.travel += Math.abs(eI) + Math.abs(AI), LI.travel >= qI && aI(eI, AI)
        },
        onPointerUp: II => {
          const LI = fI.current;
          fI.current = null, null === LI || LI.pointerId !== II.pointerId || LI.travel >= qI || (null !== LI.side ? XI(LI.side) : LI.isOnMiddle && KI())
        },
        onPointerCancel: () => {
          fI.current = null
        },
        children: [HI.map(((II, LI) => {
          const eI = II.sign > 0;
          return (0, mI.jsxs)("g", {
            children: [(0, mI.jsx)("line", {
              x1: TI,
              y1: TI,
              x2: II.endX,
              y2: II.endY,
              stroke: II.colour,
              strokeOpacity: eI ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, mI.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": LI,
              cx: II.endX,
              cy: II.endY,
              r: eI ? YI : YI - 1,
              fill: II.colour,
              fillOpacity: eI ? 1 : .3,
              stroke: II.colour,
              strokeWidth: eI ? 0 : 1.5,
              children: (0, mI.jsx)("title", {
                children: `${SI("View from")} ${eI?"+":"\u2212"}${II.name}`
              })
            }), eI && (0, mI.jsx)("text", {
              pointerEvents: "none",
              x: II.endX,
              y: II.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: II.name
            })]
          }, `${eI?"+":"-"}${II.name}`)
        })), (0, mI.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: TI,
          cy: TI,
          r: rI,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, mI.jsx)("title", {
            children: SI("View from the opposite side")
          })
        })]
      })
    }

    function PI(II) {
      var LI, eI, AI;
      const {
        chunkGridOrigin: XI,
        camera: aI
      } = II;
      if (null === XI) return;
      const KI = [aI.position.x, aI.position.y, aI.position.z],
        SI = [0, 2].map((II => Math.floor((KI[II] + XI[II]) / vI.i.jy))),
        fI = II.chunkGridCentre;
      if (null !== fI && fI.every(((II, LI) => II === SI[LI]))) return;
      const yI = null === (LI = null === (eI = II.chunkGrid) || void 0 === eI ? void 0 : eI.isVisible) || void 0 === LI || LI;
      null === (AI = II.chunkGrid) || void 0 === AI || AI.dispose();
      const [HI, cI] = [0, 2].map(((II, LI) => {
        const eI = [];
        for (let AI = SI[LI] - MI; AI <= SI[LI] + MI + 1; AI++) eI.push(AI * vI.i.jy - XI[II]);
        return eI
      })), JI = -XI[1], BI = [];
      for (const GI of cI) BI.push([new uI.c(HI[0], JI, GI), new uI.c(HI[HI.length - 1], JI, GI)]);
      for (const GI of HI) BI.push([new uI.c(GI, JI, cI[0]), new uI.c(GI, JI, cI[cI.length - 1])]);
      const hI = (0, TI.d)("Heatmap3DChunkGrid", {
        lines: BI
      }, II.IS);
      hI.color = new GI.e(.45, .6, .78), hI.VZ = !1, hI.isVisible = yI, II.chunkGrid = hI, II.chunkGridCentre = SI, II.needsRender = !0
    }

    function bI(II, LI, eI, AI) {
      II.cV("matrix", function(II, LI) {
        const eI = new Float32Array(16 * LI);
        for (let AI = 0; AI < LI; AI++) {
          const LI = 16 * AI;
          eI[LI] = 1, eI[LI + 5] = 1, eI[LI + 10] = 1, eI[LI + 12] = II[3 * AI], eI[LI + 13] = II[3 * AI + 1], eI[LI + 14] = II[3 * AI + 2], eI[LI + 15] = 1
        }
        return eI
      }(LI, AI), 16, !0), II.cV("color", eI, 4, !0), II.isVisible = AI > 0
    }

    function kI(II) {
      const {
        camera: LI,
        translucent: eI
      } = II, AI = [LI.position.x, LI.position.y, LI.position.z], XI = II.translucentSortedFrom;
      if (null !== XI && Math.hypot(AI[0] - XI[0], AI[1] - XI[1], AI[2] - XI[2]) < OI) return;
      II.translucentSortedFrom = AI;
      const aI = new Float64Array(eI.count),
        KI = new Uint32Array(eI.count);
      for (let GI = 0; GI < eI.count; GI++) {
        const II = eI.eD[3 * GI] - AI[0],
          LI = eI.eD[3 * GI + 1] - AI[1],
          XI = eI.eD[3 * GI + 2] - AI[2];
        aI[GI] = II * II + LI * LI + XI * XI, KI[GI] = GI
      }
      KI.sort(((II, LI) => aI[LI] - aI[II]));
      const SI = new Float32Array(3 * eI.count),
        fI = new Float32Array(4 * eI.count);
      KI.forEach(((II, LI) => {
        SI.set(eI.eD.subarray(3 * II, 3 * II + 3), 3 * LI), fI.set(eI.colours.subarray(4 * II, 4 * II + 4), 4 * LI)
      })), bI(II.translucentCells, SI, fI, eI.count), II.needsRender = !0
    }

    function oI(II, LI) {
      const eI = (eI, AI, XI) => new uI.c(0 === eI ? II[0] : LI[0], 0 === AI ? II[1] : LI[1], 0 === XI ? II[2] : LI[2]),
        AI = [];
      for (const XI of [0, 1])
        for (const II of [0, 1]) AI.push([eI(0, XI, II), eI(1, XI, II)], [eI(XI, 0, II), eI(XI, 1, II)], [eI(XI, II, 0), eI(XI, II, 1)]);
      return AI
    }

    function IL(II) {
      return [Math.sin(II.heading) * Math.cos(II.pitch), -Math.sin(II.pitch), Math.cos(II.heading) * Math.cos(II.pitch)]
    }

    function LL(II) {
      return [Math.cos(II), 0, -Math.sin(II)]
    }

    function eL(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: QI,
        pitch: iI
      };
      const XI = [II.max[0] - II.min[0], II.max[1] - II.min[1], II.max[2] - II.min[2]],
        aI = IL(AI),
        KI = LL(AI.heading),
        SI = GL(aI, KI),
        fI = Math.tan(eI / 2),
        GI = fI * LI;
      let uI = 1;
      for (const yI of [-XI[0] / 2, XI[0] / 2])
        for (const II of [-XI[1] / 2, XI[1] / 2])
          for (const LI of [-XI[2] / 2, XI[2] / 2]) {
            const eI = [yI, II, LI],
              AI = fL(eI, aI);
            uI = Math.max(uI, Math.abs(fL(eI, KI)) / GI - AI, Math.abs(fL(eI, SI)) / fI - AI)
          }
      return {
        position: KL([II.min[0] + XI[0] / 2, II.min[1] + XI[1] / 2, II.min[2] + XI[2] / 2], SL(aI, -uI * VI)),
        heading: AI.heading,
        pitch: AI.pitch
      }
    }

    function AL(II, LI, eI) {
      const AI = aL(II),
        XI = aL(eI),
        aI = KL(II.position, SL(LI, -1)),
        KI = [0, 1, 2].reduce(((II, LI) => KL(II, SL(XI[LI], fL(aI, AI[LI])))), [0, 0, 0]);
      return {
        position: KL(LI, KI),
        heading: eI.heading,
        pitch: eI.pitch
      }
    }

    function XL(II) {
      return SL(KL(II.min, II.max), .5)
    }

    function aL(II) {
      const LI = IL(II),
        eI = LL(II.heading);
      return [LI, eI, GL(LI, eI)]
    }

    function KL(II, LI) {
      return [II[0] + LI[0], II[1] + LI[1], II[2] + LI[2]]
    }

    function SL(II, LI) {
      return [II[0] * LI, II[1] * LI, II[2] * LI]
    }

    function fL(II, LI) {
      return II[0] * LI[0] + II[1] * LI[1] + II[2] * LI[2]
    }

    function GL(II, LI) {
      return [II[1] * LI[2] - II[2] * LI[1], II[2] * LI[0] - II[0] * LI[2], II[0] * LI[1] - II[1] * LI[0]]
    }
  },
  42406: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      f: () => XI,
      i: () => TI,
      l: () => yI,
      o: () => SI,
      r: () => vI,
      t: () => cI,
      v: () => GI,
      x: () => fI,
      y: () => uI
    });
    const AI = Math.PI / 2 - .001,
      XI = .0066 * Math.PI / 180,
      aI = 2 * Math.PI,
      KI = 1e-9;

    function SI(II, LI) {
      LI.heading = II.heading, LI.pitch = II.pitch
    }

    function fI(II, LI) {
      const eI = LI - II;
      return eI - aI * Math.floor((eI + Math.PI) / aI)
    }

    function GI(II) {
      if (!Number.isFinite(II)) return II;
      const LI = II - aI * Math.floor(II / aI);
      return LI < aI ? LI : 0
    }

    function uI(II, LI) {
      return II + fI(II, LI)
    }

    function yI(II) {
      return Math.max(-AI, Math.min(AI, II))
    }

    function TI(II, LI, eI) {
      const AI = Math.cos(LI);
      return eI[0] = AI * Math.sin(II), eI[1] = -Math.sin(LI), eI[2] = AI * Math.cos(II), eI
    }

    function HI(II, LI, eI, AI) {
      const XI = Math.sqrt(II * II + eI * eI);
      return XI < KI && Math.abs(LI) < KI || (XI >= KI && (AI.heading = Math.atan2(II, eI)), AI.pitch = yI(Math.atan2(-LI, XI) + 0)), AI
    }

    function vI(II, LI) {
      return HI(II[0], II[1], II[2], LI)
    }

    function cI(II, LI, eI) {
      return HI(LI[0] - II[0], LI[1] - II[1], LI[2] - II[2], eI)
    }
  },
  43791: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(4100),
      XI = eI(4102);

    function aI() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function KI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aI;
      (0, XI.i)(AI.g.PointerLock, AI.k.Releasing, 0, 0, 0), II()
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
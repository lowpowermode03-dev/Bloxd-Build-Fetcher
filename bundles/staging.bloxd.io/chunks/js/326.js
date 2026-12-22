export const id = 326;
export const ids = [326];
export const modules = {
  43390: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => jF
    });
    yF(9478);
    var EF = yF(70),
      VF = yF(43394),
      UF = yF(43667),
      ZF = yF(43793),
      pF = yF(43822),
      uF = yF(43828),
      HF = yF(43893),
      NF = yF(43902),
      rF = yF(43904),
      AF = yF(43941),
      CF = (yF(43947), yF(419)),
      JF = yF(870),
      GF = yF(1469),
      eF = yF(15),
      bF = yF(5726),
      vF = yF(1936),
      QF = yF(1824),
      MF = yF(9475),
      wF = yF(9481),
      aF = yF(43951),
      RF = yF(42484),
      qF = yF(1343);
    const gF = 1.2,
      fF = .2,
      tF = new Set(["Escape", "KeyG"]),
      XF = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      kF = "ArrowUp",
      PF = new Set([...Object.keys(XF), kF, "ArrowDown"]),
      nF = 32,
      IF = 1,
      DF = 10,
      WF = "F4",
      KF = "Period",
      cF = Math.PI / 2 - .001,
      mF = Math.PI / 6,
      hF = Math.PI / 6,
      zF = 1.08,
      BF = [{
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
      oF = 24,
      sF = 7,
      SF = 4,
      lF = .01,
      OF = 4;

    function jF(FF) {
      let {
        heatmap: LF,
        scale: yF,
        fullyOpaqueFrom: IF,
        bounds: mF,
        fitBounds: hF,
        schematic: zF,
        controls: BF,
        onStepTime: oF,
        onShowAllTime: sF,
        onTogglePlaying: SF,
        getReadout: OF = null
      } = FF;
      const {
        t: jF
      } = (0, GF.H)(), {
        clientEscMenuOptions: UL
      } = (0, eF.k)(["clientEscMenuOptions"]), uL = (0, EF.useRef)(null), HL = (0, EF.useRef)(null), NL = (0, EF.useRef)(null), rL = (0, bF.b)(uL), [AL, CL] = (0, EF.useState)(!1), [JL, GL] = (0, EF.useState)(!1), [eL, bL] = (0, EF.useState)(!0), vL = (0, EF.useRef)(!1), [QL, ML] = (0, EF.useState)(!1), wL = JL || !eL && QL, [aL, RL] = (0, EF.useState)(!1), [qL, gL] = (0, EF.useState)(!0), [fL, tL] = (0, EF.useState)(null), XL = mF.min, [kL, PL] = (0, EF.useState)(XL);
      kL[0] === XL[0] && kL[1] === XL[1] && kL[2] === XL[2] || (PL(XL), null !== fL && tL({
        ...fL,
        position: ZL(fL.position, ZL(kL, pL(XL, -1)))
      }));
      const nL = (0, EF.useMemo)((() => function(FF) {
          return [FF.max[0] - FF.min[0] + 1, FF.max[1] - FF.min[1] + 1, FF.max[2] - FF.min[2] + 1]
        }(mF)), [mF]),
        IL = (0, EF.useMemo)((() => function(FF, LF) {
          const yF = [],
            EF = [];
          for (const [VF, UF] of Object.entries(FF.frequencies)) {
            const FF = Number(VF);
            for (const [VF, ZF] of Object.entries(UF)) {
              const UF = Number(VF);
              for (const [VF, pF] of Object.entries(ZF)) pF <= 0 || (yF.push(FF - LF[0], UF - LF[1], Number(VF) - LF[2]), EF.push(pF))
            }
          }
          return {
            positions: Int32Array.from(yF),
            values: Float64Array.from(EF),
            count: EF.length
          }
        }(LF, XL)), [LF, XL]),
        DL = gF * UL.cameraFOV / 100,
        WL = rL.height > 0 ? rL.width / rL.height : 1,
        KL = (0, EF.useMemo)((() => function(FF, LF) {
          return {
            min: [FF.min[0] - LF[0], FF.min[1] - LF[1], FF.min[2] - LF[2]],
            max: [FF.max[0] - LF[0] + 1, FF.max[1] - LF[1] + 1, FF.max[2] - LF[2] + 1]
          }
        }(hF, XL)), [hF, XL]),
        cL = yL(KL, WL, DL),
        mL = null !== fL && void 0 !== fL ? fL : cL,
        hL = (0, EF.useRef)({
          fittedView: cL,
          fieldOfView: DL,
          mouseSensitivity: UL.mouseSensitivity,
          canLock: eL
        });
      hL.current = {
        fittedView: cL,
        fieldOfView: DL,
        mouseSensitivity: UL.mouseSensitivity,
        canLock: eL
      };
      const zL = (0, EF.useMemo)((() => {
          if (!wL) return null;
          const FF = (FF, yF, EF) => {
              var VF, UF, ZF;
              return null !== (VF = null === (UF = LF.frequencies[FF + XL[0]]) || void 0 === UF || null === (ZF = UF[yF + XL[1]]) || void 0 === ZF ? void 0 : ZF[EF + XL[2]]) && void 0 !== VF ? VF : 0
            },
            EF = function(FF, LF, yF, EF) {
              let VF = 0,
                UF = 1 / 0;
              for (const rF of [0, 1, 2]) {
                if (0 === LF[rF]) {
                  if (FF[rF] < 0 || FF[rF] > yF[rF]) return null;
                  continue
                }
                const EF = (0 - FF[rF]) / LF[rF],
                  ZF = (yF[rF] - FF[rF]) / LF[rF];
                VF = Math.max(VF, Math.min(EF, ZF)), UF = Math.min(UF, Math.max(EF, ZF))
              }
              if (VF > UF) return null;
              const ZF = [0, 1, 2].map((EF => Math.min(yF[EF] - 1, Math.max(0, Math.floor(FF[EF] + LF[EF] * VF))))),
                pF = [0, 1, 2].map((FF => Math.sign(LF[FF]))),
                uF = [0, 1, 2].map((yF => {
                  if (0 === pF[yF]) return 1 / 0;
                  return ((pF[yF] > 0 ? ZF[yF] + 1 : ZF[yF]) - FF[yF]) / LF[yF]
                })),
                HF = [0, 1, 2].map((FF => 0 === pF[FF] ? 1 / 0 : Math.abs(1 / LF[FF])));
              let NF = null;
              for (;;) {
                const FF = EF(ZF[0], ZF[1], ZF[2]);
                if (FF >= 1) return ZF;
                FF > 0 && (NF = [ZF[0], ZF[1], ZF[2]]);
                const LF = uF[0] < uF[1] ? uF[0] < uF[2] ? 0 : 2 : uF[1] < uF[2] ? 1 : 2;
                if (uF[LF] > UF) return NF;
                if (ZF[LF] += pF[LF], uF[LF] += HF[LF], ZF[LF] < 0 || ZF[LF] >= yF[LF]) return NF
              }
            }(mL.position, FL(mL), nL, ((LF, EF, VF) => (0, MF.x)(FF(LF, EF, VF), yF, IF)));
          return null === EF ? null : {
            x: EF[0] + XL[0],
            y: EF[1] + XL[1],
            z: EF[2] + XL[2],
            value: FF(EF[0], EF[1], EF[2])
          }
        }), [wL, LF, XL, mL, nL, yF, IF]),
        {
          keyHandlers: BL
        } = (0, wF.e)({
          isEnabled: wL,
          claimedKeyCodes: PF,
          iW: FF => {
            tL((LF => function(FF, LF) {
              const yF = [Math.sin(FF.heading), 0, Math.cos(FF.heading)],
                EF = ZL(ZL(pL(yF, LF.forward), pL(LL(FF.heading), LF.right)), [0, LF.up, 0]);
              return {
                ...FF,
                position: ZL(FF.position, EF)
              }
            }(null !== LF && void 0 !== LF ? LF : hL.current.fittedView, FF)))
          },
          onZoomChange: RL
        });
      (0, EF.useEffect)((() => {
        const FF = HL.current;
        if (!FF) return;
        let LF;
        try {
          LF = function(FF, LF) {
            const yF = new VF.c(FF, !0, {
                stencil: !1
              }, !0),
              EF = new UF.c(yF),
              [CF, JF, GF] = MF.O;
            EF.clearColor = new HF.e(CF / 255, JF / 255, GF / 255, 1);
            const eF = new ZF.c("Heatmap3DCamera", NF.c.Zero(), EF);
            eF.fov = LF, eF.minZ = .05;
            const bF = new pF.c("Heatmap3DLight", new NF.c(.4, 1, -.6), EF);
            bF.diffuse = HF.d.White(), bF.groundColor = HF.d.Black(), bF.specular = HF.d.Black();
            const vF = new uF.b("Heatmap3DCellMaterial", EF);
            vF.diffuseColor = new HF.d(.4, .4, .4), vF.emissiveColor = new HF.d(.62, .62, .62), vF.specularColor = HF.d.Black();
            const QF = (0, rF.b)("Heatmap3DCells", {
              size: 1
            }, EF);
            QF.material = vF, QF.uB = !1, QF.CB = !0, QF.isVisible = !1;
            const wF = (0, rF.b)("Heatmap3DTranslucentCells", {
              size: 1
            }, EF);
            wF.material = vF, wF.hasVertexAlpha = !0, wF.uB = !1, wF.CB = !0, wF.isVisible = !1;
            const aF = new uF.b("Heatmap3DSchematicMaterial", EF);
            aF.diffuseColor = new HF.d(.6, .6, .6), aF.emissiveColor = new HF.d(.4, .4, .4), aF.specularColor = HF.d.Black();
            const RF = (0, rF.b)("Heatmap3DSchematicBlocks", {
              size: 1
            }, EF);
            RF.material = aF, RF.uB = !1, RF.CB = !0, RF.isVisible = !1;
            const qF = (0, AF.b)("Heatmap3DTarget", {
              lines: dF([-.52, -.52, -.52], [.52, .52, .52])
            }, EF);
            return qF.color = new HF.d(.06, .14, .23), qF.renderingGroupId = 1, qF.uB = !1, qF.isVisible = !1, {
              engine: yF,
              OF: EF,
              camera: eF,
              cells: QF,
              translucentCells: wF,
              translucent: {
                mD: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: RF,
              targetOutline: qF,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: LF,
              needsRender: !0
            }
          }(FF, hL.current.fieldOfView)
        } catch (yF) {
          return console.error("Failed to start the 3D heatmap", yF), void CL(!0)
        }
        return NL.current = LF, LF.engine.runRenderLoop((() => {
          const FF = LF.camera;
          FF.fov !== LF.targetFieldOfView && (FF.fov += (LF.targetFieldOfView - FF.fov) * (FF.fov > LF.targetFieldOfView ? .3 : .2), Math.abs(LF.targetFieldOfView - FF.fov) < 5e-4 && (FF.fov = LF.targetFieldOfView), LF.needsRender = !0), LF.needsRender && (LF.OF.render(), LF.needsRender = !LF.OF.isReady() || !LF.engine.areAllEffectsReady())
        })), () => {
          NL.current = null, LF.engine.dispose()
        }
      }), []), (0, EF.useEffect)((() => {
        const FF = HL.current;
        if (!FF) return;
        const LF = () => {
            vL.current = !1, GL(document.pointerLockElement === FF)
          },
          yF = () => {
            vL.current && (vL.current = !1, bL(!1))
          },
          EF = LF => {
            const yF = !hL.current.canLock && document.activeElement === FF && 0 !== (1 & LF.buttons);
            if (document.pointerLockElement !== FF && !yF) return;
            const EF = hL.current.mouseSensitivity * RF.f;
            tL((FF => function(FF, LF, yF) {
              const EF = 2 * Math.PI;
              return {
                ...FF,
                heading: ((FF.heading + LF) % EF + EF) % EF,
                pitch: Math.max(-cF, Math.min(cF, FF.pitch + yF))
              }
            }(null !== FF && void 0 !== FF ? FF : hL.current.fittedView, LF.movementX * EF, LF.movementY * EF)))
          };
        return document.addEventListener("pointerlockchange", LF), document.addEventListener("pointerlockerror", yF), document.addEventListener("pointermove", EF), () => {
          document.removeEventListener("pointerlockchange", LF), document.removeEventListener("pointerlockerror", yF), document.removeEventListener("pointermove", EF), document.pointerLockElement === FF && (0, aF.c)()
        }
      }), []), (0, EF.useEffect)((() => {
        const FF = NL.current;
        null !== FF && 0 !== rL.width && 0 !== rL.height && (FF.engine.resize(), FF.needsRender = !0)
      }), [rL.width, rL.height]), (0, EF.useEffect)((() => {
        const FF = NL.current;
        null !== FF && (FF.targetFieldOfView = DL * (aL ? fF : 1))
      }), [DL, aL]), (0, EF.useEffect)((() => {
        const FF = NL.current;
        null !== FF && function(FF, LF, yF, EF) {
          const VF = [],
            UF = [],
            ZF = [],
            pF = [];
          for (let uF = 0; uF < LF.count; uF++) {
            const FF = LF.values[uF],
              HF = (0, MF.x)(FF, yF, EF);
            if (HF <= 0) continue;
            const [NF, rF, AF] = (0, MF.p)((0, MF.I)(FF, yF)), CF = HF >= 1;
            (CF ? VF : ZF).push(LF.positions[3 * uF] + .5, LF.positions[3 * uF + 1] + .5, LF.positions[3 * uF + 2] + .5), (CF ? UF : pF).push(NF / 255, rF / 255, AF / 255, HF)
          }
          TF(FF.cells, Float32Array.from(VF), Float32Array.from(UF), UF.length / 4), FF.translucent = {
            mD: Float32Array.from(ZF),
            colours: Float32Array.from(pF),
            count: pF.length / 4
          }, FF.translucentSortedFrom = null, iF(FF), FF.needsRender = !0
        }(FF, IL, yF, IF)
      }), [IL, yF, IF]), (0, EF.useEffect)((() => {
        const FF = NL.current;
        null !== FF && function(FF, LF) {
          FF.chunkGridOrigin = LF, FF.chunkGridCentre = null, xF(FF)
        }(FF, mF.min)
      }), [mF]), (0, EF.useEffect)((() => {
        const FF = NL.current;
        null !== FF && function(FF, LF, yF) {
          const EF = [],
            VF = [];
          if (null !== LF) {
            const {
              positions: FF,
              colours: UF,
              count: ZF
            } = LF.surface;
            for (let LF = 0; LF < ZF; LF++) {
              const ZF = [FF[3 * LF], FF[3 * LF + 1], FF[3 * LF + 2]];
              [0, 1, 2].every((FF => ZF[FF] >= yF.min[FF] - nF && ZF[FF] <= yF.max[FF] + nF)) && (EF.push(ZF[0] - yF.min[0] + .5, ZF[1] - yF.min[1] + .5, ZF[2] - yF.min[2] + .5), VF.push(UF[3 * LF] / 255, UF[3 * LF + 1] / 255, UF[3 * LF + 2] / 255, 1))
            }
          }
          TF(FF.schematicBlocks, Float32Array.from(EF), Float32Array.from(VF), VF.length / 4), FF.needsRender = !0
        }(FF, zF, mF)
      }), [zF, mF]), (0, EF.useEffect)((() => {
        const FF = NL.current;
        null !== FF && null !== FF.chunkGrid && (FF.chunkGrid.isVisible = qL, FF.needsRender = !0)
      }), [qL, mF]), (0, EF.useEffect)((() => {
        const FF = NL.current;
        null !== FF && function(FF, LF, yF) {
          const {
            camera: EF
          } = FF;
          EF.position.set(LF.position[0], LF.position[1], LF.position[2]), EF.rotation.set(LF.pitch, LF.heading, 0);
          const VF = (DF + 1) * JF.g.qr * Math.sqrt(3);
          EF.maxZ = Math.max(VF, Math.hypot(...ZL(LF.position, pL(VL({
            min: [0, 0, 0],
            max: yF
          }), -1))) + 2 * Math.hypot(...yF)), xF(FF), iF(FF), FF.needsRender = !0
        }(FF, mL, nL)
      }), [mL, nL]), (0, EF.useEffect)((() => {
        const FF = NL.current;
        null !== FF && (FF.targetOutline.isVisible = null !== zL, null !== zL && FF.targetOutline.position.set(zL.x - XL[0] + .5, zL.y - XL[1] + .5, zL.z - XL[2] + .5), FF.needsRender = !0)
      }), [zL, XL]);
      return (0, qF.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: uL,
        children: [(0, qF.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: HL,
          style: {
            width: `${rL.width}px`,
            height: `${rL.height}px`
          },
          tabIndex: 0,
          "aria-label": jF("3D heatmap"),
          onClick: () => {
            const FF = HL.current;
            if (null === FF) return;
            if (FF.focus({
                preventScroll: !0
              }), JL || !eL) return;
            const LF = FF.requestPointerLock();
            LF instanceof Promise ? LF.catch((FF => {
              FF instanceof DOMException && ("WrongDocumentError" === FF.name || "NotSupportedError" === FF.name) && bL(!1)
            })) : vL.current = !0
          },
          ...BL,
          onKeyDown: FF => {
            if (wL && tF.has(FF.code)) return FF.preventDefault(), void(() => {
              const FF = HL.current;
              null !== FF && document.pointerLockElement === FF ? (0, aF.c)() : null === FF || void 0 === FF || FF.blur()
            })();
            const LF = XF[FF.code];
            return wL && void 0 !== LF ? (FF.preventDefault(), void oF(LF)) : wL && (0, wF.d)("replayPlayPause", FF.code) && !(0, wF.d)("Zoom", FF.code) ? (FF.preventDefault(), void(FF.repeat || SF())) : wL && FF.code === kF ? (FF.preventDefault(), void sF()) : wL && FF.code === KF ? (FF.preventDefault(), void tL(null)) : wL && FF.code === WF ? (FF.preventDefault(), void gL((FF => !FF))) : void BL.onKeyDown(FF)
          },
          onFocus: () => {
            ML(!0)
          },
          onBlur: () => {
            ML(!1), BL.onBlur()
          }
        }), AL && (0, qF.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: jF("3D view isn't available in this browser.")
        }), wL && (0, qF.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, qF.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: mL.position.map(((FF, LF) => (FF + XL[LF]).toFixed(2))).join(" ")
        }), qL && (0, qF.jsx)(YF, {
          heading: mL.heading,
          pitch: mL.pitch,
          onViewFrom: FF => {
            const LF = pL(FF, -1),
              yF = 0 === LF[1] ? {
                heading: Math.atan2(LF[0], LF[2]),
                pitch: 0
              } : {
                heading: mL.heading,
                pitch: LF[1] < 0 ? cF : -cF
              };
            tL(yL(KL, WL, DL, yF))
          },
          onTurn: (FF, LF) => {
            tL((yF => function(FF, LF, yF, EF) {
              return EL(FF, LF, {
                heading: FF.heading + yF * lF,
                pitch: Math.max(-cF, Math.min(cF, FF.pitch + EF * lF))
              })
            }(null !== yF && void 0 !== yF ? yF : hL.current.fittedView, VL(KL), FF, LF)))
          },
          onFlip: () => {
            tL((FF => function(FF, LF) {
              return EL(FF, LF, {
                heading: FF.heading + Math.PI,
                pitch: -FF.pitch
              })
            }(null !== FF && void 0 !== FF ? FF : hL.current.fittedView, VL(KL))))
          }
        }), null !== zL && (0, qF.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === OF ? jF("studio:heatmapBlockReadout", {
            x: zL.x,
            y: zL.y,
            z: zL.z,
            count: (0, CF.C)(zL.value)
          }) : OF(zL.x, zL.y, zL.z, zL.value)
        }), (0, qF.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [BF, (0, qF.jsx)(vF.R, {
            active: null === fL,
            onClick: () => {
              tL(null)
            },
            children: (0, qF.jsx)(QF.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function YF(FF) {
      let {
        heading: LF,
        pitch: yF,
        onViewFrom: VF,
        onTurn: UF,
        onFlip: ZF
      } = FF;
      const {
        t: pF
      } = (0, GF.H)(), uF = (0, EF.useRef)(null), HF = FL({
        heading: LF,
        pitch: yF
      }), NF = LL(LF), rF = HL(HF, NF), AF = oF + sF + 2, CF = BF.flatMap((FF => [1, -1].map((LF => {
        const yF = pL(FF.direction, LF);
        return {
          ...FF,
          sign: LF,
          direction: yF,
          endX: AF + uL(yF, NF) * oF,
          endY: AF - uL(yF, rF) * oF,
          depth: uL(yF, HF)
        }
      })))).sort(((FF, LF) => LF.depth - FF.depth));
      return (0, qF.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * AF,
        height: 2 * AF,
        "aria-hidden": !0,
        onPointerDown: FF => {
          var LF, yF;
          FF.currentTarget.setPointerCapture(FF.pointerId);
          const EF = FF.target,
            VF = EF.getAttribute("data-end");
          uF.current = {
            pointerId: FF.pointerId,
            x: FF.clientX,
            y: FF.clientY,
            travel: 0,
            side: null === VF ? null : null !== (LF = null === (yF = CF[Number(VF)]) || void 0 === yF ? void 0 : yF.direction) && void 0 !== LF ? LF : null,
            isOnMiddle: EF.hasAttribute("data-middle")
          }
        },
        onPointerMove: FF => {
          const LF = uF.current;
          if (null === LF || LF.pointerId !== FF.pointerId) return;
          const yF = FF.clientX - LF.x,
            EF = FF.clientY - LF.y;
          LF.x = FF.clientX, LF.y = FF.clientY, LF.travel += Math.abs(yF) + Math.abs(EF), LF.travel >= OF && UF(yF, EF)
        },
        onPointerUp: FF => {
          const LF = uF.current;
          uF.current = null, null === LF || LF.pointerId !== FF.pointerId || LF.travel >= OF || (null !== LF.side ? VF(LF.side) : LF.isOnMiddle && ZF())
        },
        onPointerCancel: () => {
          uF.current = null
        },
        children: [CF.map(((FF, LF) => {
          const yF = FF.sign > 0;
          return (0, qF.jsxs)("g", {
            children: [(0, qF.jsx)("line", {
              x1: AF,
              y1: AF,
              x2: FF.endX,
              y2: FF.endY,
              stroke: FF.colour,
              strokeOpacity: yF ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, qF.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": LF,
              cx: FF.endX,
              cy: FF.endY,
              r: yF ? sF : sF - 1,
              fill: FF.colour,
              fillOpacity: yF ? 1 : .3,
              stroke: FF.colour,
              strokeWidth: yF ? 0 : 1.5,
              children: (0, qF.jsx)("title", {
                children: `${pF("View from")} ${yF?"+":"\u2212"}${FF.name}`
              })
            }), yF && (0, qF.jsx)("text", {
              pointerEvents: "none",
              x: FF.endX,
              y: FF.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: FF.name
            })]
          }, `${yF?"+":"-"}${FF.name}`)
        })), (0, qF.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: AF,
          cy: AF,
          r: SF,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, qF.jsx)("title", {
            children: pF("View from the opposite side")
          })
        })]
      })
    }

    function xF(FF) {
      var LF, yF, EF;
      const {
        chunkGridOrigin: VF,
        camera: UF
      } = FF;
      if (null === VF) return;
      const ZF = [UF.position.x, UF.position.y, UF.position.z],
        pF = [0, 2].map((FF => Math.floor((ZF[FF] + VF[FF]) / JF.g.qr))),
        uF = FF.chunkGridCentre;
      if (null !== uF && uF.every(((FF, LF) => FF === pF[LF]))) return;
      const rF = null === (LF = null === (yF = FF.chunkGrid) || void 0 === yF ? void 0 : yF.isVisible) || void 0 === LF || LF;
      null === (EF = FF.chunkGrid) || void 0 === EF || EF.dispose();
      const [CF, GF] = [0, 2].map(((FF, LF) => {
        const yF = [];
        for (let EF = pF[LF] - DF; EF <= pF[LF] + DF + 1; EF++) yF.push(EF * JF.g.qr - VF[FF]);
        return yF
      })), eF = -VF[1], bF = [];
      for (const HF of GF) bF.push([new NF.c(CF[0], eF, HF), new NF.c(CF[CF.length - 1], eF, HF)]);
      for (const HF of CF) bF.push([new NF.c(HF, eF, GF[0]), new NF.c(HF, eF, GF[GF.length - 1])]);
      const vF = (0, AF.b)("Heatmap3DChunkGrid", {
        lines: bF
      }, FF.OF);
      vF.color = new HF.d(.45, .6, .78), vF.uB = !1, vF.isVisible = rF, FF.chunkGrid = vF, FF.chunkGridCentre = pF, FF.needsRender = !0
    }

    function TF(FF, LF, yF, EF) {
      FF.qB("matrix", function(FF, LF) {
        const yF = new Float32Array(16 * LF);
        for (let EF = 0; EF < LF; EF++) {
          const LF = 16 * EF;
          yF[LF] = 1, yF[LF + 5] = 1, yF[LF + 10] = 1, yF[LF + 12] = FF[3 * EF], yF[LF + 13] = FF[3 * EF + 1], yF[LF + 14] = FF[3 * EF + 2], yF[LF + 15] = 1
        }
        return yF
      }(LF, EF), 16, !0), FF.qB("color", yF, 4, !0), FF.isVisible = EF > 0
    }

    function iF(FF) {
      const {
        camera: LF,
        translucent: yF
      } = FF, EF = [LF.position.x, LF.position.y, LF.position.z], VF = FF.translucentSortedFrom;
      if (null !== VF && Math.hypot(EF[0] - VF[0], EF[1] - VF[1], EF[2] - VF[2]) < IF) return;
      FF.translucentSortedFrom = EF;
      const UF = new Float64Array(yF.count),
        ZF = new Uint32Array(yF.count);
      for (let HF = 0; HF < yF.count; HF++) {
        const FF = yF.mD[3 * HF] - EF[0],
          LF = yF.mD[3 * HF + 1] - EF[1],
          VF = yF.mD[3 * HF + 2] - EF[2];
        UF[HF] = FF * FF + LF * LF + VF * VF, ZF[HF] = HF
      }
      ZF.sort(((FF, LF) => UF[LF] - UF[FF]));
      const pF = new Float32Array(3 * yF.count),
        uF = new Float32Array(4 * yF.count);
      ZF.forEach(((FF, LF) => {
        pF.set(yF.mD.subarray(3 * FF, 3 * FF + 3), 3 * LF), uF.set(yF.colours.subarray(4 * FF, 4 * FF + 4), 4 * LF)
      })), TF(FF.translucentCells, pF, uF, yF.count), FF.needsRender = !0
    }

    function dF(FF, LF) {
      const yF = (yF, EF, VF) => new NF.c(0 === yF ? FF[0] : LF[0], 0 === EF ? FF[1] : LF[1], 0 === VF ? FF[2] : LF[2]),
        EF = [];
      for (const VF of [0, 1])
        for (const FF of [0, 1]) EF.push([yF(0, VF, FF), yF(1, VF, FF)], [yF(VF, 0, FF), yF(VF, 1, FF)], [yF(VF, FF, 0), yF(VF, FF, 1)]);
      return EF
    }

    function FL(FF) {
      return [Math.sin(FF.heading) * Math.cos(FF.pitch), -Math.sin(FF.pitch), Math.cos(FF.heading) * Math.cos(FF.pitch)]
    }

    function LL(FF) {
      return [Math.cos(FF), 0, -Math.sin(FF)]
    }

    function yL(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: mF,
        pitch: hF
      };
      const VF = [FF.max[0] - FF.min[0], FF.max[1] - FF.min[1], FF.max[2] - FF.min[2]],
        UF = FL(EF),
        ZF = LL(EF.heading),
        pF = HL(UF, ZF),
        uF = Math.tan(yF / 2),
        HF = uF * LF;
      let NF = 1;
      for (const rF of [-VF[0] / 2, VF[0] / 2])
        for (const FF of [-VF[1] / 2, VF[1] / 2])
          for (const LF of [-VF[2] / 2, VF[2] / 2]) {
            const yF = [rF, FF, LF],
              EF = uL(yF, UF);
            NF = Math.max(NF, Math.abs(uL(yF, ZF)) / HF - EF, Math.abs(uL(yF, pF)) / uF - EF)
          }
      return {
        position: ZL([FF.min[0] + VF[0] / 2, FF.min[1] + VF[1] / 2, FF.min[2] + VF[2] / 2], pL(UF, -NF * zF)),
        heading: EF.heading,
        pitch: EF.pitch
      }
    }

    function EL(FF, LF, yF) {
      const EF = UL(FF),
        VF = UL(yF),
        UF = ZL(FF.position, pL(LF, -1)),
        ZF = [0, 1, 2].reduce(((FF, LF) => ZL(FF, pL(VF[LF], uL(UF, EF[LF])))), [0, 0, 0]);
      return {
        position: ZL(LF, ZF),
        heading: yF.heading,
        pitch: yF.pitch
      }
    }

    function VL(FF) {
      return pL(ZL(FF.min, FF.max), .5)
    }

    function UL(FF) {
      const LF = FL(FF),
        yF = LL(FF.heading);
      return [LF, yF, HL(LF, yF)]
    }

    function ZL(FF, LF) {
      return [FF[0] + LF[0], FF[1] + LF[1], FF[2] + LF[2]]
    }

    function pL(FF, LF) {
      return [FF[0] * LF, FF[1] * LF, FF[2] * LF]
    }

    function uL(FF, LF) {
      return FF[0] * LF[0] + FF[1] * LF[1] + FF[2] * LF[2]
    }

    function HL(FF, LF) {
      return [FF[1] * LF[2] - FF[2] * LF[1], FF[2] * LF[0] - FF[0] * LF[2], FF[0] * LF[1] - FF[1] * LF[0]]
    }
  },
  42484: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      f: () => VF,
      i: () => AF,
      k: () => rF,
      l: () => pF,
      n: () => JF,
      p: () => GF,
      q: () => HF,
      t: () => uF,
      u: () => NF
    });
    const EF = Math.PI / 2 - .001,
      VF = .0066 * Math.PI / 180,
      UF = 2 * Math.PI,
      ZF = 1e-9;

    function pF(FF, LF) {
      LF.heading = FF.heading, LF.pitch = FF.pitch
    }

    function uF(FF, LF) {
      const yF = LF - FF;
      return yF - UF * Math.floor((yF + Math.PI) / UF)
    }

    function HF(FF) {
      if (!Number.isFinite(FF)) return FF;
      const LF = FF - UF * Math.floor(FF / UF);
      return LF < UF ? LF : 0
    }

    function NF(FF, LF) {
      return FF + uF(FF, LF)
    }

    function rF(FF) {
      return Math.max(-EF, Math.min(EF, FF))
    }

    function AF(FF, LF, yF) {
      const EF = Math.cos(LF);
      return yF[0] = EF * Math.sin(FF), yF[1] = -Math.sin(LF), yF[2] = EF * Math.cos(FF), yF
    }

    function CF(FF, LF, yF, EF) {
      const VF = Math.sqrt(FF * FF + yF * yF);
      return VF < ZF && Math.abs(LF) < ZF || (VF >= ZF && (EF.heading = Math.atan2(FF, yF)), EF.pitch = rF(Math.atan2(-LF, VF) + 0)), EF
    }

    function JF(FF, LF) {
      return CF(FF[0], FF[1], FF[2], LF)
    }

    function GF(FF, LF, yF) {
      return CF(LF[0] - FF[0], LF[1] - FF[1], LF[2] - FF[2], yF)
    }
  },
  43951: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(4195),
      VF = yF(4200);

    function UF() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function ZF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UF;
      (0, VF.r)(EF.g.PointerLock, EF.j.Releasing, 0, 0, 0), FF()
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
export const id = 334;
export const ids = [334];
export const modules = {
  44055: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => KC
    });
    zC(10404);
    var IC = zC(81),
      wC = zC(44057),
      cC = zC(44336),
      gC = zC(44460),
      yC = zC(44487),
      kC = zC(44491),
      GC = zC(44544),
      vC = zC(44549),
      pC = zC(44557),
      nC = zC(44593),
      MC = (zC(44598), zC(810)),
      NC = zC(990),
      iC = zC(1598),
      tC = zC(29),
      JC = zC(6490),
      fC = zC(1992),
      UC = zC(1918),
      SC = zC(10396),
      PC = zC(10407),
      WC = zC(44606),
      VC = zC(43134),
      aC = zC(1449);
    const HC = 1.2,
      RC = .2,
      OC = new Set(["Escape", "KeyG"]),
      bC = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      xC = "ArrowUp",
      ZC = new Set([...Object.keys(bC), xC, "ArrowDown"]),
      EC = 32,
      QC = 1,
      DC = 10,
      uC = "F4",
      qC = "Period",
      dC = Math.PI / 2 - .001,
      hC = Math.PI / 6,
      TC = Math.PI / 6,
      BC = 1.08,
      XC = [{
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
      mC = 24,
      LC = 7,
      lC = 4,
      eC = .01,
      sC = 4;

    function jC(CC) {
      return [CC.max[0] - CC.min[0] + 1, CC.max[1] - CC.min[1] + 1, CC.max[2] - CC.min[2] + 1]
    }

    function KC(CC) {
      let {
        heatmap: FC,
        scale: zC,
        fullyOpaqueFrom: wC,
        bounds: cC,
        fitBounds: gC,
        schematic: yC,
        controls: kC,
        onStepTime: GC,
        onShowAllTime: vC,
        onTogglePlaying: pC,
        getReadout: nC = null
      } = CC;
      const {
        t: NC
      } = (0, iC.D)(), {
        clientEscMenuOptions: EC
      } = (0, tC.q)(["clientEscMenuOptions"]), QC = (0, IC.useRef)(null), DC = (0, IC.useRef)(null), hC = (0, IC.useRef)(null), TC = (0, JC.e)(QC), [BC, XC] = (0, IC.useState)(!1), [mC, LC] = (0, IC.useState)(!1), [lC, eC] = (0, IC.useState)(!0), sC = (0, IC.useRef)(!1), [KC, CF] = (0, IC.useState)(!1), FF = mC || !lC && KC, [zF, cF] = (0, IC.useState)(!1), [yF, GF] = (0, IC.useState)(!0), [iF, JF] = (0, IC.useState)(null), WF = cC.min, [VF, aF] = (0, IC.useState)(WF);
      VF[0] === WF[0] && VF[1] === WF[1] && VF[2] === WF[2] || (aF(WF), null !== iF && JF({
        ...iF,
        position: SF(iF.position, SF(VF, PF(WF, -1)))
      }));
      const HF = (0, IC.useMemo)((() => jC(cC)), [cC]),
        RF = (0, IC.useMemo)((() => rC(FC, WF)), [FC, WF]),
        OF = HC * EC.cameraFOV / 100,
        bF = TC.height > 0 ? TC.width / TC.height : 1,
        xF = (0, IC.useMemo)((() => vF(gC, WF)), [gC, WF]),
        ZF = pF(xF, bF, OF),
        EF = null !== iF && void 0 !== iF ? iF : ZF,
        QF = (0, IC.useRef)({
          fittedView: ZF,
          fieldOfView: OF,
          mouseSensitivity: EC.mouseSensitivity,
          canLock: lC
        });
      QF.current = {
        fittedView: ZF,
        fieldOfView: OF,
        mouseSensitivity: EC.mouseSensitivity,
        canLock: lC
      };
      const DF = (0, IC.useMemo)((() => {
          if (!FF) return null;
          const CC = (CC, zC, IC) => {
              var wC, cC, gC;
              return null !== (wC = null === (cC = FC.frequencies[CC + WF[0]]) || void 0 === cC || null === (gC = cC[zC + WF[1]]) || void 0 === gC ? void 0 : gC[IC + WF[2]]) && void 0 !== wC ? wC : 0
            },
            IC = UF(EF.position, kF(EF), HF, ((FC, IC, cC) => (0, SC.z)(CC(FC, IC, cC), zC, wC)));
          return null === IC ? null : {
            x: IC[0] + WF[0],
            y: IC[1] + WF[1],
            z: IC[2] + WF[2],
            value: CC(IC[0], IC[1], IC[2])
          }
        }), [FF, FC, WF, EF, HF, zC, wC]),
        {
          keyHandlers: uF
        } = (0, PC.h)({
          isEnabled: FF,
          claimedKeyCodes: ZC,
          pE: CC => {
            JF((FC => fF(null !== FC && void 0 !== FC ? FC : QF.current.fittedView, CC)))
          },
          onZoomChange: cF
        });
      (0, IC.useEffect)((() => {
        const CC = DC.current;
        if (!CC) return;
        let FC;
        try {
          FC = AC(CC, QF.current.fieldOfView)
        } catch (zC) {
          return console.error("Failed to start the 3D heatmap", zC), void XC(!0)
        }
        return hC.current = FC, FC.engine.runRenderLoop((() => {
          const CC = FC.camera;
          CC.fov !== FC.targetFieldOfView && (CC.fov += (FC.targetFieldOfView - CC.fov) * (CC.fov > FC.targetFieldOfView ? .3 : .2), Math.abs(FC.targetFieldOfView - CC.fov) < 5e-4 && (CC.fov = FC.targetFieldOfView), FC.needsRender = !0), FC.needsRender && (FC.OF.render(), FC.needsRender = !FC.OF.isReady() || !FC.engine.areAllEffectsReady())
        })), () => {
          hC.current = null, FC.engine.dispose()
        }
      }), []), (0, IC.useEffect)((() => {
        const CC = DC.current;
        if (!CC) return;
        const FC = () => {
            sC.current = !1, LC(document.pointerLockElement === CC)
          },
          zC = () => {
            sC.current && (sC.current = !1, eC(!1))
          },
          IC = FC => {
            const zC = !QF.current.canLock && document.activeElement === CC && 0 !== (1 & FC.buttons);
            if (document.pointerLockElement !== CC && !zC) return;
            const IC = QF.current.mouseSensitivity * VC.i;
            JF((CC => nF(null !== CC && void 0 !== CC ? CC : QF.current.fittedView, FC.movementX * IC, FC.movementY * IC)))
          };
        return document.addEventListener("pointerlockchange", FC), document.addEventListener("pointerlockerror", zC), document.addEventListener("pointermove", IC), () => {
          document.removeEventListener("pointerlockchange", FC), document.removeEventListener("pointerlockerror", zC), document.removeEventListener("pointermove", IC), document.pointerLockElement === CC && (0, WC.b)()
        }
      }), []), (0, IC.useEffect)((() => {
        const CC = hC.current;
        null !== CC && 0 !== TC.width && 0 !== TC.height && (CC.engine.resize(), CC.needsRender = !0)
      }), [TC.width, TC.height]), (0, IC.useEffect)((() => {
        const CC = hC.current;
        null !== CC && (CC.targetFieldOfView = OF * (zF ? RC : 1))
      }), [OF, zF]), (0, IC.useEffect)((() => {
        const CC = hC.current;
        null !== CC && IF(CC, RF, zC, wC)
      }), [RF, zC, wC]), (0, IC.useEffect)((() => {
        const CC = hC.current;
        null !== CC && oC(CC, cC.min)
      }), [cC]), (0, IC.useEffect)((() => {
        const CC = hC.current;
        null !== CC && wF(CC, yC, cC)
      }), [yC, cC]), (0, IC.useEffect)((() => {
        const CC = hC.current;
        null !== CC && null !== CC.chunkGrid && (CC.chunkGrid.isVisible = yF, CC.needsRender = !0)
      }), [yF, cC]), (0, IC.useEffect)((() => {
        const CC = hC.current;
        null !== CC && gF(CC, EF, HF)
      }), [EF, HF]), (0, IC.useEffect)((() => {
        const CC = hC.current;
        null !== CC && (CC.targetOutline.isVisible = null !== DF, null !== DF && CC.targetOutline.position.set(DF.x - WF[0] + .5, DF.y - WF[1] + .5, DF.z - WF[2] + .5), CC.needsRender = !0)
      }), [DF, WF]);
      const qF = () => {
        const CC = DC.current;
        null !== CC && document.pointerLockElement === CC ? (0, WC.b)() : null === CC || void 0 === CC || CC.blur()
      };
      return (0, aC.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: QC,
        children: [(0, aC.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          "data-click-sound": "off",
          ref: DC,
          style: {
            width: `${TC.width}px`,
            height: `${TC.height}px`
          },
          tabIndex: 0,
          "aria-label": NC("3D heatmap"),
          onClick: () => {
            const CC = DC.current;
            if (null === CC) return;
            if (CC.focus({
                preventScroll: !0
              }), mC || !lC) return;
            const FC = CC.requestPointerLock();
            FC instanceof Promise ? FC.catch((CC => {
              CC instanceof DOMException && ("WrongDocumentError" === CC.name || "NotSupportedError" === CC.name) && eC(!1)
            })) : sC.current = !0
          },
          ...uF,
          onKeyDown: CC => {
            if (FF && OC.has(CC.code)) return CC.preventDefault(), void qF();
            const FC = bC[CC.code];
            return FF && void 0 !== FC ? (CC.preventDefault(), void GC(FC)) : FF && (0, PC.d)("replayPlayPause", CC.code) && !(0, PC.d)("Zoom", CC.code) ? (CC.preventDefault(), void(CC.repeat || pC())) : FF && CC.code === xC ? (CC.preventDefault(), void vC()) : FF && CC.code === qC ? (CC.preventDefault(), void JF(null)) : FF && CC.code === uC ? (CC.preventDefault(), void GF((CC => !CC))) : void uF.onKeyDown(CC)
          },
          onFocus: () => {
            CF(!0)
          },
          onBlur: () => {
            CF(!1), uF.onBlur()
          }
        }), BC && (0, aC.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: NC("3D view isn't available in this browser.")
        }), FF && (0, aC.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, aC.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: EF.position.map(((CC, FC) => (CC + WF[FC]).toFixed(2))).join(" ")
        }), yF && (0, aC.jsx)(YC, {
          heading: EF.heading,
          pitch: EF.pitch,
          onViewFrom: CC => {
            const FC = PF(CC, -1),
              zC = 0 === FC[1] ? {
                heading: Math.atan2(FC[0], FC[2]),
                pitch: 0
              } : {
                heading: EF.heading,
                pitch: FC[1] < 0 ? dC : -dC
              };
            JF(pF(xF, bF, OF, zC))
          },
          onTurn: (CC, FC) => {
            JF((zC => MF(null !== zC && void 0 !== zC ? zC : QF.current.fittedView, tF(xF), CC, FC)))
          },
          onFlip: () => {
            JF((CC => NF(null !== CC && void 0 !== CC ? CC : QF.current.fittedView, tF(xF))))
          }
        }), null !== DF && (0, aC.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === nC ? NC("studio:heatmapBlockReadout", {
            x: DF.x,
            y: DF.y,
            z: DF.z,
            count: (0, MC.J)(DF.value)
          }) : nC(DF.x, DF.y, DF.z, DF.value)
        }), (0, aC.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [kC, (0, aC.jsx)(fC.bb, {
            active: null === iF,
            onClick: () => {
              JF(null)
            },
            children: (0, aC.jsx)(UC.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function YC(CC) {
      let {
        heading: FC,
        pitch: zC,
        onViewFrom: wC,
        onTurn: cC,
        onFlip: gC
      } = CC;
      const {
        t: yC
      } = (0, iC.D)(), kC = (0, IC.useRef)(null), GC = kF({
        heading: FC,
        pitch: zC
      }), vC = GF(FC), pC = VF(GC, vC), nC = mC + LC + 2, MC = XC.flatMap((CC => [1, -1].map((FC => {
        const zC = PF(CC.direction, FC);
        return {
          ...CC,
          sign: FC,
          direction: zC,
          endX: nC + WF(zC, vC) * mC,
          endY: nC - WF(zC, pC) * mC,
          depth: WF(zC, GC)
        }
      })))).sort(((CC, FC) => FC.depth - CC.depth));
      return (0, aC.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * nC,
        height: 2 * nC,
        "aria-hidden": !0,
        onPointerDown: CC => {
          var FC, zC;
          CC.currentTarget.setPointerCapture(CC.pointerId);
          const IC = CC.target,
            wC = IC.getAttribute("data-end");
          kC.current = {
            pointerId: CC.pointerId,
            x: CC.clientX,
            y: CC.clientY,
            travel: 0,
            side: null === wC ? null : null !== (FC = null === (zC = MC[Number(wC)]) || void 0 === zC ? void 0 : zC.direction) && void 0 !== FC ? FC : null,
            isOnMiddle: IC.hasAttribute("data-middle")
          }
        },
        onPointerMove: CC => {
          const FC = kC.current;
          if (null === FC || FC.pointerId !== CC.pointerId) return;
          const zC = CC.clientX - FC.x,
            IC = CC.clientY - FC.y;
          FC.x = CC.clientX, FC.y = CC.clientY, FC.travel += Math.abs(zC) + Math.abs(IC), FC.travel >= sC && cC(zC, IC)
        },
        onPointerUp: CC => {
          const FC = kC.current;
          kC.current = null, null === FC || FC.pointerId !== CC.pointerId || FC.travel >= sC || (null !== FC.side ? wC(FC.side) : FC.isOnMiddle && gC())
        },
        onPointerCancel: () => {
          kC.current = null
        },
        children: [MC.map(((CC, FC) => {
          const zC = CC.sign > 0;
          return (0, aC.jsxs)("g", {
            children: [(0, aC.jsx)("line", {
              x1: nC,
              y1: nC,
              x2: CC.endX,
              y2: CC.endY,
              stroke: CC.colour,
              strokeOpacity: zC ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, aC.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": FC,
              cx: CC.endX,
              cy: CC.endY,
              r: zC ? LC : LC - 1,
              fill: CC.colour,
              fillOpacity: zC ? 1 : .3,
              stroke: CC.colour,
              strokeWidth: zC ? 0 : 1.5,
              children: (0, aC.jsx)("title", {
                children: `${yC("View from")} ${zC?"+":"\u2212"}${CC.name}`
              })
            }), zC && (0, aC.jsx)("text", {
              pointerEvents: "none",
              x: CC.endX,
              y: CC.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: CC.name
            })]
          }, `${zC?"+":"-"}${CC.name}`)
        })), (0, aC.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: nC,
          cy: nC,
          r: lC,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, aC.jsx)("title", {
            children: yC("View from the opposite side")
          })
        })]
      })
    }

    function rC(CC, FC) {
      const zC = [],
        IC = [];
      for (const [wC, cC] of Object.entries(CC.frequencies)) {
        const CC = Number(wC);
        for (const [wC, gC] of Object.entries(cC)) {
          const cC = Number(wC);
          for (const [wC, yC] of Object.entries(gC)) yC <= 0 || (zC.push(CC - FC[0], cC - FC[1], Number(wC) - FC[2]), IC.push(yC))
        }
      }
      return {
        positions: Int32Array.from(zC),
        values: Float64Array.from(IC),
        count: IC.length
      }
    }

    function AC(CC, FC) {
      const zC = new wC.d(CC, !0, {
          stencil: !1
        }, !0),
        IC = new cC.b(zC),
        [MC, NC, iC] = SC.O;
      IC.clearColor = new GC.h(MC / 255, NC / 255, iC / 255, 1);
      const tC = new gC.d("Heatmap3DCamera", vC.b.Zero(), IC);
      tC.fov = FC, tC.minZ = .05;
      const JC = new yC.d("Heatmap3DLight", new vC.b(.4, 1, -.6), IC);
      JC.diffuse = GC.e.White(), JC.groundColor = GC.e.Black(), JC.specular = GC.e.Black();
      const fC = new kC.b("Heatmap3DCellMaterial", IC);
      fC.diffuseColor = new GC.e(.4, .4, .4), fC.emissiveColor = new GC.e(.62, .62, .62), fC.specularColor = GC.e.Black();
      const UC = (0, pC.e)("Heatmap3DCells", {
        size: 1
      }, IC);
      UC.material = fC, UC.lD = !1, UC.eD = !0, UC.isVisible = !1;
      const PC = (0, pC.e)("Heatmap3DTranslucentCells", {
        size: 1
      }, IC);
      PC.material = fC, PC.hasVertexAlpha = !0, PC.lD = !1, PC.eD = !0, PC.isVisible = !1;
      const WC = new kC.b("Heatmap3DSchematicMaterial", IC);
      WC.diffuseColor = new GC.e(.6, .6, .6), WC.emissiveColor = new GC.e(.4, .4, .4), WC.specularColor = GC.e.Black();
      const VC = (0, pC.e)("Heatmap3DSchematicBlocks", {
        size: 1
      }, IC);
      VC.material = WC, VC.lD = !1, VC.eD = !0, VC.isVisible = !1;
      const aC = (0, nC.e)("Heatmap3DTarget", {
        lines: yF([-.52, -.52, -.52], [.52, .52, .52])
      }, IC);
      return aC.color = new GC.e(.06, .14, .23), aC.renderingGroupId = 1, aC.lD = !1, aC.isVisible = !1, {
        engine: zC,
        OF: IC,
        camera: tC,
        cells: UC,
        translucentCells: PC,
        translucent: {
          wZ: new Float32Array(0),
          colours: new Float32Array(0),
          count: 0
        },
        translucentSortedFrom: null,
        schematicBlocks: VC,
        targetOutline: aC,
        chunkGrid: null,
        chunkGridCentre: null,
        chunkGridOrigin: null,
        targetFieldOfView: FC,
        needsRender: !0
      }
    }

    function oC(CC, FC) {
      CC.chunkGridOrigin = FC, CC.chunkGridCentre = null, CF(CC)
    }

    function CF(CC) {
      var FC, zC, IC;
      const {
        chunkGridOrigin: wC,
        camera: cC
      } = CC;
      if (null === wC) return;
      const gC = [cC.position.x, cC.position.y, cC.position.z],
        yC = [0, 2].map((CC => Math.floor((gC[CC] + wC[CC]) / NC.j.yn))),
        kC = CC.chunkGridCentre;
      if (null !== kC && kC.every(((CC, FC) => CC === yC[FC]))) return;
      const pC = null === (FC = null === (zC = CC.chunkGrid) || void 0 === zC ? void 0 : zC.isVisible) || void 0 === FC || FC;
      null === (IC = CC.chunkGrid) || void 0 === IC || IC.dispose();
      const [MC, iC] = [0, 2].map(((CC, FC) => {
        const zC = [];
        for (let IC = yC[FC] - DC; IC <= yC[FC] + DC + 1; IC++) zC.push(IC * NC.j.yn - wC[CC]);
        return zC
      })), tC = -wC[1], JC = [];
      for (const GC of iC) JC.push([new vC.b(MC[0], tC, GC), new vC.b(MC[MC.length - 1], tC, GC)]);
      for (const GC of MC) JC.push([new vC.b(GC, tC, iC[0]), new vC.b(GC, tC, iC[iC.length - 1])]);
      const fC = (0, nC.e)("Heatmap3DChunkGrid", {
        lines: JC
      }, CC.OF);
      fC.color = new GC.e(.45, .6, .78), fC.lD = !1, fC.isVisible = pC, CC.chunkGrid = fC, CC.chunkGridCentre = yC, CC.needsRender = !0
    }

    function FF(CC, FC) {
      const zC = new Float32Array(16 * FC);
      for (let IC = 0; IC < FC; IC++) {
        const FC = 16 * IC;
        zC[FC] = 1, zC[FC + 5] = 1, zC[FC + 10] = 1, zC[FC + 12] = CC[3 * IC], zC[FC + 13] = CC[3 * IC + 1], zC[FC + 14] = CC[3 * IC + 2], zC[FC + 15] = 1
      }
      return zC
    }

    function zF(CC, FC, zC, IC) {
      CC.rD("matrix", FF(FC, IC), 16, !0), CC.rD("color", zC, 4, !0), CC.isVisible = IC > 0
    }

    function IF(CC, FC, zC, IC) {
      const wC = [],
        cC = [],
        gC = [],
        yC = [];
      for (let kC = 0; kC < FC.count; kC++) {
        const CC = FC.values[kC],
          GC = (0, SC.z)(CC, zC, IC);
        if (GC <= 0) continue;
        const [vC, pC, nC] = (0, SC.s)((0, SC.H)(CC, zC)), MC = GC >= 1;
        (MC ? wC : gC).push(FC.positions[3 * kC] + .5, FC.positions[3 * kC + 1] + .5, FC.positions[3 * kC + 2] + .5), (MC ? cC : yC).push(vC / 255, pC / 255, nC / 255, GC)
      }
      zF(CC.cells, Float32Array.from(wC), Float32Array.from(cC), cC.length / 4), CC.translucent = {
        wZ: Float32Array.from(gC),
        colours: Float32Array.from(yC),
        count: yC.length / 4
      }, CC.translucentSortedFrom = null, cF(CC), CC.needsRender = !0
    }

    function wF(CC, FC, zC) {
      const IC = [],
        wC = [];
      if (null !== FC) {
        const {
          positions: CC,
          colours: cC,
          count: gC
        } = FC.surface;
        for (let FC = 0; FC < gC; FC++) {
          const gC = [CC[3 * FC], CC[3 * FC + 1], CC[3 * FC + 2]];
          [0, 1, 2].every((CC => gC[CC] >= zC.min[CC] - EC && gC[CC] <= zC.max[CC] + EC)) && (IC.push(gC[0] - zC.min[0] + .5, gC[1] - zC.min[1] + .5, gC[2] - zC.min[2] + .5), wC.push(cC[3 * FC] / 255, cC[3 * FC + 1] / 255, cC[3 * FC + 2] / 255, 1))
        }
      }
      zF(CC.schematicBlocks, Float32Array.from(IC), Float32Array.from(wC), wC.length / 4), CC.needsRender = !0
    }

    function cF(CC) {
      const {
        camera: FC,
        translucent: zC
      } = CC, IC = [FC.position.x, FC.position.y, FC.position.z], wC = CC.translucentSortedFrom;
      if (null !== wC && Math.hypot(IC[0] - wC[0], IC[1] - wC[1], IC[2] - wC[2]) < QC) return;
      CC.translucentSortedFrom = IC;
      const cC = new Float64Array(zC.count),
        gC = new Uint32Array(zC.count);
      for (let GC = 0; GC < zC.count; GC++) {
        const CC = zC.wZ[3 * GC] - IC[0],
          FC = zC.wZ[3 * GC + 1] - IC[1],
          wC = zC.wZ[3 * GC + 2] - IC[2];
        cC[GC] = CC * CC + FC * FC + wC * wC, gC[GC] = GC
      }
      gC.sort(((CC, FC) => cC[FC] - cC[CC]));
      const yC = new Float32Array(3 * zC.count),
        kC = new Float32Array(4 * zC.count);
      gC.forEach(((CC, FC) => {
        yC.set(zC.wZ.subarray(3 * CC, 3 * CC + 3), 3 * FC), kC.set(zC.colours.subarray(4 * CC, 4 * CC + 4), 4 * FC)
      })), zF(CC.translucentCells, yC, kC, zC.count), CC.needsRender = !0
    }

    function gF(CC, FC, zC) {
      const {
        camera: IC
      } = CC;
      IC.position.set(FC.position[0], FC.position[1], FC.position[2]), IC.rotation.set(FC.pitch, FC.heading, 0);
      const wC = (DC + 1) * NC.j.yn * Math.sqrt(3);
      IC.maxZ = Math.max(wC, Math.hypot(...SF(FC.position, PF(tF({
        min: [0, 0, 0],
        max: zC
      }), -1))) + 2 * Math.hypot(...zC)), CF(CC), cF(CC), CC.needsRender = !0
    }

    function yF(CC, FC) {
      const zC = (zC, IC, wC) => new vC.b(0 === zC ? CC[0] : FC[0], 0 === IC ? CC[1] : FC[1], 0 === wC ? CC[2] : FC[2]),
        IC = [];
      for (const wC of [0, 1])
        for (const CC of [0, 1]) IC.push([zC(0, wC, CC), zC(1, wC, CC)], [zC(wC, 0, CC), zC(wC, 1, CC)], [zC(wC, CC, 0), zC(wC, CC, 1)]);
      return IC
    }

    function kF(CC) {
      return [Math.sin(CC.heading) * Math.cos(CC.pitch), -Math.sin(CC.pitch), Math.cos(CC.heading) * Math.cos(CC.pitch)]
    }

    function GF(CC) {
      return [Math.cos(CC), 0, -Math.sin(CC)]
    }

    function vF(CC, FC) {
      return {
        min: [CC.min[0] - FC[0], CC.min[1] - FC[1], CC.min[2] - FC[2]],
        max: [CC.max[0] - FC[0] + 1, CC.max[1] - FC[1] + 1, CC.max[2] - FC[2] + 1]
      }
    }

    function pF(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: hC,
        pitch: TC
      };
      const wC = [CC.max[0] - CC.min[0], CC.max[1] - CC.min[1], CC.max[2] - CC.min[2]],
        cC = kF(IC),
        gC = GF(IC.heading),
        yC = VF(cC, gC),
        kC = Math.tan(zC / 2),
        GC = kC * FC;
      let vC = 1;
      for (const pC of [-wC[0] / 2, wC[0] / 2])
        for (const CC of [-wC[1] / 2, wC[1] / 2])
          for (const FC of [-wC[2] / 2, wC[2] / 2]) {
            const zC = [pC, CC, FC],
              IC = WF(zC, cC);
            vC = Math.max(vC, Math.abs(WF(zC, gC)) / GC - IC, Math.abs(WF(zC, yC)) / kC - IC)
          }
      return {
        position: SF([CC.min[0] + wC[0] / 2, CC.min[1] + wC[1] / 2, CC.min[2] + wC[2] / 2], PF(cC, -vC * BC)),
        heading: IC.heading,
        pitch: IC.pitch
      }
    }

    function nF(CC, FC, zC) {
      const IC = 2 * Math.PI;
      return {
        ...CC,
        heading: ((CC.heading + FC) % IC + IC) % IC,
        pitch: Math.max(-dC, Math.min(dC, CC.pitch + zC))
      }
    }

    function MF(CC, FC, zC, IC) {
      return iF(CC, FC, {
        heading: CC.heading + zC * eC,
        pitch: Math.max(-dC, Math.min(dC, CC.pitch + IC * eC))
      })
    }

    function NF(CC, FC) {
      return iF(CC, FC, {
        heading: CC.heading + Math.PI,
        pitch: -CC.pitch
      })
    }

    function iF(CC, FC, zC) {
      const IC = JF(CC),
        wC = JF(zC),
        cC = SF(CC.position, PF(FC, -1)),
        gC = [0, 1, 2].reduce(((CC, FC) => SF(CC, PF(wC[FC], WF(cC, IC[FC])))), [0, 0, 0]);
      return {
        position: SF(FC, gC),
        heading: zC.heading,
        pitch: zC.pitch
      }
    }

    function tF(CC) {
      return PF(SF(CC.min, CC.max), .5)
    }

    function JF(CC) {
      const FC = kF(CC),
        zC = GF(CC.heading);
      return [FC, zC, VF(FC, zC)]
    }

    function fF(CC, FC) {
      const zC = SF(SF(PF([Math.sin(CC.heading), 0, Math.cos(CC.heading)], FC.forward), PF(GF(CC.heading), FC.right)), [0, FC.up, 0]);
      return {
        ...CC,
        position: SF(CC.position, zC)
      }
    }

    function UF(CC, FC, zC, IC) {
      let wC = 0,
        cC = 1 / 0;
      for (const pC of [0, 1, 2]) {
        if (0 === FC[pC]) {
          if (CC[pC] < 0 || CC[pC] > zC[pC]) return null;
          continue
        }
        const IC = (0 - CC[pC]) / FC[pC],
          gC = (zC[pC] - CC[pC]) / FC[pC];
        wC = Math.max(wC, Math.min(IC, gC)), cC = Math.min(cC, Math.max(IC, gC))
      }
      if (wC > cC) return null;
      const gC = [0, 1, 2].map((IC => Math.min(zC[IC] - 1, Math.max(0, Math.floor(CC[IC] + FC[IC] * wC))))),
        yC = [0, 1, 2].map((CC => Math.sign(FC[CC]))),
        kC = [0, 1, 2].map((zC => {
          if (0 === yC[zC]) return 1 / 0;
          return ((yC[zC] > 0 ? gC[zC] + 1 : gC[zC]) - CC[zC]) / FC[zC]
        })),
        GC = [0, 1, 2].map((CC => 0 === yC[CC] ? 1 / 0 : Math.abs(1 / FC[CC])));
      let vC = null;
      for (;;) {
        const CC = IC(gC[0], gC[1], gC[2]);
        if (CC >= 1) return gC;
        CC > 0 && (vC = [gC[0], gC[1], gC[2]]);
        const FC = kC[0] < kC[1] ? kC[0] < kC[2] ? 0 : 2 : kC[1] < kC[2] ? 1 : 2;
        if (kC[FC] > cC) return vC;
        if (gC[FC] += yC[FC], kC[FC] += GC[FC], gC[FC] < 0 || gC[FC] >= zC[FC]) return vC
      }
    }

    function SF(CC, FC) {
      return [CC[0] + FC[0], CC[1] + FC[1], CC[2] + FC[2]]
    }

    function PF(CC, FC) {
      return [CC[0] * FC, CC[1] * FC, CC[2] * FC]
    }

    function WF(CC, FC) {
      return CC[0] * FC[0] + CC[1] * FC[1] + CC[2] * FC[2]
    }

    function VF(CC, FC) {
      return [CC[1] * FC[2] - CC[2] * FC[1], CC[2] * FC[0] - CC[0] * FC[2], CC[0] * FC[1] - CC[1] * FC[0]]
    }
  },
  43134: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => GC,
      D: () => kC,
      H: () => vC,
      e: () => IC,
      i: () => wC,
      m: () => nC,
      n: () => pC,
      r: () => yC,
      u: () => NC,
      y: () => iC
    });
    const IC = Math.PI / 2 - .001,
      wC = .0066 * Math.PI / 180,
      cC = 2 * Math.PI,
      gC = 1e-9;

    function yC(CC, FC) {
      FC.heading = CC.heading, FC.pitch = CC.pitch
    }

    function kC(CC, FC) {
      const zC = FC - CC;
      return zC - cC * Math.floor((zC + Math.PI) / cC)
    }

    function GC(CC) {
      if (!Number.isFinite(CC)) return CC;
      const FC = CC - cC * Math.floor(CC / cC);
      return FC < cC ? FC : 0
    }

    function vC(CC, FC) {
      return CC + kC(CC, FC)
    }

    function pC(CC) {
      return Math.max(-IC, Math.min(IC, CC))
    }

    function nC(CC, FC, zC) {
      const IC = Math.cos(FC);
      return zC[0] = IC * Math.sin(CC), zC[1] = -Math.sin(FC), zC[2] = IC * Math.cos(CC), zC
    }

    function MC(CC, FC, zC, IC) {
      const wC = Math.sqrt(CC * CC + zC * zC);
      return wC < gC && Math.abs(FC) < gC || (wC >= gC && (IC.heading = Math.atan2(CC, zC)), IC.pitch = pC(Math.atan2(-FC, wC) + 0)), IC
    }

    function NC(CC, FC) {
      return MC(CC[0], CC[1], CC[2], FC)
    }

    function iC(CC, FC, zC) {
      return MC(FC[0] - CC[0], FC[1] - CC[1], FC[2] - CC[2], zC)
    }
  },
  44606: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC
    });
    var IC = zC(5071),
      wC = zC(5074);

    function cC() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function gC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cC;
      (0, wC.t)(IC.m.PointerLock, IC.n.Releasing, 0, 0, 0), CC()
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
export const id = 332;
export const ids = [332];
export const modules = {
  44057: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => UD
    });
    aD(10282);
    var cD = aD(70),
      mD = aD(44066),
      kD = aD(44345),
      TD = aD(44463),
      vD = aD(44493),
      nD = aD(44502),
      sD = aD(44580),
      ID = aD(44584),
      uD = aD(44593),
      yD = aD(44631),
      SD = (aD(44635), aD(715)),
      CD = aD(879),
      FD = aD(1522),
      jD = aD(25),
      VD = aD(6387),
      eD = aD(2012),
      bD = aD(1911),
      WD = aD(10278),
      wD = aD(10288),
      MD = aD(44643),
      AD = aD(43152),
      PD = aD(1435);
    const ND = 1.2,
      GD = .2,
      tD = new Set(["Escape", "KeyG"]),
      KD = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      HD = "ArrowUp",
      QD = new Set([...Object.keys(KD), HD, "ArrowDown"]),
      rD = 32,
      qD = 1,
      BD = 10,
      JD = "F4",
      RD = "Period",
      XD = Math.PI / 2 - .001,
      oD = Math.PI / 6,
      LD = Math.PI / 6,
      xD = 1.08,
      iD = [{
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
      zD = 24,
      fD = 7,
      lD = 4,
      hD = .01,
      YD = 4;

    function UD(DD) {
      let {
        heatmap: ED,
        scale: aD,
        fullyOpaqueFrom: qD,
        bounds: oD,
        fitBounds: LD,
        schematic: xD,
        controls: iD,
        onStepTime: zD,
        onShowAllTime: fD,
        onTogglePlaying: lD,
        getReadout: YD = null
      } = DD;
      const {
        t: UD
      } = (0, FD.H)(), {
        clientEscMenuOptions: kE
      } = (0, jD.n)(["clientEscMenuOptions"]), nE = (0, cD.useRef)(null), sE = (0, cD.useRef)(null), IE = (0, cD.useRef)(null), uE = (0, VD.b)(nE), [yE, SE] = (0, cD.useState)(!1), [CE, FE] = (0, cD.useState)(!1), [jE, VE] = (0, cD.useState)(!0), eE = (0, cD.useRef)(!1), [bE, WE] = (0, cD.useState)(!1), wE = CE || !jE && bE, [ME, AE] = (0, cD.useState)(!1), [PE, NE] = (0, cD.useState)(!0), [GE, tE] = (0, cD.useState)(null), KE = oD.min, [HE, QE] = (0, cD.useState)(KE);
      HE[0] === KE[0] && HE[1] === KE[1] && HE[2] === KE[2] || (QE(KE), null !== GE && tE({
        ...GE,
        position: TE(GE.position, TE(HE, vE(KE, -1)))
      }));
      const rE = (0, cD.useMemo)((() => function(DD) {
          return [DD.max[0] - DD.min[0] + 1, DD.max[1] - DD.min[1] + 1, DD.max[2] - DD.min[2] + 1]
        }(oD)), [oD]),
        qE = (0, cD.useMemo)((() => function(DD, ED) {
          const aD = [],
            cD = [];
          for (const [mD, kD] of Object.entries(DD.frequencies)) {
            const DD = Number(mD);
            for (const [mD, TD] of Object.entries(kD)) {
              const kD = Number(mD);
              for (const [mD, vD] of Object.entries(TD)) vD <= 0 || (aD.push(DD - ED[0], kD - ED[1], Number(mD) - ED[2]), cD.push(vD))
            }
          }
          return {
            positions: Int32Array.from(aD),
            values: Float64Array.from(cD),
            count: cD.length
          }
        }(ED, KE)), [ED, KE]),
        BE = ND * kE.cameraFOV / 100,
        JE = uE.height > 0 ? uE.width / uE.height : 1,
        RE = (0, cD.useMemo)((() => function(DD, ED) {
          return {
            min: [DD.min[0] - ED[0], DD.min[1] - ED[1], DD.min[2] - ED[2]],
            max: [DD.max[0] - ED[0] + 1, DD.max[1] - ED[1] + 1, DD.max[2] - ED[2] + 1]
          }
        }(LD, KE)), [LD, KE]),
        XE = aE(RE, JE, BE),
        oE = null !== GE && void 0 !== GE ? GE : XE,
        LE = (0, cD.useRef)({
          fittedView: XE,
          fieldOfView: BE,
          mouseSensitivity: kE.mouseSensitivity,
          canLock: jE
        });
      LE.current = {
        fittedView: XE,
        fieldOfView: BE,
        mouseSensitivity: kE.mouseSensitivity,
        canLock: jE
      };
      const xE = (0, cD.useMemo)((() => {
          if (!wE) return null;
          const DD = (DD, aD, cD) => {
              var mD, kD, TD;
              return null !== (mD = null === (kD = ED.frequencies[DD + KE[0]]) || void 0 === kD || null === (TD = kD[aD + KE[1]]) || void 0 === TD ? void 0 : TD[cD + KE[2]]) && void 0 !== mD ? mD : 0
            },
            cD = function(DD, ED, aD, cD) {
              let mD = 0,
                kD = 1 / 0;
              for (const uD of [0, 1, 2]) {
                if (0 === ED[uD]) {
                  if (DD[uD] < 0 || DD[uD] > aD[uD]) return null;
                  continue
                }
                const cD = (0 - DD[uD]) / ED[uD],
                  TD = (aD[uD] - DD[uD]) / ED[uD];
                mD = Math.max(mD, Math.min(cD, TD)), kD = Math.min(kD, Math.max(cD, TD))
              }
              if (mD > kD) return null;
              const TD = [0, 1, 2].map((cD => Math.min(aD[cD] - 1, Math.max(0, Math.floor(DD[cD] + ED[cD] * mD))))),
                vD = [0, 1, 2].map((DD => Math.sign(ED[DD]))),
                nD = [0, 1, 2].map((aD => {
                  if (0 === vD[aD]) return 1 / 0;
                  return ((vD[aD] > 0 ? TD[aD] + 1 : TD[aD]) - DD[aD]) / ED[aD]
                })),
                sD = [0, 1, 2].map((DD => 0 === vD[DD] ? 1 / 0 : Math.abs(1 / ED[DD])));
              let ID = null;
              for (;;) {
                const DD = cD(TD[0], TD[1], TD[2]);
                if (DD >= 1) return TD;
                DD > 0 && (ID = [TD[0], TD[1], TD[2]]);
                const ED = nD[0] < nD[1] ? nD[0] < nD[2] ? 0 : 2 : nD[1] < nD[2] ? 1 : 2;
                if (nD[ED] > kD) return ID;
                if (TD[ED] += vD[ED], nD[ED] += sD[ED], TD[ED] < 0 || TD[ED] >= aD[ED]) return ID
              }
            }(oE.position, DE(oE), rE, ((ED, cD, mD) => (0, WD.y)(DD(ED, cD, mD), aD, qD)));
          return null === cD ? null : {
            x: cD[0] + KE[0],
            y: cD[1] + KE[1],
            z: cD[2] + KE[2],
            value: DD(cD[0], cD[1], cD[2])
          }
        }), [wE, ED, KE, oE, rE, aD, qD]),
        {
          keyHandlers: iE
        } = (0, wD.e)({
          isEnabled: wE,
          claimedKeyCodes: QD,
          UH: DD => {
            tE((ED => function(DD, ED) {
              const aD = [Math.sin(DD.heading), 0, Math.cos(DD.heading)],
                cD = TE(TE(vE(aD, ED.forward), vE(EE(DD.heading), ED.right)), [0, ED.up, 0]);
              return {
                ...DD,
                position: TE(DD.position, cD)
              }
            }(null !== ED && void 0 !== ED ? ED : LE.current.fittedView, DD)))
          },
          onZoomChange: AE
        });
      (0, cD.useEffect)((() => {
        const DD = sE.current;
        if (!DD) return;
        let ED;
        try {
          ED = function(DD, ED) {
            const aD = new mD.c(DD, !0, {
                stencil: !1
              }, !0),
              cD = new kD.b(aD),
              [SD, CD, FD] = WD.U;
            cD.clearColor = new sD.g(SD / 255, CD / 255, FD / 255, 1);
            const jD = new TD.d("Heatmap3DCamera", ID.b.Zero(), cD);
            jD.fov = ED, jD.minZ = .05;
            const VD = new vD.e("Heatmap3DLight", new ID.b(.4, 1, -.6), cD);
            VD.diffuse = sD.e.White(), VD.groundColor = sD.e.Black(), VD.specular = sD.e.Black();
            const eD = new nD.b("Heatmap3DCellMaterial", cD);
            eD.diffuseColor = new sD.e(.4, .4, .4), eD.emissiveColor = new sD.e(.62, .62, .62), eD.specularColor = sD.e.Black();
            const bD = (0, uD.d)("Heatmap3DCells", {
              size: 1
            }, cD);
            bD.material = eD, bD.KJ = !1, bD.HJ = !0, bD.isVisible = !1;
            const wD = (0, uD.d)("Heatmap3DTranslucentCells", {
              size: 1
            }, cD);
            wD.material = eD, wD.hasVertexAlpha = !0, wD.KJ = !1, wD.HJ = !0, wD.isVisible = !1;
            const MD = new nD.b("Heatmap3DSchematicMaterial", cD);
            MD.diffuseColor = new sD.e(.6, .6, .6), MD.emissiveColor = new sD.e(.4, .4, .4), MD.specularColor = sD.e.Black();
            const AD = (0, uD.d)("Heatmap3DSchematicBlocks", {
              size: 1
            }, cD);
            AD.material = MD, AD.KJ = !1, AD.HJ = !0, AD.isVisible = !1;
            const PD = (0, yD.d)("Heatmap3DTarget", {
              lines: dD([-.52, -.52, -.52], [.52, .52, .52])
            }, cD);
            return PD.color = new sD.e(.06, .14, .23), PD.renderingGroupId = 1, PD.KJ = !1, PD.isVisible = !1, {
              engine: aD,
              Ny: cD,
              camera: jD,
              cells: bD,
              translucentCells: wD,
              translucent: {
                lK: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: AD,
              targetOutline: PD,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: ED,
              needsRender: !0
            }
          }(DD, LE.current.fieldOfView)
        } catch (aD) {
          return console.error("Failed to start the 3D heatmap", aD), void SE(!0)
        }
        return IE.current = ED, ED.engine.runRenderLoop((() => {
          const DD = ED.camera;
          DD.fov !== ED.targetFieldOfView && (DD.fov += (ED.targetFieldOfView - DD.fov) * (DD.fov > ED.targetFieldOfView ? .3 : .2), Math.abs(ED.targetFieldOfView - DD.fov) < 5e-4 && (DD.fov = ED.targetFieldOfView), ED.needsRender = !0), ED.needsRender && (ED.Ny.render(), ED.needsRender = !ED.Ny.isReady() || !ED.engine.areAllEffectsReady())
        })), () => {
          IE.current = null, ED.engine.dispose()
        }
      }), []), (0, cD.useEffect)((() => {
        const DD = sE.current;
        if (!DD) return;
        const ED = () => {
            eE.current = !1, FE(document.pointerLockElement === DD)
          },
          aD = () => {
            eE.current && (eE.current = !1, VE(!1))
          },
          cD = ED => {
            const aD = !LE.current.canLock && document.activeElement === DD && 0 !== (1 & ED.buttons);
            if (document.pointerLockElement !== DD && !aD) return;
            const cD = LE.current.mouseSensitivity * AD.h;
            tE((DD => function(DD, ED, aD) {
              const cD = 2 * Math.PI;
              return {
                ...DD,
                heading: ((DD.heading + ED) % cD + cD) % cD,
                pitch: Math.max(-XD, Math.min(XD, DD.pitch + aD))
              }
            }(null !== DD && void 0 !== DD ? DD : LE.current.fittedView, ED.movementX * cD, ED.movementY * cD)))
          };
        return document.addEventListener("pointerlockchange", ED), document.addEventListener("pointerlockerror", aD), document.addEventListener("pointermove", cD), () => {
          document.removeEventListener("pointerlockchange", ED), document.removeEventListener("pointerlockerror", aD), document.removeEventListener("pointermove", cD), document.pointerLockElement === DD && (0, MD.b)()
        }
      }), []), (0, cD.useEffect)((() => {
        const DD = IE.current;
        null !== DD && 0 !== uE.width && 0 !== uE.height && (DD.engine.resize(), DD.needsRender = !0)
      }), [uE.width, uE.height]), (0, cD.useEffect)((() => {
        const DD = IE.current;
        null !== DD && (DD.targetFieldOfView = BE * (ME ? GD : 1))
      }), [BE, ME]), (0, cD.useEffect)((() => {
        const DD = IE.current;
        null !== DD && function(DD, ED, aD, cD) {
          const mD = [],
            kD = [],
            TD = [],
            vD = [];
          for (let nD = 0; nD < ED.count; nD++) {
            const DD = ED.values[nD],
              sD = (0, WD.y)(DD, aD, cD);
            if (sD <= 0) continue;
            const [ID, uD, yD] = (0, WD.n)((0, WD.L)(DD, aD)), SD = sD >= 1;
            (SD ? mD : TD).push(ED.positions[3 * nD] + .5, ED.positions[3 * nD + 1] + .5, ED.positions[3 * nD + 2] + .5), (SD ? kD : vD).push(ID / 255, uD / 255, yD / 255, sD)
          }
          ZD(DD.cells, Float32Array.from(mD), Float32Array.from(kD), kD.length / 4), DD.translucent = {
            lK: Float32Array.from(TD),
            colours: Float32Array.from(vD),
            count: vD.length / 4
          }, DD.translucentSortedFrom = null, OD(DD), DD.needsRender = !0
        }(DD, qE, aD, qD)
      }), [qE, aD, qD]), (0, cD.useEffect)((() => {
        const DD = IE.current;
        null !== DD && function(DD, ED) {
          DD.chunkGridOrigin = ED, DD.chunkGridCentre = null, gD(DD)
        }(DD, oD.min)
      }), [oD]), (0, cD.useEffect)((() => {
        const DD = IE.current;
        null !== DD && function(DD, ED, aD) {
          const cD = [],
            mD = [];
          if (null !== ED) {
            const {
              positions: DD,
              colours: kD,
              count: TD
            } = ED.surface;
            for (let ED = 0; ED < TD; ED++) {
              const TD = [DD[3 * ED], DD[3 * ED + 1], DD[3 * ED + 2]];
              [0, 1, 2].every((DD => TD[DD] >= aD.min[DD] - rD && TD[DD] <= aD.max[DD] + rD)) && (cD.push(TD[0] - aD.min[0] + .5, TD[1] - aD.min[1] + .5, TD[2] - aD.min[2] + .5), mD.push(kD[3 * ED] / 255, kD[3 * ED + 1] / 255, kD[3 * ED + 2] / 255, 1))
            }
          }
          ZD(DD.schematicBlocks, Float32Array.from(cD), Float32Array.from(mD), mD.length / 4), DD.needsRender = !0
        }(DD, xD, oD)
      }), [xD, oD]), (0, cD.useEffect)((() => {
        const DD = IE.current;
        null !== DD && null !== DD.chunkGrid && (DD.chunkGrid.isVisible = PE, DD.needsRender = !0)
      }), [PE, oD]), (0, cD.useEffect)((() => {
        const DD = IE.current;
        null !== DD && function(DD, ED, aD) {
          const {
            camera: cD
          } = DD;
          cD.position.set(ED.position[0], ED.position[1], ED.position[2]), cD.rotation.set(ED.pitch, ED.heading, 0);
          const mD = (BD + 1) * CD.f.Sy * Math.sqrt(3);
          cD.maxZ = Math.max(mD, Math.hypot(...TE(ED.position, vE(mE({
            min: [0, 0, 0],
            max: aD
          }), -1))) + 2 * Math.hypot(...aD)), gD(DD), OD(DD), DD.needsRender = !0
        }(DD, oE, rE)
      }), [oE, rE]), (0, cD.useEffect)((() => {
        const DD = IE.current;
        null !== DD && (DD.targetOutline.isVisible = null !== xE, null !== xE && DD.targetOutline.position.set(xE.x - KE[0] + .5, xE.y - KE[1] + .5, xE.z - KE[2] + .5), DD.needsRender = !0)
      }), [xE, KE]);
      return (0, PD.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: nE,
        children: [(0, PD.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          "data-click-sound": "off",
          ref: sE,
          style: {
            width: `${uE.width}px`,
            height: `${uE.height}px`
          },
          tabIndex: 0,
          "aria-label": UD("3D heatmap"),
          onClick: () => {
            const DD = sE.current;
            if (null === DD) return;
            if (DD.focus({
                preventScroll: !0
              }), CE || !jE) return;
            const ED = DD.requestPointerLock();
            ED instanceof Promise ? ED.catch((DD => {
              DD instanceof DOMException && ("WrongDocumentError" === DD.name || "NotSupportedError" === DD.name) && VE(!1)
            })) : eE.current = !0
          },
          ...iE,
          onKeyDown: DD => {
            if (wE && tD.has(DD.code)) return DD.preventDefault(), void(() => {
              const DD = sE.current;
              null !== DD && document.pointerLockElement === DD ? (0, MD.b)() : null === DD || void 0 === DD || DD.blur()
            })();
            const ED = KD[DD.code];
            return wE && void 0 !== ED ? (DD.preventDefault(), void zD(ED)) : wE && (0, wD.d)("replayPlayPause", DD.code) && !(0, wD.d)("Zoom", DD.code) ? (DD.preventDefault(), void(DD.repeat || lD())) : wE && DD.code === HD ? (DD.preventDefault(), void fD()) : wE && DD.code === RD ? (DD.preventDefault(), void tE(null)) : wE && DD.code === JD ? (DD.preventDefault(), void NE((DD => !DD))) : void iE.onKeyDown(DD)
          },
          onFocus: () => {
            WE(!0)
          },
          onBlur: () => {
            WE(!1), iE.onBlur()
          }
        }), yE && (0, PD.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: UD("3D view isn't available in this browser.")
        }), wE && (0, PD.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, PD.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: oE.position.map(((DD, ED) => (DD + KE[ED]).toFixed(2))).join(" ")
        }), PE && (0, PD.jsx)(pD, {
          heading: oE.heading,
          pitch: oE.pitch,
          onViewFrom: DD => {
            const ED = vE(DD, -1),
              aD = 0 === ED[1] ? {
                heading: Math.atan2(ED[0], ED[2]),
                pitch: 0
              } : {
                heading: oE.heading,
                pitch: ED[1] < 0 ? XD : -XD
              };
            tE(aE(RE, JE, BE, aD))
          },
          onTurn: (DD, ED) => {
            tE((aD => function(DD, ED, aD, cD) {
              return cE(DD, ED, {
                heading: DD.heading + aD * hD,
                pitch: Math.max(-XD, Math.min(XD, DD.pitch + cD * hD))
              })
            }(null !== aD && void 0 !== aD ? aD : LE.current.fittedView, mE(RE), DD, ED)))
          },
          onFlip: () => {
            tE((DD => function(DD, ED) {
              return cE(DD, ED, {
                heading: DD.heading + Math.PI,
                pitch: -DD.pitch
              })
            }(null !== DD && void 0 !== DD ? DD : LE.current.fittedView, mE(RE))))
          }
        }), null !== xE && (0, PD.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === YD ? UD("studio:heatmapBlockReadout", {
            x: xE.x,
            y: xE.y,
            z: xE.z,
            count: (0, SD.I)(xE.value)
          }) : YD(xE.x, xE.y, xE.z, xE.value)
        }), (0, PD.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [iD, (0, PD.jsx)(eD.Y, {
            active: null === GE,
            onClick: () => {
              tE(null)
            },
            children: (0, PD.jsx)(bD.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function pD(DD) {
      let {
        heading: ED,
        pitch: aD,
        onViewFrom: mD,
        onTurn: kD,
        onFlip: TD
      } = DD;
      const {
        t: vD
      } = (0, FD.H)(), nD = (0, cD.useRef)(null), sD = DE({
        heading: ED,
        pitch: aD
      }), ID = EE(ED), uD = sE(sD, ID), yD = zD + fD + 2, SD = iD.flatMap((DD => [1, -1].map((ED => {
        const aD = vE(DD.direction, ED);
        return {
          ...DD,
          sign: ED,
          direction: aD,
          endX: yD + nE(aD, ID) * zD,
          endY: yD - nE(aD, uD) * zD,
          depth: nE(aD, sD)
        }
      })))).sort(((DD, ED) => ED.depth - DD.depth));
      return (0, PD.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * yD,
        height: 2 * yD,
        "aria-hidden": !0,
        onPointerDown: DD => {
          var ED, aD;
          DD.currentTarget.setPointerCapture(DD.pointerId);
          const cD = DD.target,
            mD = cD.getAttribute("data-end");
          nD.current = {
            pointerId: DD.pointerId,
            x: DD.clientX,
            y: DD.clientY,
            travel: 0,
            side: null === mD ? null : null !== (ED = null === (aD = SD[Number(mD)]) || void 0 === aD ? void 0 : aD.direction) && void 0 !== ED ? ED : null,
            isOnMiddle: cD.hasAttribute("data-middle")
          }
        },
        onPointerMove: DD => {
          const ED = nD.current;
          if (null === ED || ED.pointerId !== DD.pointerId) return;
          const aD = DD.clientX - ED.x,
            cD = DD.clientY - ED.y;
          ED.x = DD.clientX, ED.y = DD.clientY, ED.travel += Math.abs(aD) + Math.abs(cD), ED.travel >= YD && kD(aD, cD)
        },
        onPointerUp: DD => {
          const ED = nD.current;
          nD.current = null, null === ED || ED.pointerId !== DD.pointerId || ED.travel >= YD || (null !== ED.side ? mD(ED.side) : ED.isOnMiddle && TD())
        },
        onPointerCancel: () => {
          nD.current = null
        },
        children: [SD.map(((DD, ED) => {
          const aD = DD.sign > 0;
          return (0, PD.jsxs)("g", {
            children: [(0, PD.jsx)("line", {
              x1: yD,
              y1: yD,
              x2: DD.endX,
              y2: DD.endY,
              stroke: DD.colour,
              strokeOpacity: aD ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, PD.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": ED,
              cx: DD.endX,
              cy: DD.endY,
              r: aD ? fD : fD - 1,
              fill: DD.colour,
              fillOpacity: aD ? 1 : .3,
              stroke: DD.colour,
              strokeWidth: aD ? 0 : 1.5,
              children: (0, PD.jsx)("title", {
                children: `${vD("View from")} ${aD?"+":"\u2212"}${DD.name}`
              })
            }), aD && (0, PD.jsx)("text", {
              pointerEvents: "none",
              x: DD.endX,
              y: DD.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: DD.name
            })]
          }, `${aD?"+":"-"}${DD.name}`)
        })), (0, PD.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: yD,
          cy: yD,
          r: lD,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, PD.jsx)("title", {
            children: vD("View from the opposite side")
          })
        })]
      })
    }

    function gD(DD) {
      var ED, aD, cD;
      const {
        chunkGridOrigin: mD,
        camera: kD
      } = DD;
      if (null === mD) return;
      const TD = [kD.position.x, kD.position.y, kD.position.z],
        vD = [0, 2].map((DD => Math.floor((TD[DD] + mD[DD]) / CD.f.Sy))),
        nD = DD.chunkGridCentre;
      if (null !== nD && nD.every(((DD, ED) => DD === vD[ED]))) return;
      const uD = null === (ED = null === (aD = DD.chunkGrid) || void 0 === aD ? void 0 : aD.isVisible) || void 0 === ED || ED;
      null === (cD = DD.chunkGrid) || void 0 === cD || cD.dispose();
      const [SD, FD] = [0, 2].map(((DD, ED) => {
        const aD = [];
        for (let cD = vD[ED] - BD; cD <= vD[ED] + BD + 1; cD++) aD.push(cD * CD.f.Sy - mD[DD]);
        return aD
      })), jD = -mD[1], VD = [];
      for (const sD of FD) VD.push([new ID.b(SD[0], jD, sD), new ID.b(SD[SD.length - 1], jD, sD)]);
      for (const sD of SD) VD.push([new ID.b(sD, jD, FD[0]), new ID.b(sD, jD, FD[FD.length - 1])]);
      const eD = (0, yD.d)("Heatmap3DChunkGrid", {
        lines: VD
      }, DD.Ny);
      eD.color = new sD.e(.45, .6, .78), eD.KJ = !1, eD.isVisible = uD, DD.chunkGrid = eD, DD.chunkGridCentre = vD, DD.needsRender = !0
    }

    function ZD(DD, ED, aD, cD) {
      DD.QJ("matrix", function(DD, ED) {
        const aD = new Float32Array(16 * ED);
        for (let cD = 0; cD < ED; cD++) {
          const ED = 16 * cD;
          aD[ED] = 1, aD[ED + 5] = 1, aD[ED + 10] = 1, aD[ED + 12] = DD[3 * cD], aD[ED + 13] = DD[3 * cD + 1], aD[ED + 14] = DD[3 * cD + 2], aD[ED + 15] = 1
        }
        return aD
      }(ED, cD), 16, !0), DD.QJ("color", aD, 4, !0), DD.isVisible = cD > 0
    }

    function OD(DD) {
      const {
        camera: ED,
        translucent: aD
      } = DD, cD = [ED.position.x, ED.position.y, ED.position.z], mD = DD.translucentSortedFrom;
      if (null !== mD && Math.hypot(cD[0] - mD[0], cD[1] - mD[1], cD[2] - mD[2]) < qD) return;
      DD.translucentSortedFrom = cD;
      const kD = new Float64Array(aD.count),
        TD = new Uint32Array(aD.count);
      for (let sD = 0; sD < aD.count; sD++) {
        const DD = aD.lK[3 * sD] - cD[0],
          ED = aD.lK[3 * sD + 1] - cD[1],
          mD = aD.lK[3 * sD + 2] - cD[2];
        kD[sD] = DD * DD + ED * ED + mD * mD, TD[sD] = sD
      }
      TD.sort(((DD, ED) => kD[ED] - kD[DD]));
      const vD = new Float32Array(3 * aD.count),
        nD = new Float32Array(4 * aD.count);
      TD.forEach(((DD, ED) => {
        vD.set(aD.lK.subarray(3 * DD, 3 * DD + 3), 3 * ED), nD.set(aD.colours.subarray(4 * DD, 4 * DD + 4), 4 * ED)
      })), ZD(DD.translucentCells, vD, nD, aD.count), DD.needsRender = !0
    }

    function dD(DD, ED) {
      const aD = (aD, cD, mD) => new ID.b(0 === aD ? DD[0] : ED[0], 0 === cD ? DD[1] : ED[1], 0 === mD ? DD[2] : ED[2]),
        cD = [];
      for (const mD of [0, 1])
        for (const DD of [0, 1]) cD.push([aD(0, mD, DD), aD(1, mD, DD)], [aD(mD, 0, DD), aD(mD, 1, DD)], [aD(mD, DD, 0), aD(mD, DD, 1)]);
      return cD
    }

    function DE(DD) {
      return [Math.sin(DD.heading) * Math.cos(DD.pitch), -Math.sin(DD.pitch), Math.cos(DD.heading) * Math.cos(DD.pitch)]
    }

    function EE(DD) {
      return [Math.cos(DD), 0, -Math.sin(DD)]
    }

    function aE(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: oD,
        pitch: LD
      };
      const mD = [DD.max[0] - DD.min[0], DD.max[1] - DD.min[1], DD.max[2] - DD.min[2]],
        kD = DE(cD),
        TD = EE(cD.heading),
        vD = sE(kD, TD),
        nD = Math.tan(aD / 2),
        sD = nD * ED;
      let ID = 1;
      for (const uD of [-mD[0] / 2, mD[0] / 2])
        for (const DD of [-mD[1] / 2, mD[1] / 2])
          for (const ED of [-mD[2] / 2, mD[2] / 2]) {
            const aD = [uD, DD, ED],
              cD = nE(aD, kD);
            ID = Math.max(ID, Math.abs(nE(aD, TD)) / sD - cD, Math.abs(nE(aD, vD)) / nD - cD)
          }
      return {
        position: TE([DD.min[0] + mD[0] / 2, DD.min[1] + mD[1] / 2, DD.min[2] + mD[2] / 2], vE(kD, -ID * xD)),
        heading: cD.heading,
        pitch: cD.pitch
      }
    }

    function cE(DD, ED, aD) {
      const cD = kE(DD),
        mD = kE(aD),
        kD = TE(DD.position, vE(ED, -1)),
        TD = [0, 1, 2].reduce(((DD, ED) => TE(DD, vE(mD[ED], nE(kD, cD[ED])))), [0, 0, 0]);
      return {
        position: TE(ED, TD),
        heading: aD.heading,
        pitch: aD.pitch
      }
    }

    function mE(DD) {
      return vE(TE(DD.min, DD.max), .5)
    }

    function kE(DD) {
      const ED = DE(DD),
        aD = EE(DD.heading);
      return [ED, aD, sE(ED, aD)]
    }

    function TE(DD, ED) {
      return [DD[0] + ED[0], DD[1] + ED[1], DD[2] + ED[2]]
    }

    function vE(DD, ED) {
      return [DD[0] * ED, DD[1] * ED, DD[2] * ED]
    }

    function nE(DD, ED) {
      return DD[0] * ED[0] + DD[1] * ED[1] + DD[2] * ED[2]
    }

    function sE(DD, ED) {
      return [DD[1] * ED[2] - DD[2] * ED[1], DD[2] * ED[0] - DD[0] * ED[2], DD[0] * ED[1] - DD[1] * ED[0]]
    }
  },
  43152: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => nD,
      B: () => ID,
      d: () => cD,
      h: () => mD,
      i: () => yD,
      k: () => uD,
      o: () => vD,
      r: () => CD,
      v: () => FD,
      w: () => sD
    });
    const cD = Math.PI / 2 - .001,
      mD = .0066 * Math.PI / 180,
      kD = 2 * Math.PI,
      TD = 1e-9;

    function vD(DD, ED) {
      ED.heading = DD.heading, ED.pitch = DD.pitch
    }

    function nD(DD, ED) {
      const aD = ED - DD;
      return aD - kD * Math.floor((aD + Math.PI) / kD)
    }

    function sD(DD) {
      if (!Number.isFinite(DD)) return DD;
      const ED = DD - kD * Math.floor(DD / kD);
      return ED < kD ? ED : 0
    }

    function ID(DD, ED) {
      return DD + nD(DD, ED)
    }

    function uD(DD) {
      return Math.max(-cD, Math.min(cD, DD))
    }

    function yD(DD, ED, aD) {
      const cD = Math.cos(ED);
      return aD[0] = cD * Math.sin(DD), aD[1] = -Math.sin(ED), aD[2] = cD * Math.cos(DD), aD
    }

    function SD(DD, ED, aD, cD) {
      const mD = Math.sqrt(DD * DD + aD * aD);
      return mD < TD && Math.abs(ED) < TD || (mD >= TD && (cD.heading = Math.atan2(DD, aD)), cD.pitch = uD(Math.atan2(-ED, mD) + 0)), cD
    }

    function CD(DD, ED) {
      return SD(DD[0], DD[1], DD[2], ED)
    }

    function FD(DD, ED, aD) {
      return SD(ED[0] - DD[0], ED[1] - DD[1], ED[2] - DD[2], aD)
    }
  },
  44643: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(4936),
      mD = aD(4945);

    function kD() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function TD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kD;
      (0, mD.u)(cD.g.PointerLock, cD.i.Releasing, 0, 0, 0), DD()
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
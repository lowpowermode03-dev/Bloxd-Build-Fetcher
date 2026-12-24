export const id = 327;
export const ids = [327];
export const modules = {
  43244: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => wi
    });
    Ui(9793);
    var ei = Ui(80),
      Ri = Ui(43251),
      Wi = Ui(43536),
      mi = Ui(43660),
      li = Ui(43691),
      Gi = Ui(43693),
      Ii = Ui(43758),
      vi = Ui(43763),
      Si = Ui(43771),
      Pi = Ui(43801),
      Di = (Ui(43805), Ui(764)),
      Zi = Ui(914),
      Xi = Ui(1470),
      Qi = Ui(22),
      zi = Ui(6035),
      Yi = Ui(1939),
      di = Ui(1845),
      si = Ui(9789),
      Oi = Ui(9799),
      ti = Ui(43814),
      Ti = Ui(42378),
      qi = Ui(1366);
    const gi = 1.2,
      ri = .2,
      ki = new Set(["Escape", "KeyG"]),
      ji = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      ni = "ArrowUp",
      Vi = new Set([...Object.keys(ji), ni, "ArrowDown"]),
      Hi = 32,
      Ei = 1,
      fi = 10,
      Ni = "F4",
      yi = "Period",
      Ki = Math.PI / 2 - .001,
      ci = Math.PI / 6,
      oi = Math.PI / 6,
      Fi = 1.08,
      xi = [{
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
      ai = 24,
      Ai = 7,
      Mi = 4,
      bi = .01,
      Ji = 4;

    function wi(ii) {
      let {
        heatmap: ui,
        scale: Ui,
        fullyOpaqueFrom: Ei,
        bounds: ci,
        fitBounds: oi,
        schematic: Fi,
        controls: xi,
        onStepTime: ai,
        onShowAllTime: Ai,
        onTogglePlaying: Mi,
        getReadout: Ji = null
      } = ii;
      const {
        t: wi
      } = (0, Xi.H)(), {
        clientEscMenuOptions: lu
      } = (0, Qi.j)(["clientEscMenuOptions"]), vu = (0, ei.useRef)(null), Su = (0, ei.useRef)(null), Pu = (0, ei.useRef)(null), Du = (0, zi.b)(vu), [Zu, Xu] = (0, ei.useState)(!1), [Qu, zu] = (0, ei.useState)(!1), [Yu, du] = (0, ei.useState)(!0), su = (0, ei.useRef)(!1), [Ou, tu] = (0, ei.useState)(!1), Tu = Qu || !Yu && Ou, [qu, hu] = (0, ei.useState)(!1), [gu, ru] = (0, ei.useState)(!0), [ku, ju] = (0, ei.useState)(null), nu = ci.min, [Vu, Hu] = (0, ei.useState)(nu);
      Vu[0] === nu[0] && Vu[1] === nu[1] && Vu[2] === nu[2] || (Hu(nu), null !== ku && ju({
        ...ku,
        position: Gu(ku.position, Gu(Vu, Iu(nu, -1)))
      }));
      const Eu = (0, ei.useMemo)((() => function(ii) {
          return [ii.max[0] - ii.min[0] + 1, ii.max[1] - ii.min[1] + 1, ii.max[2] - ii.min[2] + 1]
        }(ci)), [ci]),
        fu = (0, ei.useMemo)((() => function(ii, ui) {
          const Ui = [],
            ei = [];
          for (const [Ri, Wi] of Object.entries(ii.frequencies)) {
            const ii = Number(Ri);
            for (const [Ri, mi] of Object.entries(Wi)) {
              const Wi = Number(Ri);
              for (const [Ri, li] of Object.entries(mi)) li <= 0 || (Ui.push(ii - ui[0], Wi - ui[1], Number(Ri) - ui[2]), ei.push(li))
            }
          }
          return {
            positions: Int32Array.from(Ui),
            values: Float64Array.from(ei),
            count: ei.length
          }
        }(ui, nu)), [ui, nu]),
        Nu = gi * lu.cameraFOV / 100,
        yu = Du.height > 0 ? Du.width / Du.height : 1,
        Ku = (0, ei.useMemo)((() => function(ii, ui) {
          return {
            min: [ii.min[0] - ui[0], ii.min[1] - ui[1], ii.min[2] - ui[2]],
            max: [ii.max[0] - ui[0] + 1, ii.max[1] - ui[1] + 1, ii.max[2] - ui[2] + 1]
          }
        }(oi, nu)), [oi, nu]),
        cu = Ru(Ku, yu, Nu),
        ou = null !== ku && void 0 !== ku ? ku : cu,
        Fu = (0, ei.useRef)({
          fittedView: cu,
          fieldOfView: Nu,
          mouseSensitivity: lu.mouseSensitivity,
          canLock: Yu
        });
      Fu.current = {
        fittedView: cu,
        fieldOfView: Nu,
        mouseSensitivity: lu.mouseSensitivity,
        canLock: Yu
      };
      const xu = (0, ei.useMemo)((() => {
          if (!Tu) return null;
          const ii = (ii, Ui, ei) => {
              var Ri, Wi, mi;
              return null !== (Ri = null === (Wi = ui.frequencies[ii + nu[0]]) || void 0 === Wi || null === (mi = Wi[Ui + nu[1]]) || void 0 === mi ? void 0 : mi[ei + nu[2]]) && void 0 !== Ri ? Ri : 0
            },
            ei = function(ii, ui, Ui, ei) {
              let Ri = 0,
                Wi = 1 / 0;
              for (const Si of [0, 1, 2]) {
                if (0 === ui[Si]) {
                  if (ii[Si] < 0 || ii[Si] > Ui[Si]) return null;
                  continue
                }
                const ei = (0 - ii[Si]) / ui[Si],
                  mi = (Ui[Si] - ii[Si]) / ui[Si];
                Ri = Math.max(Ri, Math.min(ei, mi)), Wi = Math.min(Wi, Math.max(ei, mi))
              }
              if (Ri > Wi) return null;
              const mi = [0, 1, 2].map((ei => Math.min(Ui[ei] - 1, Math.max(0, Math.floor(ii[ei] + ui[ei] * Ri))))),
                li = [0, 1, 2].map((ii => Math.sign(ui[ii]))),
                Gi = [0, 1, 2].map((Ui => {
                  if (0 === li[Ui]) return 1 / 0;
                  return ((li[Ui] > 0 ? mi[Ui] + 1 : mi[Ui]) - ii[Ui]) / ui[Ui]
                })),
                Ii = [0, 1, 2].map((ii => 0 === li[ii] ? 1 / 0 : Math.abs(1 / ui[ii])));
              let vi = null;
              for (;;) {
                const ii = ei(mi[0], mi[1], mi[2]);
                if (ii >= 1) return mi;
                ii > 0 && (vi = [mi[0], mi[1], mi[2]]);
                const ui = Gi[0] < Gi[1] ? Gi[0] < Gi[2] ? 0 : 2 : Gi[1] < Gi[2] ? 1 : 2;
                if (Gi[ui] > Wi) return vi;
                if (mi[ui] += li[ui], Gi[ui] += Ii[ui], mi[ui] < 0 || mi[ui] >= Ui[ui]) return vi
              }
            }(ou.position, Uu(ou), Eu, ((ui, ei, Ri) => (0, si.w)(ii(ui, ei, Ri), Ui, Ei)));
          return null === ei ? null : {
            x: ei[0] + nu[0],
            y: ei[1] + nu[1],
            z: ei[2] + nu[2],
            value: ii(ei[0], ei[1], ei[2])
          }
        }), [Tu, ui, nu, ou, Eu, Ui, Ei]),
        {
          keyHandlers: au
        } = (0, Oi.e)({
          isEnabled: Tu,
          claimedKeyCodes: Vi,
          pN: ii => {
            ju((ui => function(ii, ui) {
              const Ui = [Math.sin(ii.heading), 0, Math.cos(ii.heading)],
                ei = Gu(Gu(Iu(Ui, ui.forward), Iu(eu(ii.heading), ui.right)), [0, ui.up, 0]);
              return {
                ...ii,
                position: Gu(ii.position, ei)
              }
            }(null !== ui && void 0 !== ui ? ui : Fu.current.fittedView, ii)))
          },
          onZoomChange: hu
        });
      (0, ei.useEffect)((() => {
        const ii = Su.current;
        if (!ii) return;
        let ui;
        try {
          ui = function(ii, ui) {
            const Ui = new Ri.c(ii, !0, {
                stencil: !1
              }, !0),
              ei = new Wi.c(Ui),
              [Di, Zi, Xi] = si.O;
            ei.clearColor = new Ii.e(Di / 255, Zi / 255, Xi / 255, 1);
            const Qi = new mi.e("Heatmap3DCamera", vi.c.Zero(), ei);
            Qi.fov = ui, Qi.minZ = .05;
            const zi = new li.c("Heatmap3DLight", new vi.c(.4, 1, -.6), ei);
            zi.diffuse = Ii.b.White(), zi.groundColor = Ii.b.Black(), zi.specular = Ii.b.Black();
            const Yi = new Gi.c("Heatmap3DCellMaterial", ei);
            Yi.diffuseColor = new Ii.b(.4, .4, .4), Yi.emissiveColor = new Ii.b(.62, .62, .62), Yi.specularColor = Ii.b.Black();
            const di = (0, Si.d)("Heatmap3DCells", {
              size: 1
            }, ei);
            di.material = Yi, di.GK = !1, di.zK = !0, di.isVisible = !1;
            const Oi = (0, Si.d)("Heatmap3DTranslucentCells", {
              size: 1
            }, ei);
            Oi.material = Yi, Oi.hasVertexAlpha = !0, Oi.GK = !1, Oi.zK = !0, Oi.isVisible = !1;
            const ti = new Gi.c("Heatmap3DSchematicMaterial", ei);
            ti.diffuseColor = new Ii.b(.6, .6, .6), ti.emissiveColor = new Ii.b(.4, .4, .4), ti.specularColor = Ii.b.Black();
            const Ti = (0, Si.d)("Heatmap3DSchematicBlocks", {
              size: 1
            }, ei);
            Ti.material = ti, Ti.GK = !1, Ti.zK = !0, Ti.isVisible = !1;
            const qi = (0, Pi.c)("Heatmap3DTarget", {
              lines: uu([-.52, -.52, -.52], [.52, .52, .52])
            }, ei);
            return qi.color = new Ii.b(.06, .14, .23), qi.renderingGroupId = 1, qi.GK = !1, qi.isVisible = !1, {
              engine: Ui,
              OR: ei,
              camera: Qi,
              cells: di,
              translucentCells: Oi,
              translucent: {
                qE: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Ti,
              targetOutline: qi,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: ui,
              needsRender: !0
            }
          }(ii, Fu.current.fieldOfView)
        } catch (Ui) {
          return console.error("Failed to start the 3D heatmap", Ui), void Xu(!0)
        }
        return Pu.current = ui, ui.engine.runRenderLoop((() => {
          const ii = ui.camera;
          ii.fov !== ui.targetFieldOfView && (ii.fov += (ui.targetFieldOfView - ii.fov) * (ii.fov > ui.targetFieldOfView ? .3 : .2), Math.abs(ui.targetFieldOfView - ii.fov) < 5e-4 && (ii.fov = ui.targetFieldOfView), ui.needsRender = !0), ui.needsRender && (ui.OR.render(), ui.needsRender = !ui.OR.isReady() || !ui.engine.areAllEffectsReady())
        })), () => {
          Pu.current = null, ui.engine.dispose()
        }
      }), []), (0, ei.useEffect)((() => {
        const ii = Su.current;
        if (!ii) return;
        const ui = () => {
            su.current = !1, zu(document.pointerLockElement === ii)
          },
          Ui = () => {
            su.current && (su.current = !1, du(!1))
          },
          ei = ui => {
            const Ui = !Fu.current.canLock && document.activeElement === ii && 0 !== (1 & ui.buttons);
            if (document.pointerLockElement !== ii && !Ui) return;
            const ei = Fu.current.mouseSensitivity * Ti.f;
            ju((ii => function(ii, ui, Ui) {
              const ei = 2 * Math.PI;
              return {
                ...ii,
                heading: ((ii.heading + ui) % ei + ei) % ei,
                pitch: Math.max(-Ki, Math.min(Ki, ii.pitch + Ui))
              }
            }(null !== ii && void 0 !== ii ? ii : Fu.current.fittedView, ui.movementX * ei, ui.movementY * ei)))
          };
        return document.addEventListener("pointerlockchange", ui), document.addEventListener("pointerlockerror", Ui), document.addEventListener("pointermove", ei), () => {
          document.removeEventListener("pointerlockchange", ui), document.removeEventListener("pointerlockerror", Ui), document.removeEventListener("pointermove", ei), document.pointerLockElement === ii && (0, ti.c)()
        }
      }), []), (0, ei.useEffect)((() => {
        const ii = Pu.current;
        null !== ii && 0 !== Du.width && 0 !== Du.height && (ii.engine.resize(), ii.needsRender = !0)
      }), [Du.width, Du.height]), (0, ei.useEffect)((() => {
        const ii = Pu.current;
        null !== ii && (ii.targetFieldOfView = Nu * (qu ? ri : 1))
      }), [Nu, qu]), (0, ei.useEffect)((() => {
        const ii = Pu.current;
        null !== ii && function(ii, ui, Ui, ei) {
          const Ri = [],
            Wi = [],
            mi = [],
            li = [];
          for (let Gi = 0; Gi < ui.count; Gi++) {
            const ii = ui.values[Gi],
              Ii = (0, si.w)(ii, Ui, ei);
            if (Ii <= 0) continue;
            const [vi, Si, Pi] = (0, si.o)((0, si.F)(ii, Ui)), Di = Ii >= 1;
            (Di ? Ri : mi).push(ui.positions[3 * Gi] + .5, ui.positions[3 * Gi + 1] + .5, ui.positions[3 * Gi + 2] + .5), (Di ? Wi : li).push(vi / 255, Si / 255, Pi / 255, Ii)
          }
          Ci(ii.cells, Float32Array.from(Ri), Float32Array.from(Wi), Wi.length / 4), ii.translucent = {
            qE: Float32Array.from(mi),
            colours: Float32Array.from(li),
            count: li.length / 4
          }, ii.translucentSortedFrom = null, iu(ii), ii.needsRender = !0
        }(ii, fu, Ui, Ei)
      }), [fu, Ui, Ei]), (0, ei.useEffect)((() => {
        const ii = Pu.current;
        null !== ii && function(ii, ui) {
          ii.chunkGridOrigin = ui, ii.chunkGridCentre = null, Li(ii)
        }(ii, ci.min)
      }), [ci]), (0, ei.useEffect)((() => {
        const ii = Pu.current;
        null !== ii && function(ii, ui, Ui) {
          const ei = [],
            Ri = [];
          if (null !== ui) {
            const {
              positions: ii,
              colours: Wi,
              count: mi
            } = ui.surface;
            for (let ui = 0; ui < mi; ui++) {
              const mi = [ii[3 * ui], ii[3 * ui + 1], ii[3 * ui + 2]];
              [0, 1, 2].every((ii => mi[ii] >= Ui.min[ii] - Hi && mi[ii] <= Ui.max[ii] + Hi)) && (ei.push(mi[0] - Ui.min[0] + .5, mi[1] - Ui.min[1] + .5, mi[2] - Ui.min[2] + .5), Ri.push(Wi[3 * ui] / 255, Wi[3 * ui + 1] / 255, Wi[3 * ui + 2] / 255, 1))
            }
          }
          Ci(ii.schematicBlocks, Float32Array.from(ei), Float32Array.from(Ri), Ri.length / 4), ii.needsRender = !0
        }(ii, Fi, ci)
      }), [Fi, ci]), (0, ei.useEffect)((() => {
        const ii = Pu.current;
        null !== ii && null !== ii.chunkGrid && (ii.chunkGrid.isVisible = gu, ii.needsRender = !0)
      }), [gu, ci]), (0, ei.useEffect)((() => {
        const ii = Pu.current;
        null !== ii && function(ii, ui, Ui) {
          const {
            camera: ei
          } = ii;
          ei.position.set(ui.position[0], ui.position[1], ui.position[2]), ei.rotation.set(ui.pitch, ui.heading, 0);
          const Ri = (fi + 1) * Zi.e.HS * Math.sqrt(3);
          ei.maxZ = Math.max(Ri, Math.hypot(...Gu(ui.position, Iu(mu({
            min: [0, 0, 0],
            max: Ui
          }), -1))) + 2 * Math.hypot(...Ui)), Li(ii), iu(ii), ii.needsRender = !0
        }(ii, ou, Eu)
      }), [ou, Eu]), (0, ei.useEffect)((() => {
        const ii = Pu.current;
        null !== ii && (ii.targetOutline.isVisible = null !== xu, null !== xu && ii.targetOutline.position.set(xu.x - nu[0] + .5, xu.y - nu[1] + .5, xu.z - nu[2] + .5), ii.needsRender = !0)
      }), [xu, nu]);
      return (0, qi.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: vu,
        children: [(0, qi.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Su,
          style: {
            width: `${Du.width}px`,
            height: `${Du.height}px`
          },
          tabIndex: 0,
          "aria-label": wi("3D heatmap"),
          onClick: () => {
            const ii = Su.current;
            if (null === ii) return;
            if (ii.focus({
                preventScroll: !0
              }), Qu || !Yu) return;
            const ui = ii.requestPointerLock();
            ui instanceof Promise ? ui.catch((ii => {
              ii instanceof DOMException && ("WrongDocumentError" === ii.name || "NotSupportedError" === ii.name) && du(!1)
            })) : su.current = !0
          },
          ...au,
          onKeyDown: ii => {
            if (Tu && ki.has(ii.code)) return ii.preventDefault(), void(() => {
              const ii = Su.current;
              null !== ii && document.pointerLockElement === ii ? (0, ti.c)() : null === ii || void 0 === ii || ii.blur()
            })();
            const ui = ji[ii.code];
            return Tu && void 0 !== ui ? (ii.preventDefault(), void ai(ui)) : Tu && (0, Oi.d)("replayPlayPause", ii.code) && !(0, Oi.d)("Zoom", ii.code) ? (ii.preventDefault(), void(ii.repeat || Mi())) : Tu && ii.code === ni ? (ii.preventDefault(), void Ai()) : Tu && ii.code === yi ? (ii.preventDefault(), void ju(null)) : Tu && ii.code === Ni ? (ii.preventDefault(), void ru((ii => !ii))) : void au.onKeyDown(ii)
          },
          onFocus: () => {
            tu(!0)
          },
          onBlur: () => {
            tu(!1), au.onBlur()
          }
        }), Zu && (0, qi.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: wi("3D view isn't available in this browser.")
        }), Tu && (0, qi.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, qi.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: ou.position.map(((ii, ui) => (ii + nu[ui]).toFixed(2))).join(" ")
        }), gu && (0, qi.jsx)(Bi, {
          heading: ou.heading,
          pitch: ou.pitch,
          onViewFrom: ii => {
            const ui = Iu(ii, -1),
              Ui = 0 === ui[1] ? {
                heading: Math.atan2(ui[0], ui[2]),
                pitch: 0
              } : {
                heading: ou.heading,
                pitch: ui[1] < 0 ? Ki : -Ki
              };
            ju(Ru(Ku, yu, Nu, Ui))
          },
          onTurn: (ii, ui) => {
            ju((Ui => function(ii, ui, Ui, ei) {
              return Wu(ii, ui, {
                heading: ii.heading + Ui * bi,
                pitch: Math.max(-Ki, Math.min(Ki, ii.pitch + ei * bi))
              })
            }(null !== Ui && void 0 !== Ui ? Ui : Fu.current.fittedView, mu(Ku), ii, ui)))
          },
          onFlip: () => {
            ju((ii => function(ii, ui) {
              return Wu(ii, ui, {
                heading: ii.heading + Math.PI,
                pitch: -ii.pitch
              })
            }(null !== ii && void 0 !== ii ? ii : Fu.current.fittedView, mu(Ku))))
          }
        }), null !== xu && (0, qi.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Ji ? wi("studio:heatmapBlockReadout", {
            x: xu.x,
            y: xu.y,
            z: xu.z,
            count: (0, Di.Q)(xu.value)
          }) : Ji(xu.x, xu.y, xu.z, xu.value)
        }), (0, qi.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [xi, (0, qi.jsx)(Yi.U, {
            active: null === ku,
            onClick: () => {
              ju(null)
            },
            children: (0, qi.jsx)(di.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Bi(ii) {
      let {
        heading: ui,
        pitch: Ui,
        onViewFrom: Ri,
        onTurn: Wi,
        onFlip: mi
      } = ii;
      const {
        t: li
      } = (0, Xi.H)(), Gi = (0, ei.useRef)(null), Ii = Uu({
        heading: ui,
        pitch: Ui
      }), vi = eu(ui), Si = Su(Ii, vi), Pi = ai + Ai + 2, Di = xi.flatMap((ii => [1, -1].map((ui => {
        const Ui = Iu(ii.direction, ui);
        return {
          ...ii,
          sign: ui,
          direction: Ui,
          endX: Pi + vu(Ui, vi) * ai,
          endY: Pi - vu(Ui, Si) * ai,
          depth: vu(Ui, Ii)
        }
      })))).sort(((ii, ui) => ui.depth - ii.depth));
      return (0, qi.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * Pi,
        height: 2 * Pi,
        "aria-hidden": !0,
        onPointerDown: ii => {
          var ui, Ui;
          ii.currentTarget.setPointerCapture(ii.pointerId);
          const ei = ii.target,
            Ri = ei.getAttribute("data-end");
          Gi.current = {
            pointerId: ii.pointerId,
            x: ii.clientX,
            y: ii.clientY,
            travel: 0,
            side: null === Ri ? null : null !== (ui = null === (Ui = Di[Number(Ri)]) || void 0 === Ui ? void 0 : Ui.direction) && void 0 !== ui ? ui : null,
            isOnMiddle: ei.hasAttribute("data-middle")
          }
        },
        onPointerMove: ii => {
          const ui = Gi.current;
          if (null === ui || ui.pointerId !== ii.pointerId) return;
          const Ui = ii.clientX - ui.x,
            ei = ii.clientY - ui.y;
          ui.x = ii.clientX, ui.y = ii.clientY, ui.travel += Math.abs(Ui) + Math.abs(ei), ui.travel >= Ji && Wi(Ui, ei)
        },
        onPointerUp: ii => {
          const ui = Gi.current;
          Gi.current = null, null === ui || ui.pointerId !== ii.pointerId || ui.travel >= Ji || (null !== ui.side ? Ri(ui.side) : ui.isOnMiddle && mi())
        },
        onPointerCancel: () => {
          Gi.current = null
        },
        children: [Di.map(((ii, ui) => {
          const Ui = ii.sign > 0;
          return (0, qi.jsxs)("g", {
            children: [(0, qi.jsx)("line", {
              x1: Pi,
              y1: Pi,
              x2: ii.endX,
              y2: ii.endY,
              stroke: ii.colour,
              strokeOpacity: Ui ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, qi.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": ui,
              cx: ii.endX,
              cy: ii.endY,
              r: Ui ? Ai : Ai - 1,
              fill: ii.colour,
              fillOpacity: Ui ? 1 : .3,
              stroke: ii.colour,
              strokeWidth: Ui ? 0 : 1.5,
              children: (0, qi.jsx)("title", {
                children: `${li("View from")} ${Ui?"+":"\u2212"}${ii.name}`
              })
            }), Ui && (0, qi.jsx)("text", {
              pointerEvents: "none",
              x: ii.endX,
              y: ii.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: ii.name
            })]
          }, `${Ui?"+":"-"}${ii.name}`)
        })), (0, qi.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: Pi,
          cy: Pi,
          r: Mi,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, qi.jsx)("title", {
            children: li("View from the opposite side")
          })
        })]
      })
    }

    function Li(ii) {
      var ui, Ui, ei;
      const {
        chunkGridOrigin: Ri,
        camera: Wi
      } = ii;
      if (null === Ri) return;
      const mi = [Wi.position.x, Wi.position.y, Wi.position.z],
        li = [0, 2].map((ii => Math.floor((mi[ii] + Ri[ii]) / Zi.e.HS))),
        Gi = ii.chunkGridCentre;
      if (null !== Gi && Gi.every(((ii, ui) => ii === li[ui]))) return;
      const Si = null === (ui = null === (Ui = ii.chunkGrid) || void 0 === Ui ? void 0 : Ui.isVisible) || void 0 === ui || ui;
      null === (ei = ii.chunkGrid) || void 0 === ei || ei.dispose();
      const [Di, Xi] = [0, 2].map(((ii, ui) => {
        const Ui = [];
        for (let ei = li[ui] - fi; ei <= li[ui] + fi + 1; ei++) Ui.push(ei * Zi.e.HS - Ri[ii]);
        return Ui
      })), Qi = -Ri[1], zi = [];
      for (const Ii of Xi) zi.push([new vi.c(Di[0], Qi, Ii), new vi.c(Di[Di.length - 1], Qi, Ii)]);
      for (const Ii of Di) zi.push([new vi.c(Ii, Qi, Xi[0]), new vi.c(Ii, Qi, Xi[Xi.length - 1])]);
      const Yi = (0, Pi.c)("Heatmap3DChunkGrid", {
        lines: zi
      }, ii.OR);
      Yi.color = new Ii.b(.45, .6, .78), Yi.GK = !1, Yi.isVisible = Si, ii.chunkGrid = Yi, ii.chunkGridCentre = li, ii.needsRender = !0
    }

    function Ci(ii, ui, Ui, ei) {
      ii.YK("matrix", function(ii, ui) {
        const Ui = new Float32Array(16 * ui);
        for (let ei = 0; ei < ui; ei++) {
          const ui = 16 * ei;
          Ui[ui] = 1, Ui[ui + 5] = 1, Ui[ui + 10] = 1, Ui[ui + 12] = ii[3 * ei], Ui[ui + 13] = ii[3 * ei + 1], Ui[ui + 14] = ii[3 * ei + 2], Ui[ui + 15] = 1
        }
        return Ui
      }(ui, ei), 16, !0), ii.YK("color", Ui, 4, !0), ii.isVisible = ei > 0
    }

    function iu(ii) {
      const {
        camera: ui,
        translucent: Ui
      } = ii, ei = [ui.position.x, ui.position.y, ui.position.z], Ri = ii.translucentSortedFrom;
      if (null !== Ri && Math.hypot(ei[0] - Ri[0], ei[1] - Ri[1], ei[2] - Ri[2]) < Ei) return;
      ii.translucentSortedFrom = ei;
      const Wi = new Float64Array(Ui.count),
        mi = new Uint32Array(Ui.count);
      for (let Ii = 0; Ii < Ui.count; Ii++) {
        const ii = Ui.qE[3 * Ii] - ei[0],
          ui = Ui.qE[3 * Ii + 1] - ei[1],
          Ri = Ui.qE[3 * Ii + 2] - ei[2];
        Wi[Ii] = ii * ii + ui * ui + Ri * Ri, mi[Ii] = Ii
      }
      mi.sort(((ii, ui) => Wi[ui] - Wi[ii]));
      const li = new Float32Array(3 * Ui.count),
        Gi = new Float32Array(4 * Ui.count);
      mi.forEach(((ii, ui) => {
        li.set(Ui.qE.subarray(3 * ii, 3 * ii + 3), 3 * ui), Gi.set(Ui.colours.subarray(4 * ii, 4 * ii + 4), 4 * ui)
      })), Ci(ii.translucentCells, li, Gi, Ui.count), ii.needsRender = !0
    }

    function uu(ii, ui) {
      const Ui = (Ui, ei, Ri) => new vi.c(0 === Ui ? ii[0] : ui[0], 0 === ei ? ii[1] : ui[1], 0 === Ri ? ii[2] : ui[2]),
        ei = [];
      for (const Ri of [0, 1])
        for (const ii of [0, 1]) ei.push([Ui(0, Ri, ii), Ui(1, Ri, ii)], [Ui(Ri, 0, ii), Ui(Ri, 1, ii)], [Ui(Ri, ii, 0), Ui(Ri, ii, 1)]);
      return ei
    }

    function Uu(ii) {
      return [Math.sin(ii.heading) * Math.cos(ii.pitch), -Math.sin(ii.pitch), Math.cos(ii.heading) * Math.cos(ii.pitch)]
    }

    function eu(ii) {
      return [Math.cos(ii), 0, -Math.sin(ii)]
    }

    function Ru(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: ci,
        pitch: oi
      };
      const Ri = [ii.max[0] - ii.min[0], ii.max[1] - ii.min[1], ii.max[2] - ii.min[2]],
        Wi = Uu(ei),
        mi = eu(ei.heading),
        li = Su(Wi, mi),
        Gi = Math.tan(Ui / 2),
        Ii = Gi * ui;
      let vi = 1;
      for (const Si of [-Ri[0] / 2, Ri[0] / 2])
        for (const ii of [-Ri[1] / 2, Ri[1] / 2])
          for (const ui of [-Ri[2] / 2, Ri[2] / 2]) {
            const Ui = [Si, ii, ui],
              ei = vu(Ui, Wi);
            vi = Math.max(vi, Math.abs(vu(Ui, mi)) / Ii - ei, Math.abs(vu(Ui, li)) / Gi - ei)
          }
      return {
        position: Gu([ii.min[0] + Ri[0] / 2, ii.min[1] + Ri[1] / 2, ii.min[2] + Ri[2] / 2], Iu(Wi, -vi * Fi)),
        heading: ei.heading,
        pitch: ei.pitch
      }
    }

    function Wu(ii, ui, Ui) {
      const ei = lu(ii),
        Ri = lu(Ui),
        Wi = Gu(ii.position, Iu(ui, -1)),
        mi = [0, 1, 2].reduce(((ii, ui) => Gu(ii, Iu(Ri[ui], vu(Wi, ei[ui])))), [0, 0, 0]);
      return {
        position: Gu(ui, mi),
        heading: Ui.heading,
        pitch: Ui.pitch
      }
    }

    function mu(ii) {
      return Iu(Gu(ii.min, ii.max), .5)
    }

    function lu(ii) {
      const ui = Uu(ii),
        Ui = eu(ii.heading);
      return [ui, Ui, Su(ui, Ui)]
    }

    function Gu(ii, ui) {
      return [ii[0] + ui[0], ii[1] + ui[1], ii[2] + ui[2]]
    }

    function Iu(ii, ui) {
      return [ii[0] * ui, ii[1] * ui, ii[2] * ui]
    }

    function vu(ii, ui) {
      return ii[0] * ui[0] + ii[1] * ui[1] + ii[2] * ui[2]
    }

    function Su(ii, ui) {
      return [ii[1] * ui[2] - ii[2] * ui[1], ii[2] * ui[0] - ii[0] * ui[2], ii[0] * ui[1] - ii[1] * ui[0]]
    }
  },
  42378: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => vi,
      c: () => ei,
      f: () => Ri,
      j: () => Pi,
      n: () => Si,
      q: () => li,
      u: () => Zi,
      w: () => Xi,
      x: () => Ii,
      y: () => Gi
    });
    const ei = Math.PI / 2 - .001,
      Ri = .0066 * Math.PI / 180,
      Wi = 2 * Math.PI,
      mi = 1e-9;

    function li(ii, ui) {
      ui.heading = ii.heading, ui.pitch = ii.pitch
    }

    function Gi(ii, ui) {
      const Ui = ui - ii;
      return Ui - Wi * Math.floor((Ui + Math.PI) / Wi)
    }

    function Ii(ii) {
      if (!Number.isFinite(ii)) return ii;
      const ui = ii - Wi * Math.floor(ii / Wi);
      return ui < Wi ? ui : 0
    }

    function vi(ii, ui) {
      return ii + Gi(ii, ui)
    }

    function Si(ii) {
      return Math.max(-ei, Math.min(ei, ii))
    }

    function Pi(ii, ui, Ui) {
      const ei = Math.cos(ui);
      return Ui[0] = ei * Math.sin(ii), Ui[1] = -Math.sin(ui), Ui[2] = ei * Math.cos(ii), Ui
    }

    function Di(ii, ui, Ui, ei) {
      const Ri = Math.sqrt(ii * ii + Ui * Ui);
      return Ri < mi && Math.abs(ui) < mi || (Ri >= mi && (ei.heading = Math.atan2(ii, Ui)), ei.pitch = Si(Math.atan2(-ui, Ri) + 0)), ei
    }

    function Zi(ii, ui) {
      return Di(ii[0], ii[1], ii[2], ui)
    }

    function Xi(ii, ui, Ui) {
      return Di(ui[0] - ii[0], ui[1] - ii[1], ui[2] - ii[2], Ui)
    }
  },
  43814: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(4500),
      Ri = Ui(4506);

    function Wi() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function mi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wi;
      (0, Ri.p)(ei.g.PointerLock, ei.j.Releasing, 0, 0, 0), ii()
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
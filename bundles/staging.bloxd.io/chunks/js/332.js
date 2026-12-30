export const id = 332;
export const ids = [332];
export const modules = {
  43723: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => zm
    });
    Qm(10177);
    var am = Qm(54),
      Xm = Qm(43725),
      Om = Qm(43992),
      nm = Qm(44108),
      gm = Qm(44136),
      Ym = Qm(44144),
      cm = Qm(44214),
      Km = Qm(44216),
      ym = Qm(44222),
      em = Qm(44261),
      Fm = (Qm(44266), Qm(715)),
      bm = Qm(898),
      Vm = Qm(1469),
      Dm = Qm(16),
      um = Qm(6397),
      Pm = Qm(1934),
      tm = Qm(1835),
      Jm = Qm(10169),
      Am = Qm(10184),
      Zm = Qm(44272),
      km = Qm(42797),
      om = Qm(1375);
    const Sm = 1.2,
      Tm = .2,
      rm = new Set(["Escape", "KeyG"]),
      dm = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      sm = "ArrowUp",
      Gm = new Set([...Object.keys(dm), sm, "ArrowDown"]),
      fm = 32,
      hm = 1,
      Um = 10,
      Nm = "F4",
      wm = "Period",
      Im = Math.PI / 2 - .001,
      Em = Math.PI / 6,
      Bm = Math.PI / 6,
      pm = 1.08,
      lm = [{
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
      Mm = 24,
      im = 7,
      Wm = 4,
      jm = .01,
      qm = 4;

    function zm(mm) {
      let {
        heatmap: xm,
        scale: Qm,
        fullyOpaqueFrom: hm,
        bounds: Em,
        fitBounds: Bm,
        schematic: pm,
        controls: lm,
        onStepTime: Mm,
        onShowAllTime: im,
        onTogglePlaying: Wm,
        getReadout: qm = null
      } = mm;
      const {
        t: zm
      } = (0, Vm.A)(), {
        clientEscMenuOptions: nx
      } = (0, Dm.s)(["clientEscMenuOptions"]), vx = (0, am.useRef)(null), cx = (0, am.useRef)(null), Kx = (0, am.useRef)(null), yx = (0, um.d)(vx), [ex, Fx] = (0, am.useState)(!1), [bx, Vx] = (0, am.useState)(!1), [Dx, ux] = (0, am.useState)(!0), Px = (0, am.useRef)(!1), [tx, Jx] = (0, am.useState)(!1), Ax = bx || !Dx && tx, [Zx, kx] = (0, am.useState)(!1), [ox, Sx] = (0, am.useState)(!0), [Tx, rx] = (0, am.useState)(null), dx = Em.min, [sx, Gx] = (0, am.useState)(dx);
      sx[0] === dx[0] && sx[1] === dx[1] && sx[2] === dx[2] || (Gx(dx), null !== Tx && rx({
        ...Tx,
        position: gx(Tx.position, gx(sx, Yx(dx, -1)))
      }));
      const fx = (0, am.useMemo)((() => function(mm) {
          return [mm.max[0] - mm.min[0] + 1, mm.max[1] - mm.min[1] + 1, mm.max[2] - mm.min[2] + 1]
        }(Em)), [Em]),
        hx = (0, am.useMemo)((() => function(mm, xm) {
          const Qm = [],
            am = [];
          for (const [Xm, Om] of Object.entries(mm.frequencies)) {
            const mm = Number(Xm);
            for (const [Xm, nm] of Object.entries(Om)) {
              const Om = Number(Xm);
              for (const [Xm, gm] of Object.entries(nm)) gm <= 0 || (Qm.push(mm - xm[0], Om - xm[1], Number(Xm) - xm[2]), am.push(gm))
            }
          }
          return {
            positions: Int32Array.from(Qm),
            values: Float64Array.from(am),
            count: am.length
          }
        }(xm, dx)), [xm, dx]),
        Ux = Sm * nx.cameraFOV / 100,
        Nx = yx.height > 0 ? yx.width / yx.height : 1,
        wx = (0, am.useMemo)((() => function(mm, xm) {
          return {
            min: [mm.min[0] - xm[0], mm.min[1] - xm[1], mm.min[2] - xm[2]],
            max: [mm.max[0] - xm[0] + 1, mm.max[1] - xm[1] + 1, mm.max[2] - xm[2] + 1]
          }
        }(Bm, dx)), [Bm, dx]),
        Ix = ax(wx, Nx, Ux),
        Ex = null !== Tx && void 0 !== Tx ? Tx : Ix,
        Bx = (0, am.useRef)({
          fittedView: Ix,
          fieldOfView: Ux,
          mouseSensitivity: nx.mouseSensitivity,
          canLock: Dx
        });
      Bx.current = {
        fittedView: Ix,
        fieldOfView: Ux,
        mouseSensitivity: nx.mouseSensitivity,
        canLock: Dx
      };
      const px = (0, am.useMemo)((() => {
          if (!Ax) return null;
          const mm = (mm, Qm, am) => {
              var Xm, Om, nm;
              return null !== (Xm = null === (Om = xm.frequencies[mm + dx[0]]) || void 0 === Om || null === (nm = Om[Qm + dx[1]]) || void 0 === nm ? void 0 : nm[am + dx[2]]) && void 0 !== Xm ? Xm : 0
            },
            am = function(mm, xm, Qm, am) {
              let Xm = 0,
                Om = 1 / 0;
              for (const ym of [0, 1, 2]) {
                if (0 === xm[ym]) {
                  if (mm[ym] < 0 || mm[ym] > Qm[ym]) return null;
                  continue
                }
                const am = (0 - mm[ym]) / xm[ym],
                  nm = (Qm[ym] - mm[ym]) / xm[ym];
                Xm = Math.max(Xm, Math.min(am, nm)), Om = Math.min(Om, Math.max(am, nm))
              }
              if (Xm > Om) return null;
              const nm = [0, 1, 2].map((am => Math.min(Qm[am] - 1, Math.max(0, Math.floor(mm[am] + xm[am] * Xm))))),
                gm = [0, 1, 2].map((mm => Math.sign(xm[mm]))),
                Ym = [0, 1, 2].map((Qm => {
                  if (0 === gm[Qm]) return 1 / 0;
                  return ((gm[Qm] > 0 ? nm[Qm] + 1 : nm[Qm]) - mm[Qm]) / xm[Qm]
                })),
                cm = [0, 1, 2].map((mm => 0 === gm[mm] ? 1 / 0 : Math.abs(1 / xm[mm])));
              let Km = null;
              for (;;) {
                const mm = am(nm[0], nm[1], nm[2]);
                if (mm >= 1) return nm;
                mm > 0 && (Km = [nm[0], nm[1], nm[2]]);
                const xm = Ym[0] < Ym[1] ? Ym[0] < Ym[2] ? 0 : 2 : Ym[1] < Ym[2] ? 1 : 2;
                if (Ym[xm] > Om) return Km;
                if (nm[xm] += gm[xm], Ym[xm] += cm[xm], nm[xm] < 0 || nm[xm] >= Qm[xm]) return Km
              }
            }(Ex.position, xx(Ex), fx, ((xm, am, Xm) => (0, Jm.t)(mm(xm, am, Xm), Qm, hm)));
          return null === am ? null : {
            x: am[0] + dx[0],
            y: am[1] + dx[1],
            z: am[2] + dx[2],
            value: mm(am[0], am[1], am[2])
          }
        }), [Ax, xm, dx, Ex, fx, Qm, hm]),
        {
          keyHandlers: lx
        } = (0, Am.h)({
          isEnabled: Ax,
          claimedKeyCodes: Gm,
          IU: mm => {
            rx((xm => function(mm, xm) {
              const Qm = [Math.sin(mm.heading), 0, Math.cos(mm.heading)],
                am = gx(gx(Yx(Qm, xm.forward), Yx(Qx(mm.heading), xm.right)), [0, xm.up, 0]);
              return {
                ...mm,
                position: gx(mm.position, am)
              }
            }(null !== xm && void 0 !== xm ? xm : Bx.current.fittedView, mm)))
          },
          onZoomChange: kx
        });
      (0, am.useEffect)((() => {
        const mm = cx.current;
        if (!mm) return;
        let xm;
        try {
          xm = function(mm, xm) {
            const Qm = new Xm.b(mm, !0, {
                stencil: !1
              }, !0),
              am = new Om.e(Qm),
              [Fm, bm, Vm] = Jm.G;
            am.clearColor = new cm.f(Fm / 255, bm / 255, Vm / 255, 1);
            const Dm = new nm.d("Heatmap3DCamera", Km.c.Zero(), am);
            Dm.fov = xm, Dm.minZ = .05;
            const um = new gm.c("Heatmap3DLight", new Km.c(.4, 1, -.6), am);
            um.diffuse = cm.e.White(), um.groundColor = cm.e.Black(), um.specular = cm.e.Black();
            const Pm = new Ym.c("Heatmap3DCellMaterial", am);
            Pm.diffuseColor = new cm.e(.4, .4, .4), Pm.emissiveColor = new cm.e(.62, .62, .62), Pm.specularColor = cm.e.Black();
            const tm = (0, ym.c)("Heatmap3DCells", {
              size: 1
            }, am);
            tm.material = Pm, tm.mw = !1, tm.Jw = !0, tm.isVisible = !1;
            const Am = (0, ym.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, am);
            Am.material = Pm, Am.hasVertexAlpha = !0, Am.mw = !1, Am.Jw = !0, Am.isVisible = !1;
            const Zm = new Ym.c("Heatmap3DSchematicMaterial", am);
            Zm.diffuseColor = new cm.e(.6, .6, .6), Zm.emissiveColor = new cm.e(.4, .4, .4), Zm.specularColor = cm.e.Black();
            const km = (0, ym.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, am);
            km.material = Zm, km.mw = !1, km.Jw = !0, km.isVisible = !1;
            const om = (0, em.b)("Heatmap3DTarget", {
              lines: mx([-.52, -.52, -.52], [.52, .52, .52])
            }, am);
            return om.color = new cm.e(.06, .14, .23), om.renderingGroupId = 1, om.mw = !1, om.isVisible = !1, {
              engine: Qm,
              xx: am,
              camera: Dm,
              cells: tm,
              translucentCells: Am,
              translucent: {
                wG: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: km,
              targetOutline: om,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: xm,
              needsRender: !0
            }
          }(mm, Bx.current.fieldOfView)
        } catch (Qm) {
          return console.error("Failed to start the 3D heatmap", Qm), void Fx(!0)
        }
        return Kx.current = xm, xm.engine.runRenderLoop((() => {
          const mm = xm.camera;
          mm.fov !== xm.targetFieldOfView && (mm.fov += (xm.targetFieldOfView - mm.fov) * (mm.fov > xm.targetFieldOfView ? .3 : .2), Math.abs(xm.targetFieldOfView - mm.fov) < 5e-4 && (mm.fov = xm.targetFieldOfView), xm.needsRender = !0), xm.needsRender && (xm.xx.render(), xm.needsRender = !xm.xx.isReady() || !xm.engine.areAllEffectsReady())
        })), () => {
          Kx.current = null, xm.engine.dispose()
        }
      }), []), (0, am.useEffect)((() => {
        const mm = cx.current;
        if (!mm) return;
        const xm = () => {
            Px.current = !1, Vx(document.pointerLockElement === mm)
          },
          Qm = () => {
            Px.current && (Px.current = !1, ux(!1))
          },
          am = xm => {
            const Qm = !Bx.current.canLock && document.activeElement === mm && 0 !== (1 & xm.buttons);
            if (document.pointerLockElement !== mm && !Qm) return;
            const am = Bx.current.mouseSensitivity * km.f;
            rx((mm => function(mm, xm, Qm) {
              const am = 2 * Math.PI;
              return {
                ...mm,
                heading: ((mm.heading + xm) % am + am) % am,
                pitch: Math.max(-Im, Math.min(Im, mm.pitch + Qm))
              }
            }(null !== mm && void 0 !== mm ? mm : Bx.current.fittedView, xm.movementX * am, xm.movementY * am)))
          };
        return document.addEventListener("pointerlockchange", xm), document.addEventListener("pointerlockerror", Qm), document.addEventListener("pointermove", am), () => {
          document.removeEventListener("pointerlockchange", xm), document.removeEventListener("pointerlockerror", Qm), document.removeEventListener("pointermove", am), document.pointerLockElement === mm && (0, Zm.b)()
        }
      }), []), (0, am.useEffect)((() => {
        const mm = Kx.current;
        null !== mm && 0 !== yx.width && 0 !== yx.height && (mm.engine.resize(), mm.needsRender = !0)
      }), [yx.width, yx.height]), (0, am.useEffect)((() => {
        const mm = Kx.current;
        null !== mm && (mm.targetFieldOfView = Ux * (Zx ? Tm : 1))
      }), [Ux, Zx]), (0, am.useEffect)((() => {
        const mm = Kx.current;
        null !== mm && function(mm, xm, Qm, am) {
          const Xm = [],
            Om = [],
            nm = [],
            gm = [];
          for (let Ym = 0; Ym < xm.count; Ym++) {
            const mm = xm.values[Ym],
              cm = (0, Jm.t)(mm, Qm, am);
            if (cm <= 0) continue;
            const [Km, ym, em] = (0, Jm.l)((0, Jm.z)(mm, Qm)), Fm = cm >= 1;
            (Fm ? Xm : nm).push(xm.positions[3 * Ym] + .5, xm.positions[3 * Ym + 1] + .5, xm.positions[3 * Ym + 2] + .5), (Fm ? Om : gm).push(Km / 255, ym / 255, em / 255, cm)
          }
          Rm(mm.cells, Float32Array.from(Xm), Float32Array.from(Om), Om.length / 4), mm.translucent = {
            wG: Float32Array.from(nm),
            colours: Float32Array.from(gm),
            count: gm.length / 4
          }, mm.translucentSortedFrom = null, Hm(mm), mm.needsRender = !0
        }(mm, hx, Qm, hm)
      }), [hx, Qm, hm]), (0, am.useEffect)((() => {
        const mm = Kx.current;
        null !== mm && function(mm, xm) {
          mm.chunkGridOrigin = xm, mm.chunkGridCentre = null, Cm(mm)
        }(mm, Em.min)
      }), [Em]), (0, am.useEffect)((() => {
        const mm = Kx.current;
        null !== mm && function(mm, xm, Qm) {
          const am = [],
            Xm = [];
          if (null !== xm) {
            const {
              positions: mm,
              colours: Om,
              count: nm
            } = xm.surface;
            for (let xm = 0; xm < nm; xm++) {
              const nm = [mm[3 * xm], mm[3 * xm + 1], mm[3 * xm + 2]];
              [0, 1, 2].every((mm => nm[mm] >= Qm.min[mm] - fm && nm[mm] <= Qm.max[mm] + fm)) && (am.push(nm[0] - Qm.min[0] + .5, nm[1] - Qm.min[1] + .5, nm[2] - Qm.min[2] + .5), Xm.push(Om[3 * xm] / 255, Om[3 * xm + 1] / 255, Om[3 * xm + 2] / 255, 1))
            }
          }
          Rm(mm.schematicBlocks, Float32Array.from(am), Float32Array.from(Xm), Xm.length / 4), mm.needsRender = !0
        }(mm, pm, Em)
      }), [pm, Em]), (0, am.useEffect)((() => {
        const mm = Kx.current;
        null !== mm && null !== mm.chunkGrid && (mm.chunkGrid.isVisible = ox, mm.needsRender = !0)
      }), [ox, Em]), (0, am.useEffect)((() => {
        const mm = Kx.current;
        null !== mm && function(mm, xm, Qm) {
          const {
            camera: am
          } = mm;
          am.position.set(xm.position[0], xm.position[1], xm.position[2]), am.rotation.set(xm.pitch, xm.heading, 0);
          const Xm = (Um + 1) * bm.g.vy * Math.sqrt(3);
          am.maxZ = Math.max(Xm, Math.hypot(...gx(xm.position, Yx(Ox({
            min: [0, 0, 0],
            max: Qm
          }), -1))) + 2 * Math.hypot(...Qm)), Cm(mm), Hm(mm), mm.needsRender = !0
        }(mm, Ex, fx)
      }), [Ex, fx]), (0, am.useEffect)((() => {
        const mm = Kx.current;
        null !== mm && (mm.targetOutline.isVisible = null !== px, null !== px && mm.targetOutline.position.set(px.x - dx[0] + .5, px.y - dx[1] + .5, px.z - dx[2] + .5), mm.needsRender = !0)
      }), [px, dx]);
      return (0, om.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: vx,
        children: [(0, om.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          "data-click-sound": "off",
          ref: cx,
          style: {
            width: `${yx.width}px`,
            height: `${yx.height}px`
          },
          tabIndex: 0,
          "aria-label": zm("3D heatmap"),
          onClick: () => {
            const mm = cx.current;
            if (null === mm) return;
            if (mm.focus({
                preventScroll: !0
              }), bx || !Dx) return;
            const xm = mm.requestPointerLock();
            xm instanceof Promise ? xm.catch((mm => {
              mm instanceof DOMException && ("WrongDocumentError" === mm.name || "NotSupportedError" === mm.name) && ux(!1)
            })) : Px.current = !0
          },
          ...lx,
          onKeyDown: mm => {
            if (Ax && rm.has(mm.code)) return mm.preventDefault(), void(() => {
              const mm = cx.current;
              null !== mm && document.pointerLockElement === mm ? (0, Zm.b)() : null === mm || void 0 === mm || mm.blur()
            })();
            const xm = dm[mm.code];
            return Ax && void 0 !== xm ? (mm.preventDefault(), void Mm(xm)) : Ax && (0, Am.e)("replayPlayPause", mm.code) && !(0, Am.e)("Zoom", mm.code) ? (mm.preventDefault(), void(mm.repeat || Wm())) : Ax && mm.code === sm ? (mm.preventDefault(), void im()) : Ax && mm.code === wm ? (mm.preventDefault(), void rx(null)) : Ax && mm.code === Nm ? (mm.preventDefault(), void Sx((mm => !mm))) : void lx.onKeyDown(mm)
          },
          onFocus: () => {
            Jx(!0)
          },
          onBlur: () => {
            Jx(!1), lx.onBlur()
          }
        }), ex && (0, om.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: zm("3D view isn't available in this browser.")
        }), Ax && (0, om.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, om.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: Ex.position.map(((mm, xm) => (mm + dx[xm]).toFixed(2))).join(" ")
        }), ox && (0, om.jsx)(Lm, {
          heading: Ex.heading,
          pitch: Ex.pitch,
          onViewFrom: mm => {
            const xm = Yx(mm, -1),
              Qm = 0 === xm[1] ? {
                heading: Math.atan2(xm[0], xm[2]),
                pitch: 0
              } : {
                heading: Ex.heading,
                pitch: xm[1] < 0 ? Im : -Im
              };
            rx(ax(wx, Nx, Ux, Qm))
          },
          onTurn: (mm, xm) => {
            rx((Qm => function(mm, xm, Qm, am) {
              return Xx(mm, xm, {
                heading: mm.heading + Qm * jm,
                pitch: Math.max(-Im, Math.min(Im, mm.pitch + am * jm))
              })
            }(null !== Qm && void 0 !== Qm ? Qm : Bx.current.fittedView, Ox(wx), mm, xm)))
          },
          onFlip: () => {
            rx((mm => function(mm, xm) {
              return Xx(mm, xm, {
                heading: mm.heading + Math.PI,
                pitch: -mm.pitch
              })
            }(null !== mm && void 0 !== mm ? mm : Bx.current.fittedView, Ox(wx))))
          }
        }), null !== px && (0, om.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === qm ? zm("studio:heatmapBlockReadout", {
            x: px.x,
            y: px.y,
            z: px.z,
            count: (0, Fm.E)(px.value)
          }) : qm(px.x, px.y, px.z, px.value)
        }), (0, om.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [lm, (0, om.jsx)(Pm._, {
            active: null === Tx,
            onClick: () => {
              rx(null)
            },
            children: (0, om.jsx)(tm.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Lm(mm) {
      let {
        heading: xm,
        pitch: Qm,
        onViewFrom: Xm,
        onTurn: Om,
        onFlip: nm
      } = mm;
      const {
        t: gm
      } = (0, Vm.A)(), Ym = (0, am.useRef)(null), cm = xx({
        heading: xm,
        pitch: Qm
      }), Km = Qx(xm), ym = cx(cm, Km), em = Mm + im + 2, Fm = lm.flatMap((mm => [1, -1].map((xm => {
        const Qm = Yx(mm.direction, xm);
        return {
          ...mm,
          sign: xm,
          direction: Qm,
          endX: em + vx(Qm, Km) * Mm,
          endY: em - vx(Qm, ym) * Mm,
          depth: vx(Qm, cm)
        }
      })))).sort(((mm, xm) => xm.depth - mm.depth));
      return (0, om.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * em,
        height: 2 * em,
        "aria-hidden": !0,
        onPointerDown: mm => {
          var xm, Qm;
          mm.currentTarget.setPointerCapture(mm.pointerId);
          const am = mm.target,
            Xm = am.getAttribute("data-end");
          Ym.current = {
            pointerId: mm.pointerId,
            x: mm.clientX,
            y: mm.clientY,
            travel: 0,
            side: null === Xm ? null : null !== (xm = null === (Qm = Fm[Number(Xm)]) || void 0 === Qm ? void 0 : Qm.direction) && void 0 !== xm ? xm : null,
            isOnMiddle: am.hasAttribute("data-middle")
          }
        },
        onPointerMove: mm => {
          const xm = Ym.current;
          if (null === xm || xm.pointerId !== mm.pointerId) return;
          const Qm = mm.clientX - xm.x,
            am = mm.clientY - xm.y;
          xm.x = mm.clientX, xm.y = mm.clientY, xm.travel += Math.abs(Qm) + Math.abs(am), xm.travel >= qm && Om(Qm, am)
        },
        onPointerUp: mm => {
          const xm = Ym.current;
          Ym.current = null, null === xm || xm.pointerId !== mm.pointerId || xm.travel >= qm || (null !== xm.side ? Xm(xm.side) : xm.isOnMiddle && nm())
        },
        onPointerCancel: () => {
          Ym.current = null
        },
        children: [Fm.map(((mm, xm) => {
          const Qm = mm.sign > 0;
          return (0, om.jsxs)("g", {
            children: [(0, om.jsx)("line", {
              x1: em,
              y1: em,
              x2: mm.endX,
              y2: mm.endY,
              stroke: mm.colour,
              strokeOpacity: Qm ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, om.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": xm,
              cx: mm.endX,
              cy: mm.endY,
              r: Qm ? im : im - 1,
              fill: mm.colour,
              fillOpacity: Qm ? 1 : .3,
              stroke: mm.colour,
              strokeWidth: Qm ? 0 : 1.5,
              children: (0, om.jsx)("title", {
                children: `${gm("View from")} ${Qm?"+":"\u2212"}${mm.name}`
              })
            }), Qm && (0, om.jsx)("text", {
              pointerEvents: "none",
              x: mm.endX,
              y: mm.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: mm.name
            })]
          }, `${Qm?"+":"-"}${mm.name}`)
        })), (0, om.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: em,
          cy: em,
          r: Wm,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, om.jsx)("title", {
            children: gm("View from the opposite side")
          })
        })]
      })
    }

    function Cm(mm) {
      var xm, Qm, am;
      const {
        chunkGridOrigin: Xm,
        camera: Om
      } = mm;
      if (null === Xm) return;
      const nm = [Om.position.x, Om.position.y, Om.position.z],
        gm = [0, 2].map((mm => Math.floor((nm[mm] + Xm[mm]) / bm.g.vy))),
        Ym = mm.chunkGridCentre;
      if (null !== Ym && Ym.every(((mm, xm) => mm === gm[xm]))) return;
      const ym = null === (xm = null === (Qm = mm.chunkGrid) || void 0 === Qm ? void 0 : Qm.isVisible) || void 0 === xm || xm;
      null === (am = mm.chunkGrid) || void 0 === am || am.dispose();
      const [Fm, Vm] = [0, 2].map(((mm, xm) => {
        const Qm = [];
        for (let am = gm[xm] - Um; am <= gm[xm] + Um + 1; am++) Qm.push(am * bm.g.vy - Xm[mm]);
        return Qm
      })), Dm = -Xm[1], um = [];
      for (const cm of Vm) um.push([new Km.c(Fm[0], Dm, cm), new Km.c(Fm[Fm.length - 1], Dm, cm)]);
      for (const cm of Fm) um.push([new Km.c(cm, Dm, Vm[0]), new Km.c(cm, Dm, Vm[Vm.length - 1])]);
      const Pm = (0, em.b)("Heatmap3DChunkGrid", {
        lines: um
      }, mm.xx);
      Pm.color = new cm.e(.45, .6, .78), Pm.mw = !1, Pm.isVisible = ym, mm.chunkGrid = Pm, mm.chunkGridCentre = gm, mm.needsRender = !0
    }

    function Rm(mm, xm, Qm, am) {
      mm.Mw("matrix", function(mm, xm) {
        const Qm = new Float32Array(16 * xm);
        for (let am = 0; am < xm; am++) {
          const xm = 16 * am;
          Qm[xm] = 1, Qm[xm + 5] = 1, Qm[xm + 10] = 1, Qm[xm + 12] = mm[3 * am], Qm[xm + 13] = mm[3 * am + 1], Qm[xm + 14] = mm[3 * am + 2], Qm[xm + 15] = 1
        }
        return Qm
      }(xm, am), 16, !0), mm.Mw("color", Qm, 4, !0), mm.isVisible = am > 0
    }

    function Hm(mm) {
      const {
        camera: xm,
        translucent: Qm
      } = mm, am = [xm.position.x, xm.position.y, xm.position.z], Xm = mm.translucentSortedFrom;
      if (null !== Xm && Math.hypot(am[0] - Xm[0], am[1] - Xm[1], am[2] - Xm[2]) < hm) return;
      mm.translucentSortedFrom = am;
      const Om = new Float64Array(Qm.count),
        nm = new Uint32Array(Qm.count);
      for (let cm = 0; cm < Qm.count; cm++) {
        const mm = Qm.wG[3 * cm] - am[0],
          xm = Qm.wG[3 * cm + 1] - am[1],
          Xm = Qm.wG[3 * cm + 2] - am[2];
        Om[cm] = mm * mm + xm * xm + Xm * Xm, nm[cm] = cm
      }
      nm.sort(((mm, xm) => Om[xm] - Om[mm]));
      const gm = new Float32Array(3 * Qm.count),
        Ym = new Float32Array(4 * Qm.count);
      nm.forEach(((mm, xm) => {
        gm.set(Qm.wG.subarray(3 * mm, 3 * mm + 3), 3 * xm), Ym.set(Qm.colours.subarray(4 * mm, 4 * mm + 4), 4 * xm)
      })), Rm(mm.translucentCells, gm, Ym, Qm.count), mm.needsRender = !0
    }

    function mx(mm, xm) {
      const Qm = (Qm, am, Xm) => new Km.c(0 === Qm ? mm[0] : xm[0], 0 === am ? mm[1] : xm[1], 0 === Xm ? mm[2] : xm[2]),
        am = [];
      for (const Xm of [0, 1])
        for (const mm of [0, 1]) am.push([Qm(0, Xm, mm), Qm(1, Xm, mm)], [Qm(Xm, 0, mm), Qm(Xm, 1, mm)], [Qm(Xm, mm, 0), Qm(Xm, mm, 1)]);
      return am
    }

    function xx(mm) {
      return [Math.sin(mm.heading) * Math.cos(mm.pitch), -Math.sin(mm.pitch), Math.cos(mm.heading) * Math.cos(mm.pitch)]
    }

    function Qx(mm) {
      return [Math.cos(mm), 0, -Math.sin(mm)]
    }

    function ax(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: Em,
        pitch: Bm
      };
      const Xm = [mm.max[0] - mm.min[0], mm.max[1] - mm.min[1], mm.max[2] - mm.min[2]],
        Om = xx(am),
        nm = Qx(am.heading),
        gm = cx(Om, nm),
        Ym = Math.tan(Qm / 2),
        cm = Ym * xm;
      let Km = 1;
      for (const ym of [-Xm[0] / 2, Xm[0] / 2])
        for (const mm of [-Xm[1] / 2, Xm[1] / 2])
          for (const xm of [-Xm[2] / 2, Xm[2] / 2]) {
            const Qm = [ym, mm, xm],
              am = vx(Qm, Om);
            Km = Math.max(Km, Math.abs(vx(Qm, nm)) / cm - am, Math.abs(vx(Qm, gm)) / Ym - am)
          }
      return {
        position: gx([mm.min[0] + Xm[0] / 2, mm.min[1] + Xm[1] / 2, mm.min[2] + Xm[2] / 2], Yx(Om, -Km * pm)),
        heading: am.heading,
        pitch: am.pitch
      }
    }

    function Xx(mm, xm, Qm) {
      const am = nx(mm),
        Xm = nx(Qm),
        Om = gx(mm.position, Yx(xm, -1)),
        nm = [0, 1, 2].reduce(((mm, xm) => gx(mm, Yx(Xm[xm], vx(Om, am[xm])))), [0, 0, 0]);
      return {
        position: gx(xm, nm),
        heading: Qm.heading,
        pitch: Qm.pitch
      }
    }

    function Ox(mm) {
      return Yx(gx(mm.min, mm.max), .5)
    }

    function nx(mm) {
      const xm = xx(mm),
        Qm = Qx(mm.heading);
      return [xm, Qm, cx(xm, Qm)]
    }

    function gx(mm, xm) {
      return [mm[0] + xm[0], mm[1] + xm[1], mm[2] + xm[2]]
    }

    function Yx(mm, xm) {
      return [mm[0] * xm, mm[1] * xm, mm[2] * xm]
    }

    function vx(mm, xm) {
      return mm[0] * xm[0] + mm[1] * xm[1] + mm[2] * xm[2]
    }

    function cx(mm, xm) {
      return [mm[1] * xm[2] - mm[2] * xm[1], mm[2] * xm[0] - mm[0] * xm[2], mm[0] * xm[1] - mm[1] * xm[0]]
    }
  },
  42797: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      f: () => Xm,
      i: () => em,
      l: () => ym,
      m: () => gm,
      n: () => bm,
      o: () => Vm,
      r: () => cm,
      v: () => Ym,
      z: () => Km
    });
    const am = Math.PI / 2 - .001,
      Xm = .0066 * Math.PI / 180,
      Om = 2 * Math.PI,
      nm = 1e-9;

    function gm(mm, xm) {
      xm.heading = mm.heading, xm.pitch = mm.pitch
    }

    function Ym(mm, xm) {
      const Qm = xm - mm;
      return Qm - Om * Math.floor((Qm + Math.PI) / Om)
    }

    function cm(mm) {
      if (!Number.isFinite(mm)) return mm;
      const xm = mm - Om * Math.floor(mm / Om);
      return xm < Om ? xm : 0
    }

    function Km(mm, xm) {
      return mm + Ym(mm, xm)
    }

    function ym(mm) {
      return Math.max(-am, Math.min(am, mm))
    }

    function em(mm, xm, Qm) {
      const am = Math.cos(xm);
      return Qm[0] = am * Math.sin(mm), Qm[1] = -Math.sin(xm), Qm[2] = am * Math.cos(mm), Qm
    }

    function Fm(mm, xm, Qm, am) {
      const Xm = Math.sqrt(mm * mm + Qm * Qm);
      return Xm < nm && Math.abs(xm) < nm || (Xm >= nm && (am.heading = Math.atan2(mm, Qm)), am.pitch = ym(Math.atan2(-xm, Xm) + 0)), am
    }

    function bm(mm, xm) {
      return Fm(mm[0], mm[1], mm[2], xm)
    }

    function Vm(mm, xm, Qm) {
      return Fm(xm[0] - mm[0], xm[1] - mm[1], xm[2] - mm[2], Qm)
    }
  },
  44272: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm
    });
    var am = Qm(5031),
      Xm = Qm(5038);

    function Om() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function nm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Om;
      (0, Xm.q)(am.i.PointerLock, am.j.Releasing, 0, 0, 0), mm()
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
export const id = 327;
export const ids = [327];
export const modules = {
  43354: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => vt
    });
    Bt(9790);
    var kt = Bt(69),
      St = Bt(43360),
      Nt = Bt(43608),
      gt = Bt(43720),
      Lt = Bt(43741),
      Yt = Bt(43746),
      Dt = Bt(43822),
      dt = Bt(43824),
      xt = Bt(43826),
      nt = Bt(43864),
      Ut = (Bt(43869), Bt(778)),
      Mt = Bt(931),
      it = Bt(1452),
      Wt = Bt(13),
      ft = Bt(5898),
      Kt = Bt(1902),
      Zt = Bt(1815),
      Xt = Bt(9781),
      Qt = Bt(9795),
      wt = Bt(43872),
      ht = Bt(42481),
      Ot = Bt(1338);
    const jt = 1.2,
      Pt = .2,
      ct = new Set(["Escape", "KeyG"]),
      bt = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      mt = "ArrowUp",
      yt = new Set([...Object.keys(bt), mt, "ArrowDown"]),
      Ft = 32,
      pt = 1,
      st = 10,
      Ct = "F4",
      Vt = "Period",
      Tt = Math.PI / 2 - .001,
      ut = Math.PI / 6,
      Jt = Math.PI / 6,
      At = 1.08,
      qt = [{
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
      zt = 24,
      lt = 7,
      ot = 4,
      et = .01,
      Ht = 4;

    function vt(tt) {
      let {
        heatmap: rt,
        scale: Bt,
        fullyOpaqueFrom: pt,
        bounds: ut,
        fitBounds: Jt,
        schematic: At,
        controls: qt,
        onStepTime: zt,
        onShowAllTime: lt,
        onTogglePlaying: ot,
        getReadout: Ht = null
      } = tt;
      const {
        t: vt
      } = (0, it.B)(), {
        clientEscMenuOptions: gr
      } = (0, Wt.j)(["clientEscMenuOptions"]), Dr = (0, kt.useRef)(null), dr = (0, kt.useRef)(null), xr = (0, kt.useRef)(null), nr = (0, ft.d)(Dr), [Ur, Mr] = (0, kt.useState)(!1), [ir, Wr] = (0, kt.useState)(!1), [fr, Kr] = (0, kt.useState)(!0), Zr = (0, kt.useRef)(!1), [Xr, Qr] = (0, kt.useState)(!1), wr = ir || !fr && Xr, [hr, Or] = (0, kt.useState)(!1), [jr, Pr] = (0, kt.useState)(!0), [cr, br] = (0, kt.useState)(null), mr = ut.min, [yr, Fr] = (0, kt.useState)(mr);
      yr[0] === mr[0] && yr[1] === mr[1] && yr[2] === mr[2] || (Fr(mr), null !== cr && br({
        ...cr,
        position: Lr(cr.position, Lr(yr, Yr(mr, -1)))
      }));
      const pr = (0, kt.useMemo)((() => function(tt) {
          return [tt.max[0] - tt.min[0] + 1, tt.max[1] - tt.min[1] + 1, tt.max[2] - tt.min[2] + 1]
        }(ut)), [ut]),
        ar = (0, kt.useMemo)((() => function(tt, rt) {
          const Bt = [],
            kt = [];
          for (const [St, Nt] of Object.entries(tt.frequencies)) {
            const tt = Number(St);
            for (const [St, gt] of Object.entries(Nt)) {
              const Nt = Number(St);
              for (const [St, Lt] of Object.entries(gt)) Lt <= 0 || (Bt.push(tt - rt[0], Nt - rt[1], Number(St) - rt[2]), kt.push(Lt))
            }
          }
          return {
            positions: Int32Array.from(Bt),
            values: Float64Array.from(kt),
            count: kt.length
          }
        }(rt, mr)), [rt, mr]),
        sr = jt * gr.cameraFOV / 100,
        Cr = nr.height > 0 ? nr.width / nr.height : 1,
        Vr = (0, kt.useMemo)((() => function(tt, rt) {
          return {
            min: [tt.min[0] - rt[0], tt.min[1] - rt[1], tt.min[2] - rt[2]],
            max: [tt.max[0] - rt[0] + 1, tt.max[1] - rt[1] + 1, tt.max[2] - rt[2] + 1]
          }
        }(Jt, mr)), [Jt, mr]),
        Tr = kr(Vr, Cr, sr),
        ur = null !== cr && void 0 !== cr ? cr : Tr,
        Jr = (0, kt.useRef)({
          fittedView: Tr,
          fieldOfView: sr,
          mouseSensitivity: gr.mouseSensitivity,
          canLock: fr
        });
      Jr.current = {
        fittedView: Tr,
        fieldOfView: sr,
        mouseSensitivity: gr.mouseSensitivity,
        canLock: fr
      };
      const Ar = (0, kt.useMemo)((() => {
          if (!wr) return null;
          const tt = (tt, Bt, kt) => {
              var St, Nt, gt;
              return null !== (St = null === (Nt = rt.frequencies[tt + mr[0]]) || void 0 === Nt || null === (gt = Nt[Bt + mr[1]]) || void 0 === gt ? void 0 : gt[kt + mr[2]]) && void 0 !== St ? St : 0
            },
            kt = function(tt, rt, Bt, kt) {
              let St = 0,
                Nt = 1 / 0;
              for (const xt of [0, 1, 2]) {
                if (0 === rt[xt]) {
                  if (tt[xt] < 0 || tt[xt] > Bt[xt]) return null;
                  continue
                }
                const kt = (0 - tt[xt]) / rt[xt],
                  gt = (Bt[xt] - tt[xt]) / rt[xt];
                St = Math.max(St, Math.min(kt, gt)), Nt = Math.min(Nt, Math.max(kt, gt))
              }
              if (St > Nt) return null;
              const gt = [0, 1, 2].map((kt => Math.min(Bt[kt] - 1, Math.max(0, Math.floor(tt[kt] + rt[kt] * St))))),
                Lt = [0, 1, 2].map((tt => Math.sign(rt[tt]))),
                Yt = [0, 1, 2].map((Bt => {
                  if (0 === Lt[Bt]) return 1 / 0;
                  return ((Lt[Bt] > 0 ? gt[Bt] + 1 : gt[Bt]) - tt[Bt]) / rt[Bt]
                })),
                Dt = [0, 1, 2].map((tt => 0 === Lt[tt] ? 1 / 0 : Math.abs(1 / rt[tt])));
              let dt = null;
              for (;;) {
                const tt = kt(gt[0], gt[1], gt[2]);
                if (tt >= 1) return gt;
                tt > 0 && (dt = [gt[0], gt[1], gt[2]]);
                const rt = Yt[0] < Yt[1] ? Yt[0] < Yt[2] ? 0 : 2 : Yt[1] < Yt[2] ? 1 : 2;
                if (Yt[rt] > Nt) return dt;
                if (gt[rt] += Lt[rt], Yt[rt] += Dt[rt], gt[rt] < 0 || gt[rt] >= Bt[rt]) return dt
              }
            }(ur.position, rr(ur), pr, ((rt, kt, St) => (0, Xt.v)(tt(rt, kt, St), Bt, pt)));
          return null === kt ? null : {
            x: kt[0] + mr[0],
            y: kt[1] + mr[1],
            z: kt[2] + mr[2],
            value: tt(kt[0], kt[1], kt[2])
          }
        }), [wr, rt, mr, ur, pr, Bt, pt]),
        {
          keyHandlers: qr
        } = (0, Qt.i)({
          isEnabled: wr,
          claimedKeyCodes: yt,
          bC: tt => {
            br((rt => function(tt, rt) {
              const Bt = [Math.sin(tt.heading), 0, Math.cos(tt.heading)],
                kt = Lr(Lr(Yr(Bt, rt.forward), Yr(Br(tt.heading), rt.right)), [0, rt.up, 0]);
              return {
                ...tt,
                position: Lr(tt.position, kt)
              }
            }(null !== rt && void 0 !== rt ? rt : Jr.current.fittedView, tt)))
          },
          onZoomChange: Or
        });
      (0, kt.useEffect)((() => {
        const tt = dr.current;
        if (!tt) return;
        let rt;
        try {
          rt = function(tt, rt) {
            const Bt = new St.b(tt, !0, {
                stencil: !1
              }, !0),
              kt = new Nt.c(Bt),
              [Ut, Mt, it] = Xt.W;
            kt.clearColor = new Dt.d(Ut / 255, Mt / 255, it / 255, 1);
            const Wt = new gt.e("Heatmap3DCamera", dt.d.Zero(), kt);
            Wt.fov = rt, Wt.minZ = .05;
            const ft = new Lt.b("Heatmap3DLight", new dt.d(.4, 1, -.6), kt);
            ft.diffuse = Dt.b.White(), ft.groundColor = Dt.b.Black(), ft.specular = Dt.b.Black();
            const Kt = new Yt.e("Heatmap3DCellMaterial", kt);
            Kt.diffuseColor = new Dt.b(.4, .4, .4), Kt.emissiveColor = new Dt.b(.62, .62, .62), Kt.specularColor = Dt.b.Black();
            const Zt = (0, xt.e)("Heatmap3DCells", {
              size: 1
            }, kt);
            Zt.material = Kt, Zt.GV = !1, Zt.rT = !0, Zt.isVisible = !1;
            const Qt = (0, xt.e)("Heatmap3DTranslucentCells", {
              size: 1
            }, kt);
            Qt.material = Kt, Qt.hasVertexAlpha = !0, Qt.GV = !1, Qt.rT = !0, Qt.isVisible = !1;
            const wt = new Yt.e("Heatmap3DSchematicMaterial", kt);
            wt.diffuseColor = new Dt.b(.6, .6, .6), wt.emissiveColor = new Dt.b(.4, .4, .4), wt.specularColor = Dt.b.Black();
            const ht = (0, xt.e)("Heatmap3DSchematicBlocks", {
              size: 1
            }, kt);
            ht.material = wt, ht.GV = !1, ht.rT = !0, ht.isVisible = !1;
            const Ot = (0, nt.c)("Heatmap3DTarget", {
              lines: tr([-.52, -.52, -.52], [.52, .52, .52])
            }, kt);
            return Ot.color = new Dt.b(.06, .14, .23), Ot.renderingGroupId = 1, Ot.GV = !1, Ot.isVisible = !1, {
              engine: Bt,
              KB: kt,
              camera: Wt,
              cells: Zt,
              translucentCells: Qt,
              translucent: {
                Qp: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: ht,
              targetOutline: Ot,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: rt,
              needsRender: !0
            }
          }(tt, Jr.current.fieldOfView)
        } catch (Bt) {
          return console.error("Failed to start the 3D heatmap", Bt), void Mr(!0)
        }
        return xr.current = rt, rt.engine.runRenderLoop((() => {
          const tt = rt.camera;
          tt.fov !== rt.targetFieldOfView && (tt.fov += (rt.targetFieldOfView - tt.fov) * (tt.fov > rt.targetFieldOfView ? .3 : .2), Math.abs(rt.targetFieldOfView - tt.fov) < 5e-4 && (tt.fov = rt.targetFieldOfView), rt.needsRender = !0), rt.needsRender && (rt.KB.render(), rt.needsRender = !rt.KB.isReady() || !rt.engine.areAllEffectsReady())
        })), () => {
          xr.current = null, rt.engine.dispose()
        }
      }), []), (0, kt.useEffect)((() => {
        const tt = dr.current;
        if (!tt) return;
        const rt = () => {
            Zr.current = !1, Wr(document.pointerLockElement === tt)
          },
          Bt = () => {
            Zr.current && (Zr.current = !1, Kr(!1))
          },
          kt = rt => {
            const Bt = !Jr.current.canLock && document.activeElement === tt && 0 !== (1 & rt.buttons);
            if (document.pointerLockElement !== tt && !Bt) return;
            const kt = Jr.current.mouseSensitivity * ht.g;
            br((tt => function(tt, rt, Bt) {
              const kt = 2 * Math.PI;
              return {
                ...tt,
                heading: ((tt.heading + rt) % kt + kt) % kt,
                pitch: Math.max(-Tt, Math.min(Tt, tt.pitch + Bt))
              }
            }(null !== tt && void 0 !== tt ? tt : Jr.current.fittedView, rt.movementX * kt, rt.movementY * kt)))
          };
        return document.addEventListener("pointerlockchange", rt), document.addEventListener("pointerlockerror", Bt), document.addEventListener("pointermove", kt), () => {
          document.removeEventListener("pointerlockchange", rt), document.removeEventListener("pointerlockerror", Bt), document.removeEventListener("pointermove", kt), document.pointerLockElement === tt && (0, wt.d)()
        }
      }), []), (0, kt.useEffect)((() => {
        const tt = xr.current;
        null !== tt && 0 !== nr.width && 0 !== nr.height && (tt.engine.resize(), tt.needsRender = !0)
      }), [nr.width, nr.height]), (0, kt.useEffect)((() => {
        const tt = xr.current;
        null !== tt && (tt.targetFieldOfView = sr * (hr ? Pt : 1))
      }), [sr, hr]), (0, kt.useEffect)((() => {
        const tt = xr.current;
        null !== tt && function(tt, rt, Bt, kt) {
          const St = [],
            Nt = [],
            gt = [],
            Lt = [];
          for (let Yt = 0; Yt < rt.count; Yt++) {
            const tt = rt.values[Yt],
              Dt = (0, Xt.v)(tt, Bt, kt);
            if (Dt <= 0) continue;
            const [dt, xt, nt] = (0, Xt.n)((0, Xt.K)(tt, Bt)), Ut = Dt >= 1;
            (Ut ? St : gt).push(rt.positions[3 * Yt] + .5, rt.positions[3 * Yt + 1] + .5, rt.positions[3 * Yt + 2] + .5), (Ut ? Nt : Lt).push(dt / 255, xt / 255, nt / 255, Dt)
          }
          Rt(tt.cells, Float32Array.from(St), Float32Array.from(Nt), Nt.length / 4), tt.translucent = {
            Qp: Float32Array.from(gt),
            colours: Float32Array.from(Lt),
            count: Lt.length / 4
          }, tt.translucentSortedFrom = null, Et(tt), tt.needsRender = !0
        }(tt, ar, Bt, pt)
      }), [ar, Bt, pt]), (0, kt.useEffect)((() => {
        const tt = xr.current;
        null !== tt && function(tt, rt) {
          tt.chunkGridOrigin = rt, tt.chunkGridCentre = null, Gt(tt)
        }(tt, ut.min)
      }), [ut]), (0, kt.useEffect)((() => {
        const tt = xr.current;
        null !== tt && function(tt, rt, Bt) {
          const kt = [],
            St = [];
          if (null !== rt) {
            const {
              positions: tt,
              colours: Nt,
              count: gt
            } = rt.surface;
            for (let rt = 0; rt < gt; rt++) {
              const gt = [tt[3 * rt], tt[3 * rt + 1], tt[3 * rt + 2]];
              [0, 1, 2].every((tt => gt[tt] >= Bt.min[tt] - Ft && gt[tt] <= Bt.max[tt] + Ft)) && (kt.push(gt[0] - Bt.min[0] + .5, gt[1] - Bt.min[1] + .5, gt[2] - Bt.min[2] + .5), St.push(Nt[3 * rt] / 255, Nt[3 * rt + 1] / 255, Nt[3 * rt + 2] / 255, 1))
            }
          }
          Rt(tt.schematicBlocks, Float32Array.from(kt), Float32Array.from(St), St.length / 4), tt.needsRender = !0
        }(tt, At, ut)
      }), [At, ut]), (0, kt.useEffect)((() => {
        const tt = xr.current;
        null !== tt && null !== tt.chunkGrid && (tt.chunkGrid.isVisible = jr, tt.needsRender = !0)
      }), [jr, ut]), (0, kt.useEffect)((() => {
        const tt = xr.current;
        null !== tt && function(tt, rt, Bt) {
          const {
            camera: kt
          } = tt;
          kt.position.set(rt.position[0], rt.position[1], rt.position[2]), kt.rotation.set(rt.pitch, rt.heading, 0);
          const St = (st + 1) * Mt.h.vx * Math.sqrt(3);
          kt.maxZ = Math.max(St, Math.hypot(...Lr(rt.position, Yr(Nr({
            min: [0, 0, 0],
            max: Bt
          }), -1))) + 2 * Math.hypot(...Bt)), Gt(tt), Et(tt), tt.needsRender = !0
        }(tt, ur, pr)
      }), [ur, pr]), (0, kt.useEffect)((() => {
        const tt = xr.current;
        null !== tt && (tt.targetOutline.isVisible = null !== Ar, null !== Ar && tt.targetOutline.position.set(Ar.x - mr[0] + .5, Ar.y - mr[1] + .5, Ar.z - mr[2] + .5), tt.needsRender = !0)
      }), [Ar, mr]);
      return (0, Ot.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Dr,
        children: [(0, Ot.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: dr,
          style: {
            width: `${nr.width}px`,
            height: `${nr.height}px`
          },
          tabIndex: 0,
          "aria-label": vt("3D heatmap"),
          onClick: () => {
            const tt = dr.current;
            if (null === tt) return;
            if (tt.focus({
                preventScroll: !0
              }), ir || !fr) return;
            const rt = tt.requestPointerLock();
            rt instanceof Promise ? rt.catch((tt => {
              tt instanceof DOMException && ("WrongDocumentError" === tt.name || "NotSupportedError" === tt.name) && Kr(!1)
            })) : Zr.current = !0
          },
          ...qr,
          onKeyDown: tt => {
            if (wr && ct.has(tt.code)) return tt.preventDefault(), void(() => {
              const tt = dr.current;
              null !== tt && document.pointerLockElement === tt ? (0, wt.d)() : null === tt || void 0 === tt || tt.blur()
            })();
            const rt = bt[tt.code];
            return wr && void 0 !== rt ? (tt.preventDefault(), void zt(rt)) : wr && (0, Qt.e)("replayPlayPause", tt.code) && !(0, Qt.e)("Zoom", tt.code) ? (tt.preventDefault(), void(tt.repeat || ot())) : wr && tt.code === mt ? (tt.preventDefault(), void lt()) : wr && tt.code === Vt ? (tt.preventDefault(), void br(null)) : wr && tt.code === Ct ? (tt.preventDefault(), void Pr((tt => !tt))) : void qr.onKeyDown(tt)
          },
          onFocus: () => {
            Qr(!0)
          },
          onBlur: () => {
            Qr(!1), qr.onBlur()
          }
        }), Ur && (0, Ot.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: vt("3D view isn't available in this browser.")
        }), wr && (0, Ot.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Ot.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: ur.position.map(((tt, rt) => (tt + mr[rt]).toFixed(2))).join(" ")
        }), jr && (0, Ot.jsx)(It, {
          heading: ur.heading,
          pitch: ur.pitch,
          onViewFrom: tt => {
            const rt = Yr(tt, -1),
              Bt = 0 === rt[1] ? {
                heading: Math.atan2(rt[0], rt[2]),
                pitch: 0
              } : {
                heading: ur.heading,
                pitch: rt[1] < 0 ? Tt : -Tt
              };
            br(kr(Vr, Cr, sr, Bt))
          },
          onTurn: (tt, rt) => {
            br((Bt => function(tt, rt, Bt, kt) {
              return Sr(tt, rt, {
                heading: tt.heading + Bt * et,
                pitch: Math.max(-Tt, Math.min(Tt, tt.pitch + kt * et))
              })
            }(null !== Bt && void 0 !== Bt ? Bt : Jr.current.fittedView, Nr(Vr), tt, rt)))
          },
          onFlip: () => {
            br((tt => function(tt, rt) {
              return Sr(tt, rt, {
                heading: tt.heading + Math.PI,
                pitch: -tt.pitch
              })
            }(null !== tt && void 0 !== tt ? tt : Jr.current.fittedView, Nr(Vr))))
          }
        }), null !== Ar && (0, Ot.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Ht ? vt("studio:heatmapBlockReadout", {
            x: Ar.x,
            y: Ar.y,
            z: Ar.z,
            count: (0, Ut.J)(Ar.value)
          }) : Ht(Ar.x, Ar.y, Ar.z, Ar.value)
        }), (0, Ot.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [qt, (0, Ot.jsx)(Kt.X, {
            active: null === cr,
            onClick: () => {
              br(null)
            },
            children: (0, Ot.jsx)(Zt.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function It(tt) {
      let {
        heading: rt,
        pitch: Bt,
        onViewFrom: St,
        onTurn: Nt,
        onFlip: gt
      } = tt;
      const {
        t: Lt
      } = (0, it.B)(), Yt = (0, kt.useRef)(null), Dt = rr({
        heading: rt,
        pitch: Bt
      }), dt = Br(rt), xt = dr(Dt, dt), nt = zt + lt + 2, Ut = qt.flatMap((tt => [1, -1].map((rt => {
        const Bt = Yr(tt.direction, rt);
        return {
          ...tt,
          sign: rt,
          direction: Bt,
          endX: nt + Dr(Bt, dt) * zt,
          endY: nt - Dr(Bt, xt) * zt,
          depth: Dr(Bt, Dt)
        }
      })))).sort(((tt, rt) => rt.depth - tt.depth));
      return (0, Ot.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * nt,
        height: 2 * nt,
        "aria-hidden": !0,
        onPointerDown: tt => {
          var rt, Bt;
          tt.currentTarget.setPointerCapture(tt.pointerId);
          const kt = tt.target,
            St = kt.getAttribute("data-end");
          Yt.current = {
            pointerId: tt.pointerId,
            x: tt.clientX,
            y: tt.clientY,
            travel: 0,
            side: null === St ? null : null !== (rt = null === (Bt = Ut[Number(St)]) || void 0 === Bt ? void 0 : Bt.direction) && void 0 !== rt ? rt : null,
            isOnMiddle: kt.hasAttribute("data-middle")
          }
        },
        onPointerMove: tt => {
          const rt = Yt.current;
          if (null === rt || rt.pointerId !== tt.pointerId) return;
          const Bt = tt.clientX - rt.x,
            kt = tt.clientY - rt.y;
          rt.x = tt.clientX, rt.y = tt.clientY, rt.travel += Math.abs(Bt) + Math.abs(kt), rt.travel >= Ht && Nt(Bt, kt)
        },
        onPointerUp: tt => {
          const rt = Yt.current;
          Yt.current = null, null === rt || rt.pointerId !== tt.pointerId || rt.travel >= Ht || (null !== rt.side ? St(rt.side) : rt.isOnMiddle && gt())
        },
        onPointerCancel: () => {
          Yt.current = null
        },
        children: [Ut.map(((tt, rt) => {
          const Bt = tt.sign > 0;
          return (0, Ot.jsxs)("g", {
            children: [(0, Ot.jsx)("line", {
              x1: nt,
              y1: nt,
              x2: tt.endX,
              y2: tt.endY,
              stroke: tt.colour,
              strokeOpacity: Bt ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Ot.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": rt,
              cx: tt.endX,
              cy: tt.endY,
              r: Bt ? lt : lt - 1,
              fill: tt.colour,
              fillOpacity: Bt ? 1 : .3,
              stroke: tt.colour,
              strokeWidth: Bt ? 0 : 1.5,
              children: (0, Ot.jsx)("title", {
                children: `${Lt("View from")} ${Bt?"+":"\u2212"}${tt.name}`
              })
            }), Bt && (0, Ot.jsx)("text", {
              pointerEvents: "none",
              x: tt.endX,
              y: tt.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: tt.name
            })]
          }, `${Bt?"+":"-"}${tt.name}`)
        })), (0, Ot.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: nt,
          cy: nt,
          r: ot,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Ot.jsx)("title", {
            children: Lt("View from the opposite side")
          })
        })]
      })
    }

    function Gt(tt) {
      var rt, Bt, kt;
      const {
        chunkGridOrigin: St,
        camera: Nt
      } = tt;
      if (null === St) return;
      const gt = [Nt.position.x, Nt.position.y, Nt.position.z],
        Lt = [0, 2].map((tt => Math.floor((gt[tt] + St[tt]) / Mt.h.vx))),
        Yt = tt.chunkGridCentre;
      if (null !== Yt && Yt.every(((tt, rt) => tt === Lt[rt]))) return;
      const xt = null === (rt = null === (Bt = tt.chunkGrid) || void 0 === Bt ? void 0 : Bt.isVisible) || void 0 === rt || rt;
      null === (kt = tt.chunkGrid) || void 0 === kt || kt.dispose();
      const [Ut, it] = [0, 2].map(((tt, rt) => {
        const Bt = [];
        for (let kt = Lt[rt] - st; kt <= Lt[rt] + st + 1; kt++) Bt.push(kt * Mt.h.vx - St[tt]);
        return Bt
      })), Wt = -St[1], ft = [];
      for (const Dt of it) ft.push([new dt.d(Ut[0], Wt, Dt), new dt.d(Ut[Ut.length - 1], Wt, Dt)]);
      for (const Dt of Ut) ft.push([new dt.d(Dt, Wt, it[0]), new dt.d(Dt, Wt, it[it.length - 1])]);
      const Kt = (0, nt.c)("Heatmap3DChunkGrid", {
        lines: ft
      }, tt.KB);
      Kt.color = new Dt.b(.45, .6, .78), Kt.GV = !1, Kt.isVisible = xt, tt.chunkGrid = Kt, tt.chunkGridCentre = Lt, tt.needsRender = !0
    }

    function Rt(tt, rt, Bt, kt) {
      tt.fT("matrix", function(tt, rt) {
        const Bt = new Float32Array(16 * rt);
        for (let kt = 0; kt < rt; kt++) {
          const rt = 16 * kt;
          Bt[rt] = 1, Bt[rt + 5] = 1, Bt[rt + 10] = 1, Bt[rt + 12] = tt[3 * kt], Bt[rt + 13] = tt[3 * kt + 1], Bt[rt + 14] = tt[3 * kt + 2], Bt[rt + 15] = 1
        }
        return Bt
      }(rt, kt), 16, !0), tt.fT("color", Bt, 4, !0), tt.isVisible = kt > 0
    }

    function Et(tt) {
      const {
        camera: rt,
        translucent: Bt
      } = tt, kt = [rt.position.x, rt.position.y, rt.position.z], St = tt.translucentSortedFrom;
      if (null !== St && Math.hypot(kt[0] - St[0], kt[1] - St[1], kt[2] - St[2]) < pt) return;
      tt.translucentSortedFrom = kt;
      const Nt = new Float64Array(Bt.count),
        gt = new Uint32Array(Bt.count);
      for (let Dt = 0; Dt < Bt.count; Dt++) {
        const tt = Bt.Qp[3 * Dt] - kt[0],
          rt = Bt.Qp[3 * Dt + 1] - kt[1],
          St = Bt.Qp[3 * Dt + 2] - kt[2];
        Nt[Dt] = tt * tt + rt * rt + St * St, gt[Dt] = Dt
      }
      gt.sort(((tt, rt) => Nt[rt] - Nt[tt]));
      const Lt = new Float32Array(3 * Bt.count),
        Yt = new Float32Array(4 * Bt.count);
      gt.forEach(((tt, rt) => {
        Lt.set(Bt.Qp.subarray(3 * tt, 3 * tt + 3), 3 * rt), Yt.set(Bt.colours.subarray(4 * tt, 4 * tt + 4), 4 * rt)
      })), Rt(tt.translucentCells, Lt, Yt, Bt.count), tt.needsRender = !0
    }

    function tr(tt, rt) {
      const Bt = (Bt, kt, St) => new dt.d(0 === Bt ? tt[0] : rt[0], 0 === kt ? tt[1] : rt[1], 0 === St ? tt[2] : rt[2]),
        kt = [];
      for (const St of [0, 1])
        for (const tt of [0, 1]) kt.push([Bt(0, St, tt), Bt(1, St, tt)], [Bt(St, 0, tt), Bt(St, 1, tt)], [Bt(St, tt, 0), Bt(St, tt, 1)]);
      return kt
    }

    function rr(tt) {
      return [Math.sin(tt.heading) * Math.cos(tt.pitch), -Math.sin(tt.pitch), Math.cos(tt.heading) * Math.cos(tt.pitch)]
    }

    function Br(tt) {
      return [Math.cos(tt), 0, -Math.sin(tt)]
    }

    function kr(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: ut,
        pitch: Jt
      };
      const St = [tt.max[0] - tt.min[0], tt.max[1] - tt.min[1], tt.max[2] - tt.min[2]],
        Nt = rr(kt),
        gt = Br(kt.heading),
        Lt = dr(Nt, gt),
        Yt = Math.tan(Bt / 2),
        Dt = Yt * rt;
      let dt = 1;
      for (const xt of [-St[0] / 2, St[0] / 2])
        for (const tt of [-St[1] / 2, St[1] / 2])
          for (const rt of [-St[2] / 2, St[2] / 2]) {
            const Bt = [xt, tt, rt],
              kt = Dr(Bt, Nt);
            dt = Math.max(dt, Math.abs(Dr(Bt, gt)) / Dt - kt, Math.abs(Dr(Bt, Lt)) / Yt - kt)
          }
      return {
        position: Lr([tt.min[0] + St[0] / 2, tt.min[1] + St[1] / 2, tt.min[2] + St[2] / 2], Yr(Nt, -dt * At)),
        heading: kt.heading,
        pitch: kt.pitch
      }
    }

    function Sr(tt, rt, Bt) {
      const kt = gr(tt),
        St = gr(Bt),
        Nt = Lr(tt.position, Yr(rt, -1)),
        gt = [0, 1, 2].reduce(((tt, rt) => Lr(tt, Yr(St[rt], Dr(Nt, kt[rt])))), [0, 0, 0]);
      return {
        position: Lr(rt, gt),
        heading: Bt.heading,
        pitch: Bt.pitch
      }
    }

    function Nr(tt) {
      return Yr(Lr(tt.min, tt.max), .5)
    }

    function gr(tt) {
      const rt = rr(tt),
        Bt = Br(tt.heading);
      return [rt, Bt, dr(rt, Bt)]
    }

    function Lr(tt, rt) {
      return [tt[0] + rt[0], tt[1] + rt[1], tt[2] + rt[2]]
    }

    function Yr(tt, rt) {
      return [tt[0] * rt, tt[1] * rt, tt[2] * rt]
    }

    function Dr(tt, rt) {
      return tt[0] * rt[0] + tt[1] * rt[1] + tt[2] * rt[2]
    }

    function dr(tt, rt) {
      return [tt[1] * rt[2] - tt[2] * rt[1], tt[2] * rt[0] - tt[0] * rt[2], tt[0] * rt[1] - tt[1] * rt[0]]
    }
  },
  42481: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => Dt,
      F: () => Yt,
      G: () => dt,
      e: () => kt,
      g: () => St,
      k: () => nt,
      n: () => xt,
      r: () => Lt,
      t: () => Mt,
      x: () => it
    });
    const kt = Math.PI / 2 - .001,
      St = .0066 * Math.PI / 180,
      Nt = 2 * Math.PI,
      gt = 1e-9;

    function Lt(tt, rt) {
      rt.heading = tt.heading, rt.pitch = tt.pitch
    }

    function Yt(tt, rt) {
      const Bt = rt - tt;
      return Bt - Nt * Math.floor((Bt + Math.PI) / Nt)
    }

    function Dt(tt) {
      if (!Number.isFinite(tt)) return tt;
      const rt = tt - Nt * Math.floor(tt / Nt);
      return rt < Nt ? rt : 0
    }

    function dt(tt, rt) {
      return tt + Yt(tt, rt)
    }

    function xt(tt) {
      return Math.max(-kt, Math.min(kt, tt))
    }

    function nt(tt, rt, Bt) {
      const kt = Math.cos(rt);
      return Bt[0] = kt * Math.sin(tt), Bt[1] = -Math.sin(rt), Bt[2] = kt * Math.cos(tt), Bt
    }

    function Ut(tt, rt, Bt, kt) {
      const St = Math.sqrt(tt * tt + Bt * Bt);
      return St < gt && Math.abs(rt) < gt || (St >= gt && (kt.heading = Math.atan2(tt, Bt)), kt.pitch = xt(Math.atan2(-rt, St) + 0)), kt
    }

    function Mt(tt, rt) {
      return Ut(tt[0], tt[1], tt[2], rt)
    }

    function it(tt, rt, Bt) {
      return Ut(rt[0] - tt[0], rt[1] - tt[1], rt[2] - tt[2], Bt)
    }
  },
  43872: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt
    });
    var kt = Bt(4381),
      St = Bt(4383);

    function Nt() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function gt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Nt;
      (0, St.t)(kt.g.PointerLock, kt.h.Releasing, 0, 0, 0), tt()
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
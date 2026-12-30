export const id = 330;
export const ids = [330];
export const modules = {
  43766: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Zw
    });
    xw(10166);
    var sw = xw(66),
      Kw = xw(43773),
      ow = xw(44039),
      vw = xw(44154),
      Ow = xw(44181),
      Ww = xw(44187),
      Sw = xw(44267),
      Cw = xw(44274),
      Hw = xw(44281),
      bw = xw(44317),
      mw = (xw(44323), xw(801)),
      Dw = xw(952),
      Yw = xw(1567),
      tw = xw(14),
      Mw = xw(6307),
      nw = xw(2053),
      Vw = xw(1943),
      Iw = xw(10160),
      Nw = xw(10169),
      Pw = xw(44332),
      yw = xw(42912),
      Ew = xw(1446);
    const fw = 1.2,
      Jw = .2,
      pw = new Set(["Escape", "KeyG"]),
      Tw = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Uw = "ArrowUp",
      iw = new Set([...Object.keys(Tw), Uw, "ArrowDown"]),
      aw = 32,
      Aw = 1,
      jw = 10,
      hw = "F4",
      qw = "Period",
      uw = Math.PI / 2 - .001,
      rw = Math.PI / 6,
      lw = Math.PI / 6,
      kw = 1.08,
      Qw = [{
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
      Rw = 24,
      zw = 7,
      ew = 4,
      Gw = .01,
      Fw = 4;

    function Zw(ww) {
      let {
        heatmap: dw,
        scale: xw,
        fullyOpaqueFrom: Aw,
        bounds: rw,
        fitBounds: lw,
        schematic: kw,
        controls: Qw,
        onStepTime: Rw,
        onShowAllTime: zw,
        onTogglePlaying: ew,
        getReadout: Fw = null
      } = ww;
      const {
        t: Zw
      } = (0, Yw.I)(), {
        clientEscMenuOptions: vd
      } = (0, tw.o)(["clientEscMenuOptions"]), Sd = (0, sw.useRef)(null), Cd = (0, sw.useRef)(null), Hd = (0, sw.useRef)(null), bd = (0, Mw.c)(Sd), [md, Dd] = (0, sw.useState)(!1), [Yd, td] = (0, sw.useState)(!1), [cd, Md] = (0, sw.useState)(!0), nd = (0, sw.useRef)(!1), [Vd, Id] = (0, sw.useState)(!1), Nd = Yd || !cd && Vd, [Pd, yd] = (0, sw.useState)(!1), [Ed, fd] = (0, sw.useState)(!0), [Jd, pd] = (0, sw.useState)(null), Td = rw.min, [Ud, Ad] = (0, sw.useState)(Td);
      Ud[0] === Td[0] && Ud[1] === Td[1] && Ud[2] === Td[2] || (Ad(Td), null !== Jd && pd({
        ...Jd,
        position: Od(Jd.position, Od(Ud, Wd(Td, -1)))
      }));
      const jd = (0, sw.useMemo)((() => function(ww) {
          return [ww.max[0] - ww.min[0] + 1, ww.max[1] - ww.min[1] + 1, ww.max[2] - ww.min[2] + 1]
        }(rw)), [rw]),
        hd = (0, sw.useMemo)((() => function(ww, dw) {
          const xw = [],
            sw = [];
          for (const [Kw, ow] of Object.entries(ww.frequencies)) {
            const ww = Number(Kw);
            for (const [Kw, vw] of Object.entries(ow)) {
              const ow = Number(Kw);
              for (const [Kw, Ow] of Object.entries(vw)) Ow <= 0 || (xw.push(ww - dw[0], ow - dw[1], Number(Kw) - dw[2]), sw.push(Ow))
            }
          }
          return {
            positions: Int32Array.from(xw),
            values: Float64Array.from(sw),
            count: sw.length
          }
        }(dw, Td)), [dw, Td]),
        qd = fw * vd.cameraFOV / 100,
        ud = bd.height > 0 ? bd.width / bd.height : 1,
        rd = (0, sw.useMemo)((() => function(ww, dw) {
          return {
            min: [ww.min[0] - dw[0], ww.min[1] - dw[1], ww.min[2] - dw[2]],
            max: [ww.max[0] - dw[0] + 1, ww.max[1] - dw[1] + 1, ww.max[2] - dw[2] + 1]
          }
        }(lw, Td)), [lw, Td]),
        ld = sd(rd, ud, qd),
        kd = null !== Jd && void 0 !== Jd ? Jd : ld,
        Qd = (0, sw.useRef)({
          fittedView: ld,
          fieldOfView: qd,
          mouseSensitivity: vd.mouseSensitivity,
          canLock: cd
        });
      Qd.current = {
        fittedView: ld,
        fieldOfView: qd,
        mouseSensitivity: vd.mouseSensitivity,
        canLock: cd
      };
      const Rd = (0, sw.useMemo)((() => {
          if (!Nd) return null;
          const ww = (ww, xw, sw) => {
              var Kw, ow, vw;
              return null !== (Kw = null === (ow = dw.frequencies[ww + Td[0]]) || void 0 === ow || null === (vw = ow[xw + Td[1]]) || void 0 === vw ? void 0 : vw[sw + Td[2]]) && void 0 !== Kw ? Kw : 0
            },
            sw = function(ww, dw, xw, sw) {
              let Kw = 0,
                ow = 1 / 0;
              for (const Hw of [0, 1, 2]) {
                if (0 === dw[Hw]) {
                  if (ww[Hw] < 0 || ww[Hw] > xw[Hw]) return null;
                  continue
                }
                const sw = (0 - ww[Hw]) / dw[Hw],
                  vw = (xw[Hw] - ww[Hw]) / dw[Hw];
                Kw = Math.max(Kw, Math.min(sw, vw)), ow = Math.min(ow, Math.max(sw, vw))
              }
              if (Kw > ow) return null;
              const vw = [0, 1, 2].map((sw => Math.min(xw[sw] - 1, Math.max(0, Math.floor(ww[sw] + dw[sw] * Kw))))),
                Ow = [0, 1, 2].map((ww => Math.sign(dw[ww]))),
                Ww = [0, 1, 2].map((xw => {
                  if (0 === Ow[xw]) return 1 / 0;
                  return ((Ow[xw] > 0 ? vw[xw] + 1 : vw[xw]) - ww[xw]) / dw[xw]
                })),
                Sw = [0, 1, 2].map((ww => 0 === Ow[ww] ? 1 / 0 : Math.abs(1 / dw[ww])));
              let Cw = null;
              for (;;) {
                const ww = sw(vw[0], vw[1], vw[2]);
                if (ww >= 1) return vw;
                ww > 0 && (Cw = [vw[0], vw[1], vw[2]]);
                const dw = Ww[0] < Ww[1] ? Ww[0] < Ww[2] ? 0 : 2 : Ww[1] < Ww[2] ? 1 : 2;
                if (Ww[dw] > ow) return Cw;
                if (vw[dw] += Ow[dw], Ww[dw] += Sw[dw], vw[dw] < 0 || vw[dw] >= xw[dw]) return Cw
              }
            }(kd.position, dd(kd), jd, ((dw, sw, Kw) => (0, Iw.A)(ww(dw, sw, Kw), xw, Aw)));
          return null === sw ? null : {
            x: sw[0] + Td[0],
            y: sw[1] + Td[1],
            z: sw[2] + Td[2],
            value: ww(sw[0], sw[1], sw[2])
          }
        }), [Nd, dw, Td, kd, jd, xw, Aw]),
        {
          keyHandlers: zd
        } = (0, Nw.g)({
          isEnabled: Nd,
          claimedKeyCodes: iw,
          WU: ww => {
            pd((dw => function(ww, dw) {
              const xw = [Math.sin(ww.heading), 0, Math.cos(ww.heading)],
                sw = Od(Od(Wd(xw, dw.forward), Wd(xd(ww.heading), dw.right)), [0, dw.up, 0]);
              return {
                ...ww,
                position: Od(ww.position, sw)
              }
            }(null !== dw && void 0 !== dw ? dw : Qd.current.fittedView, ww)))
          },
          onZoomChange: yd
        });
      (0, sw.useEffect)((() => {
        const ww = Cd.current;
        if (!ww) return;
        let dw;
        try {
          dw = function(ww, dw) {
            const xw = new Kw.b(ww, !0, {
                stencil: !1
              }, !0),
              sw = new ow.d(xw),
              [mw, Dw, Yw] = Iw.N;
            sw.clearColor = new Sw.d(mw / 255, Dw / 255, Yw / 255, 1);
            const tw = new vw.d("Heatmap3DCamera", Cw.b.Zero(), sw);
            tw.fov = dw, tw.minZ = .05;
            const Mw = new Ow.c("Heatmap3DLight", new Cw.b(.4, 1, -.6), sw);
            Mw.diffuse = Sw.c.White(), Mw.groundColor = Sw.c.Black(), Mw.specular = Sw.c.Black();
            const nw = new Ww.b("Heatmap3DCellMaterial", sw);
            nw.diffuseColor = new Sw.c(.4, .4, .4), nw.emissiveColor = new Sw.c(.62, .62, .62), nw.specularColor = Sw.c.Black();
            const Vw = (0, Hw.c)("Heatmap3DCells", {
              size: 1
            }, sw);
            Vw.material = nw, Vw.Nk = !1, Vw.Tk = !0, Vw.isVisible = !1;
            const Nw = (0, Hw.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, sw);
            Nw.material = nw, Nw.hasVertexAlpha = !0, Nw.Nk = !1, Nw.Tk = !0, Nw.isVisible = !1;
            const Pw = new Ww.b("Heatmap3DSchematicMaterial", sw);
            Pw.diffuseColor = new Sw.c(.6, .6, .6), Pw.emissiveColor = new Sw.c(.4, .4, .4), Pw.specularColor = Sw.c.Black();
            const yw = (0, Hw.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, sw);
            yw.material = Pw, yw.Nk = !1, yw.Tk = !0, yw.isVisible = !1;
            const Ew = (0, bw.e)("Heatmap3DTarget", {
              lines: wd([-.52, -.52, -.52], [.52, .52, .52])
            }, sw);
            return Ew.color = new Sw.c(.06, .14, .23), Ew.renderingGroupId = 1, Ew.Nk = !1, Ew.isVisible = !1, {
              engine: xw,
              xx: sw,
              camera: tw,
              cells: Vw,
              translucentCells: Nw,
              translucent: {
                Cp: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: yw,
              targetOutline: Ew,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: dw,
              needsRender: !0
            }
          }(ww, Qd.current.fieldOfView)
        } catch (xw) {
          return console.error("Failed to start the 3D heatmap", xw), void Dd(!0)
        }
        return Hd.current = dw, dw.engine.runRenderLoop((() => {
          const ww = dw.camera;
          ww.fov !== dw.targetFieldOfView && (ww.fov += (dw.targetFieldOfView - ww.fov) * (ww.fov > dw.targetFieldOfView ? .3 : .2), Math.abs(dw.targetFieldOfView - ww.fov) < 5e-4 && (ww.fov = dw.targetFieldOfView), dw.needsRender = !0), dw.needsRender && (dw.xx.render(), dw.needsRender = !dw.xx.isReady() || !dw.engine.areAllEffectsReady())
        })), () => {
          Hd.current = null, dw.engine.dispose()
        }
      }), []), (0, sw.useEffect)((() => {
        const ww = Cd.current;
        if (!ww) return;
        const dw = () => {
            nd.current = !1, td(document.pointerLockElement === ww)
          },
          xw = () => {
            nd.current && (nd.current = !1, Md(!1))
          },
          sw = dw => {
            const xw = !Qd.current.canLock && document.activeElement === ww && 0 !== (1 & dw.buttons);
            if (document.pointerLockElement !== ww && !xw) return;
            const sw = Qd.current.mouseSensitivity * yw.e;
            pd((ww => function(ww, dw, xw) {
              const sw = 2 * Math.PI;
              return {
                ...ww,
                heading: ((ww.heading + dw) % sw + sw) % sw,
                pitch: Math.max(-uw, Math.min(uw, ww.pitch + xw))
              }
            }(null !== ww && void 0 !== ww ? ww : Qd.current.fittedView, dw.movementX * sw, dw.movementY * sw)))
          };
        return document.addEventListener("pointerlockchange", dw), document.addEventListener("pointerlockerror", xw), document.addEventListener("pointermove", sw), () => {
          document.removeEventListener("pointerlockchange", dw), document.removeEventListener("pointerlockerror", xw), document.removeEventListener("pointermove", sw), document.pointerLockElement === ww && (0, Pw.b)()
        }
      }), []), (0, sw.useEffect)((() => {
        const ww = Hd.current;
        null !== ww && 0 !== bd.width && 0 !== bd.height && (ww.engine.resize(), ww.needsRender = !0)
      }), [bd.width, bd.height]), (0, sw.useEffect)((() => {
        const ww = Hd.current;
        null !== ww && (ww.targetFieldOfView = qd * (Pd ? Jw : 1))
      }), [qd, Pd]), (0, sw.useEffect)((() => {
        const ww = Hd.current;
        null !== ww && function(ww, dw, xw, sw) {
          const Kw = [],
            ow = [],
            vw = [],
            Ow = [];
          for (let Ww = 0; Ww < dw.count; Ww++) {
            const ww = dw.values[Ww],
              Sw = (0, Iw.A)(ww, xw, sw);
            if (Sw <= 0) continue;
            const [Cw, Hw, bw] = (0, Iw.r)((0, Iw.I)(ww, xw)), mw = Sw >= 1;
            (mw ? Kw : vw).push(dw.positions[3 * Ww] + .5, dw.positions[3 * Ww + 1] + .5, dw.positions[3 * Ww + 2] + .5), (mw ? ow : Ow).push(Cw / 255, Hw / 255, bw / 255, Sw)
          }
          Lw(ww.cells, Float32Array.from(Kw), Float32Array.from(ow), ow.length / 4), ww.translucent = {
            Cp: Float32Array.from(vw),
            colours: Float32Array.from(Ow),
            count: Ow.length / 4
          }, ww.translucentSortedFrom = null, gw(ww), ww.needsRender = !0
        }(ww, hd, xw, Aw)
      }), [hd, xw, Aw]), (0, sw.useEffect)((() => {
        const ww = Hd.current;
        null !== ww && function(ww, dw) {
          ww.chunkGridOrigin = dw, ww.chunkGridCentre = null, Bw(ww)
        }(ww, rw.min)
      }), [rw]), (0, sw.useEffect)((() => {
        const ww = Hd.current;
        null !== ww && function(ww, dw, xw) {
          const sw = [],
            Kw = [];
          if (null !== dw) {
            const {
              positions: ww,
              colours: ow,
              count: vw
            } = dw.surface;
            for (let dw = 0; dw < vw; dw++) {
              const vw = [ww[3 * dw], ww[3 * dw + 1], ww[3 * dw + 2]];
              [0, 1, 2].every((ww => vw[ww] >= xw.min[ww] - aw && vw[ww] <= xw.max[ww] + aw)) && (sw.push(vw[0] - xw.min[0] + .5, vw[1] - xw.min[1] + .5, vw[2] - xw.min[2] + .5), Kw.push(ow[3 * dw] / 255, ow[3 * dw + 1] / 255, ow[3 * dw + 2] / 255, 1))
            }
          }
          Lw(ww.schematicBlocks, Float32Array.from(sw), Float32Array.from(Kw), Kw.length / 4), ww.needsRender = !0
        }(ww, kw, rw)
      }), [kw, rw]), (0, sw.useEffect)((() => {
        const ww = Hd.current;
        null !== ww && null !== ww.chunkGrid && (ww.chunkGrid.isVisible = Ed, ww.needsRender = !0)
      }), [Ed, rw]), (0, sw.useEffect)((() => {
        const ww = Hd.current;
        null !== ww && function(ww, dw, xw) {
          const {
            camera: sw
          } = ww;
          sw.position.set(dw.position[0], dw.position[1], dw.position[2]), sw.rotation.set(dw.pitch, dw.heading, 0);
          const Kw = (jw + 1) * Dw.f.Ub * Math.sqrt(3);
          sw.maxZ = Math.max(Kw, Math.hypot(...Od(dw.position, Wd(od({
            min: [0, 0, 0],
            max: xw
          }), -1))) + 2 * Math.hypot(...xw)), Bw(ww), gw(ww), ww.needsRender = !0
        }(ww, kd, jd)
      }), [kd, jd]), (0, sw.useEffect)((() => {
        const ww = Hd.current;
        null !== ww && (ww.targetOutline.isVisible = null !== Rd, null !== Rd && ww.targetOutline.position.set(Rd.x - Td[0] + .5, Rd.y - Td[1] + .5, Rd.z - Td[2] + .5), ww.needsRender = !0)
      }), [Rd, Td]);
      return (0, Ew.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Sd,
        children: [(0, Ew.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          "data-click-sound": "off",
          ref: Cd,
          style: {
            width: `${bd.width}px`,
            height: `${bd.height}px`
          },
          tabIndex: 0,
          "aria-label": Zw("3D heatmap"),
          onClick: () => {
            const ww = Cd.current;
            if (null === ww) return;
            if (ww.focus({
                preventScroll: !0
              }), Yd || !cd) return;
            const dw = ww.requestPointerLock();
            dw instanceof Promise ? dw.catch((ww => {
              ww instanceof DOMException && ("WrongDocumentError" === ww.name || "NotSupportedError" === ww.name) && Md(!1)
            })) : nd.current = !0
          },
          ...zd,
          onKeyDown: ww => {
            if (Nd && pw.has(ww.code)) return ww.preventDefault(), void(() => {
              const ww = Cd.current;
              null !== ww && document.pointerLockElement === ww ? (0, Pw.b)() : null === ww || void 0 === ww || ww.blur()
            })();
            const dw = Tw[ww.code];
            return Nd && void 0 !== dw ? (ww.preventDefault(), void Rw(dw)) : Nd && (0, Nw.c)("replayPlayPause", ww.code) && !(0, Nw.c)("Zoom", ww.code) ? (ww.preventDefault(), void(ww.repeat || ew())) : Nd && ww.code === Uw ? (ww.preventDefault(), void zw()) : Nd && ww.code === qw ? (ww.preventDefault(), void pd(null)) : Nd && ww.code === hw ? (ww.preventDefault(), void fd((ww => !ww))) : void zd.onKeyDown(ww)
          },
          onFocus: () => {
            Id(!0)
          },
          onBlur: () => {
            Id(!1), zd.onBlur()
          }
        }), md && (0, Ew.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Zw("3D view isn't available in this browser.")
        }), Nd && (0, Ew.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Ew.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: kd.position.map(((ww, dw) => (ww + Td[dw]).toFixed(2))).join(" ")
        }), Ed && (0, Ew.jsx)(Xw, {
          heading: kd.heading,
          pitch: kd.pitch,
          onViewFrom: ww => {
            const dw = Wd(ww, -1),
              xw = 0 === dw[1] ? {
                heading: Math.atan2(dw[0], dw[2]),
                pitch: 0
              } : {
                heading: kd.heading,
                pitch: dw[1] < 0 ? uw : -uw
              };
            pd(sd(rd, ud, qd, xw))
          },
          onTurn: (ww, dw) => {
            pd((xw => function(ww, dw, xw, sw) {
              return Kd(ww, dw, {
                heading: ww.heading + xw * Gw,
                pitch: Math.max(-uw, Math.min(uw, ww.pitch + sw * Gw))
              })
            }(null !== xw && void 0 !== xw ? xw : Qd.current.fittedView, od(rd), ww, dw)))
          },
          onFlip: () => {
            pd((ww => function(ww, dw) {
              return Kd(ww, dw, {
                heading: ww.heading + Math.PI,
                pitch: -ww.pitch
              })
            }(null !== ww && void 0 !== ww ? ww : Qd.current.fittedView, od(rd))))
          }
        }), null !== Rd && (0, Ew.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Fw ? Zw("studio:heatmapBlockReadout", {
            x: Rd.x,
            y: Rd.y,
            z: Rd.z,
            count: (0, mw.J)(Rd.value)
          }) : Fw(Rd.x, Rd.y, Rd.z, Rd.value)
        }), (0, Ew.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Qw, (0, Ew.jsx)(nw.Y, {
            active: null === Jd,
            onClick: () => {
              pd(null)
            },
            children: (0, Ew.jsx)(Vw.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Xw(ww) {
      let {
        heading: dw,
        pitch: xw,
        onViewFrom: Kw,
        onTurn: ow,
        onFlip: vw
      } = ww;
      const {
        t: Ow
      } = (0, Yw.I)(), Ww = (0, sw.useRef)(null), Sw = dd({
        heading: dw,
        pitch: xw
      }), Cw = xd(dw), Hw = Cd(Sw, Cw), bw = Rw + zw + 2, mw = Qw.flatMap((ww => [1, -1].map((dw => {
        const xw = Wd(ww.direction, dw);
        return {
          ...ww,
          sign: dw,
          direction: xw,
          endX: bw + Sd(xw, Cw) * Rw,
          endY: bw - Sd(xw, Hw) * Rw,
          depth: Sd(xw, Sw)
        }
      })))).sort(((ww, dw) => dw.depth - ww.depth));
      return (0, Ew.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * bw,
        height: 2 * bw,
        "aria-hidden": !0,
        onPointerDown: ww => {
          var dw, xw;
          ww.currentTarget.setPointerCapture(ww.pointerId);
          const sw = ww.target,
            Kw = sw.getAttribute("data-end");
          Ww.current = {
            pointerId: ww.pointerId,
            x: ww.clientX,
            y: ww.clientY,
            travel: 0,
            side: null === Kw ? null : null !== (dw = null === (xw = mw[Number(Kw)]) || void 0 === xw ? void 0 : xw.direction) && void 0 !== dw ? dw : null,
            isOnMiddle: sw.hasAttribute("data-middle")
          }
        },
        onPointerMove: ww => {
          const dw = Ww.current;
          if (null === dw || dw.pointerId !== ww.pointerId) return;
          const xw = ww.clientX - dw.x,
            sw = ww.clientY - dw.y;
          dw.x = ww.clientX, dw.y = ww.clientY, dw.travel += Math.abs(xw) + Math.abs(sw), dw.travel >= Fw && ow(xw, sw)
        },
        onPointerUp: ww => {
          const dw = Ww.current;
          Ww.current = null, null === dw || dw.pointerId !== ww.pointerId || dw.travel >= Fw || (null !== dw.side ? Kw(dw.side) : dw.isOnMiddle && vw())
        },
        onPointerCancel: () => {
          Ww.current = null
        },
        children: [mw.map(((ww, dw) => {
          const xw = ww.sign > 0;
          return (0, Ew.jsxs)("g", {
            children: [(0, Ew.jsx)("line", {
              x1: bw,
              y1: bw,
              x2: ww.endX,
              y2: ww.endY,
              stroke: ww.colour,
              strokeOpacity: xw ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Ew.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": dw,
              cx: ww.endX,
              cy: ww.endY,
              r: xw ? zw : zw - 1,
              fill: ww.colour,
              fillOpacity: xw ? 1 : .3,
              stroke: ww.colour,
              strokeWidth: xw ? 0 : 1.5,
              children: (0, Ew.jsx)("title", {
                children: `${Ow("View from")} ${xw?"+":"\u2212"}${ww.name}`
              })
            }), xw && (0, Ew.jsx)("text", {
              pointerEvents: "none",
              x: ww.endX,
              y: ww.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: ww.name
            })]
          }, `${xw?"+":"-"}${ww.name}`)
        })), (0, Ew.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: bw,
          cy: bw,
          r: ew,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Ew.jsx)("title", {
            children: Ow("View from the opposite side")
          })
        })]
      })
    }

    function Bw(ww) {
      var dw, xw, sw;
      const {
        chunkGridOrigin: Kw,
        camera: ow
      } = ww;
      if (null === Kw) return;
      const vw = [ow.position.x, ow.position.y, ow.position.z],
        Ow = [0, 2].map((ww => Math.floor((vw[ww] + Kw[ww]) / Dw.f.Ub))),
        Ww = ww.chunkGridCentre;
      if (null !== Ww && Ww.every(((ww, dw) => ww === Ow[dw]))) return;
      const Hw = null === (dw = null === (xw = ww.chunkGrid) || void 0 === xw ? void 0 : xw.isVisible) || void 0 === dw || dw;
      null === (sw = ww.chunkGrid) || void 0 === sw || sw.dispose();
      const [mw, Yw] = [0, 2].map(((ww, dw) => {
        const xw = [];
        for (let sw = Ow[dw] - jw; sw <= Ow[dw] + jw + 1; sw++) xw.push(sw * Dw.f.Ub - Kw[ww]);
        return xw
      })), tw = -Kw[1], Mw = [];
      for (const Sw of Yw) Mw.push([new Cw.b(mw[0], tw, Sw), new Cw.b(mw[mw.length - 1], tw, Sw)]);
      for (const Sw of mw) Mw.push([new Cw.b(Sw, tw, Yw[0]), new Cw.b(Sw, tw, Yw[Yw.length - 1])]);
      const nw = (0, bw.e)("Heatmap3DChunkGrid", {
        lines: Mw
      }, ww.xx);
      nw.color = new Sw.c(.45, .6, .78), nw.Nk = !1, nw.isVisible = Hw, ww.chunkGrid = nw, ww.chunkGridCentre = Ow, ww.needsRender = !0
    }

    function Lw(ww, dw, xw, sw) {
      ww.Qk("matrix", function(ww, dw) {
        const xw = new Float32Array(16 * dw);
        for (let sw = 0; sw < dw; sw++) {
          const dw = 16 * sw;
          xw[dw] = 1, xw[dw + 5] = 1, xw[dw + 10] = 1, xw[dw + 12] = ww[3 * sw], xw[dw + 13] = ww[3 * sw + 1], xw[dw + 14] = ww[3 * sw + 2], xw[dw + 15] = 1
        }
        return xw
      }(dw, sw), 16, !0), ww.Qk("color", xw, 4, !0), ww.isVisible = sw > 0
    }

    function gw(ww) {
      const {
        camera: dw,
        translucent: xw
      } = ww, sw = [dw.position.x, dw.position.y, dw.position.z], Kw = ww.translucentSortedFrom;
      if (null !== Kw && Math.hypot(sw[0] - Kw[0], sw[1] - Kw[1], sw[2] - Kw[2]) < Aw) return;
      ww.translucentSortedFrom = sw;
      const ow = new Float64Array(xw.count),
        vw = new Uint32Array(xw.count);
      for (let Sw = 0; Sw < xw.count; Sw++) {
        const ww = xw.Cp[3 * Sw] - sw[0],
          dw = xw.Cp[3 * Sw + 1] - sw[1],
          Kw = xw.Cp[3 * Sw + 2] - sw[2];
        ow[Sw] = ww * ww + dw * dw + Kw * Kw, vw[Sw] = Sw
      }
      vw.sort(((ww, dw) => ow[dw] - ow[ww]));
      const Ow = new Float32Array(3 * xw.count),
        Ww = new Float32Array(4 * xw.count);
      vw.forEach(((ww, dw) => {
        Ow.set(xw.Cp.subarray(3 * ww, 3 * ww + 3), 3 * dw), Ww.set(xw.colours.subarray(4 * ww, 4 * ww + 4), 4 * dw)
      })), Lw(ww.translucentCells, Ow, Ww, xw.count), ww.needsRender = !0
    }

    function wd(ww, dw) {
      const xw = (xw, sw, Kw) => new Cw.b(0 === xw ? ww[0] : dw[0], 0 === sw ? ww[1] : dw[1], 0 === Kw ? ww[2] : dw[2]),
        sw = [];
      for (const Kw of [0, 1])
        for (const ww of [0, 1]) sw.push([xw(0, Kw, ww), xw(1, Kw, ww)], [xw(Kw, 0, ww), xw(Kw, 1, ww)], [xw(Kw, ww, 0), xw(Kw, ww, 1)]);
      return sw
    }

    function dd(ww) {
      return [Math.sin(ww.heading) * Math.cos(ww.pitch), -Math.sin(ww.pitch), Math.cos(ww.heading) * Math.cos(ww.pitch)]
    }

    function xd(ww) {
      return [Math.cos(ww), 0, -Math.sin(ww)]
    }

    function sd(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: rw,
        pitch: lw
      };
      const Kw = [ww.max[0] - ww.min[0], ww.max[1] - ww.min[1], ww.max[2] - ww.min[2]],
        ow = dd(sw),
        vw = xd(sw.heading),
        Ow = Cd(ow, vw),
        Ww = Math.tan(xw / 2),
        Sw = Ww * dw;
      let Cw = 1;
      for (const Hw of [-Kw[0] / 2, Kw[0] / 2])
        for (const ww of [-Kw[1] / 2, Kw[1] / 2])
          for (const dw of [-Kw[2] / 2, Kw[2] / 2]) {
            const xw = [Hw, ww, dw],
              sw = Sd(xw, ow);
            Cw = Math.max(Cw, Math.abs(Sd(xw, vw)) / Sw - sw, Math.abs(Sd(xw, Ow)) / Ww - sw)
          }
      return {
        position: Od([ww.min[0] + Kw[0] / 2, ww.min[1] + Kw[1] / 2, ww.min[2] + Kw[2] / 2], Wd(ow, -Cw * kw)),
        heading: sw.heading,
        pitch: sw.pitch
      }
    }

    function Kd(ww, dw, xw) {
      const sw = vd(ww),
        Kw = vd(xw),
        ow = Od(ww.position, Wd(dw, -1)),
        vw = [0, 1, 2].reduce(((ww, dw) => Od(ww, Wd(Kw[dw], Sd(ow, sw[dw])))), [0, 0, 0]);
      return {
        position: Od(dw, vw),
        heading: xw.heading,
        pitch: xw.pitch
      }
    }

    function od(ww) {
      return Wd(Od(ww.min, ww.max), .5)
    }

    function vd(ww) {
      const dw = dd(ww),
        xw = xd(ww.heading);
      return [dw, xw, Cd(dw, xw)]
    }

    function Od(ww, dw) {
      return [ww[0] + dw[0], ww[1] + dw[1], ww[2] + dw[2]]
    }

    function Wd(ww, dw) {
      return [ww[0] * dw, ww[1] * dw, ww[2] * dw]
    }

    function Sd(ww, dw) {
      return ww[0] * dw[0] + ww[1] * dw[1] + ww[2] * dw[2]
    }

    function Cd(ww, dw) {
      return [ww[1] * dw[2] - ww[2] * dw[1], ww[2] * dw[0] - ww[0] * dw[2], ww[0] * dw[1] - ww[1] * dw[0]]
    }
  },
  42912: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw,
      e: () => Kw,
      g: () => bw,
      h: () => Hw,
      j: () => Ow,
      n: () => Dw,
      q: () => Yw,
      r: () => Sw,
      t: () => Ww,
      w: () => Cw
    });
    const sw = Math.PI / 2 - .001,
      Kw = .0066 * Math.PI / 180,
      ow = 2 * Math.PI,
      vw = 1e-9;

    function Ow(ww, dw) {
      dw.heading = ww.heading, dw.pitch = ww.pitch
    }

    function Ww(ww, dw) {
      const xw = dw - ww;
      return xw - ow * Math.floor((xw + Math.PI) / ow)
    }

    function Sw(ww) {
      if (!Number.isFinite(ww)) return ww;
      const dw = ww - ow * Math.floor(ww / ow);
      return dw < ow ? dw : 0
    }

    function Cw(ww, dw) {
      return ww + Ww(ww, dw)
    }

    function Hw(ww) {
      return Math.max(-sw, Math.min(sw, ww))
    }

    function bw(ww, dw, xw) {
      const sw = Math.cos(dw);
      return xw[0] = sw * Math.sin(ww), xw[1] = -Math.sin(dw), xw[2] = sw * Math.cos(ww), xw
    }

    function mw(ww, dw, xw, sw) {
      const Kw = Math.sqrt(ww * ww + xw * xw);
      return Kw < vw && Math.abs(dw) < vw || (Kw >= vw && (sw.heading = Math.atan2(ww, xw)), sw.pitch = Hw(Math.atan2(-dw, Kw) + 0)), sw
    }

    function Dw(ww, dw) {
      return mw(ww[0], ww[1], ww[2], dw)
    }

    function Yw(ww, dw, xw) {
      return mw(dw[0] - ww[0], dw[1] - ww[1], dw[2] - ww[2], xw)
    }
  },
  44332: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(4964),
      Kw = xw(4968);

    function ow() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function vw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ow;
      (0, Kw.s)(sw.i.PointerLock, sw.l.Releasing, 0, 0, 0), ww()
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
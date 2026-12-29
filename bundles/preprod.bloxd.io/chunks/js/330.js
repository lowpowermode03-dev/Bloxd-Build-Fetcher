export const id = 330;
export const ids = [330];
export const modules = {
  43722: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => rh
    });
    Bh(10084);
    var xh = Bh(52),
      Vh = Bh(43730),
      kh = Bh(43989),
      Oh = Bh(44097),
      vh = Bh(44126),
      Zh = Bh(44133),
      Rh = Bh(44217),
      nh = Bh(44225),
      oh = Bh(44234),
      Wh = Bh(44272),
      Th = (Bh(44279), Bh(734)),
      Hh = Bh(889),
      th = Bh(1467),
      fh = Bh(19),
      Xh = Bh(6195),
      Kh = Bh(1924),
      mh = Bh(1835),
      wh = Bh(10080),
      lh = Bh(10088),
      Ch = Bh(44282),
      ih = Bh(42866),
      Yh = Bh(1364);
    const Qh = 1.2,
      Lh = .2,
      ph = new Set(["Escape", "KeyG"]),
      dh = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Ih = "ArrowUp",
      Jh = new Set([...Object.keys(dh), Ih, "ArrowDown"]),
      Sh = 32,
      ah = 1,
      Nh = 10,
      gh = "F4",
      Fh = "Period",
      sh = Math.PI / 2 - .001,
      qh = Math.PI / 6,
      zh = Math.PI / 6,
      ch = 1.08,
      Dh = [{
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
      jh = 24,
      eh = 7,
      Gh = 4,
      yh = .01,
      Ph = 4;

    function rh(hh) {
      let {
        heatmap: bh,
        scale: Bh,
        fullyOpaqueFrom: ah,
        bounds: qh,
        fitBounds: zh,
        schematic: ch,
        controls: Dh,
        onStepTime: jh,
        onShowAllTime: eh,
        onTogglePlaying: Gh,
        getReadout: Ph = null
      } = hh;
      const {
        t: rh
      } = (0, th.D)(), {
        clientEscMenuOptions: kb
      } = (0, fh.m)(["clientEscMenuOptions"]), Zb = (0, xh.useRef)(null), Rb = (0, xh.useRef)(null), nb = (0, xh.useRef)(null), ob = (0, Xh.d)(Zb), [Wb, Tb] = (0, xh.useState)(!1), [Hb, tb] = (0, xh.useState)(!1), [fb, Xb] = (0, xh.useState)(!0), Kb = (0, xh.useRef)(!1), [mb, wb] = (0, xh.useState)(!1), lb = Hb || !fb && mb, [Cb, ib] = (0, xh.useState)(!1), [Yb, Qb] = (0, xh.useState)(!0), [Lb, pb] = (0, xh.useState)(null), db = qh.min, [Ib, Jb] = (0, xh.useState)(db);
      Ib[0] === db[0] && Ib[1] === db[1] && Ib[2] === db[2] || (Jb(db), null !== Lb && pb({
        ...Lb,
        position: Ob(Lb.position, Ob(Ib, vb(db, -1)))
      }));
      const Sb = (0, xh.useMemo)((() => function(hh) {
          return [hh.max[0] - hh.min[0] + 1, hh.max[1] - hh.min[1] + 1, hh.max[2] - hh.min[2] + 1]
        }(qh)), [qh]),
        ab = (0, xh.useMemo)((() => function(hh, bh) {
          const Bh = [],
            xh = [];
          for (const [Vh, kh] of Object.entries(hh.frequencies)) {
            const hh = Number(Vh);
            for (const [Vh, Oh] of Object.entries(kh)) {
              const kh = Number(Vh);
              for (const [Vh, vh] of Object.entries(Oh)) vh <= 0 || (Bh.push(hh - bh[0], kh - bh[1], Number(Vh) - bh[2]), xh.push(vh))
            }
          }
          return {
            positions: Int32Array.from(Bh),
            values: Float64Array.from(xh),
            count: xh.length
          }
        }(bh, db)), [bh, db]),
        Nb = Qh * kb.cameraFOV / 100,
        gb = ob.height > 0 ? ob.width / ob.height : 1,
        Fb = (0, xh.useMemo)((() => function(hh, bh) {
          return {
            min: [hh.min[0] - bh[0], hh.min[1] - bh[1], hh.min[2] - bh[2]],
            max: [hh.max[0] - bh[0] + 1, hh.max[1] - bh[1] + 1, hh.max[2] - bh[2] + 1]
          }
        }(zh, db)), [zh, db]),
        sb = Bb(Fb, gb, Nb),
        qb = null !== Lb && void 0 !== Lb ? Lb : sb,
        zb = (0, xh.useRef)({
          fittedView: sb,
          fieldOfView: Nb,
          mouseSensitivity: kb.mouseSensitivity,
          canLock: fb
        });
      zb.current = {
        fittedView: sb,
        fieldOfView: Nb,
        mouseSensitivity: kb.mouseSensitivity,
        canLock: fb
      };
      const cb = (0, xh.useMemo)((() => {
          if (!lb) return null;
          const hh = (hh, Bh, xh) => {
              var Vh, kh, Oh;
              return null !== (Vh = null === (kh = bh.frequencies[hh + db[0]]) || void 0 === kh || null === (Oh = kh[Bh + db[1]]) || void 0 === Oh ? void 0 : Oh[xh + db[2]]) && void 0 !== Vh ? Vh : 0
            },
            xh = function(hh, bh, Bh, xh) {
              let Vh = 0,
                kh = 1 / 0;
              for (const oh of [0, 1, 2]) {
                if (0 === bh[oh]) {
                  if (hh[oh] < 0 || hh[oh] > Bh[oh]) return null;
                  continue
                }
                const xh = (0 - hh[oh]) / bh[oh],
                  Oh = (Bh[oh] - hh[oh]) / bh[oh];
                Vh = Math.max(Vh, Math.min(xh, Oh)), kh = Math.min(kh, Math.max(xh, Oh))
              }
              if (Vh > kh) return null;
              const Oh = [0, 1, 2].map((xh => Math.min(Bh[xh] - 1, Math.max(0, Math.floor(hh[xh] + bh[xh] * Vh))))),
                vh = [0, 1, 2].map((hh => Math.sign(bh[hh]))),
                Zh = [0, 1, 2].map((Bh => {
                  if (0 === vh[Bh]) return 1 / 0;
                  return ((vh[Bh] > 0 ? Oh[Bh] + 1 : Oh[Bh]) - hh[Bh]) / bh[Bh]
                })),
                Rh = [0, 1, 2].map((hh => 0 === vh[hh] ? 1 / 0 : Math.abs(1 / bh[hh])));
              let nh = null;
              for (;;) {
                const hh = xh(Oh[0], Oh[1], Oh[2]);
                if (hh >= 1) return Oh;
                hh > 0 && (nh = [Oh[0], Oh[1], Oh[2]]);
                const bh = Zh[0] < Zh[1] ? Zh[0] < Zh[2] ? 0 : 2 : Zh[1] < Zh[2] ? 1 : 2;
                if (Zh[bh] > kh) return nh;
                if (Oh[bh] += vh[bh], Zh[bh] += Rh[bh], Oh[bh] < 0 || Oh[bh] >= Bh[bh]) return nh
              }
            }(qb.position, hb(qb), Sb, ((bh, xh, Vh) => (0, wh.y)(hh(bh, xh, Vh), Bh, ah)));
          return null === xh ? null : {
            x: xh[0] + db[0],
            y: xh[1] + db[1],
            z: xh[2] + db[2],
            value: hh(xh[0], xh[1], xh[2])
          }
        }), [lb, bh, db, qb, Sb, Bh, ah]),
        {
          keyHandlers: Db
        } = (0, lh.c)({
          isEnabled: lb,
          claimedKeyCodes: Jh,
          zN: hh => {
            pb((bh => function(hh, bh) {
              const Bh = [Math.sin(hh.heading), 0, Math.cos(hh.heading)],
                xh = Ob(Ob(vb(Bh, bh.forward), vb(bb(hh.heading), bh.right)), [0, bh.up, 0]);
              return {
                ...hh,
                position: Ob(hh.position, xh)
              }
            }(null !== bh && void 0 !== bh ? bh : zb.current.fittedView, hh)))
          },
          onZoomChange: ib
        });
      (0, xh.useEffect)((() => {
        const hh = Rb.current;
        if (!hh) return;
        let bh;
        try {
          bh = function(hh, bh) {
            const Bh = new Vh.e(hh, !0, {
                stencil: !1
              }, !0),
              xh = new kh.e(Bh),
              [Th, Hh, th] = wh.R;
            xh.clearColor = new Rh.e(Th / 255, Hh / 255, th / 255, 1);
            const fh = new Oh.e("Heatmap3DCamera", nh.b.Zero(), xh);
            fh.fov = bh, fh.minZ = .05;
            const Xh = new vh.d("Heatmap3DLight", new nh.b(.4, 1, -.6), xh);
            Xh.diffuse = Rh.c.White(), Xh.groundColor = Rh.c.Black(), Xh.specular = Rh.c.Black();
            const Kh = new Zh.d("Heatmap3DCellMaterial", xh);
            Kh.diffuseColor = new Rh.c(.4, .4, .4), Kh.emissiveColor = new Rh.c(.62, .62, .62), Kh.specularColor = Rh.c.Black();
            const mh = (0, oh.b)("Heatmap3DCells", {
              size: 1
            }, xh);
            mh.material = Kh, mh.iD = !1, mh.pD = !0, mh.isVisible = !1;
            const lh = (0, oh.b)("Heatmap3DTranslucentCells", {
              size: 1
            }, xh);
            lh.material = Kh, lh.hasVertexAlpha = !0, lh.iD = !1, lh.pD = !0, lh.isVisible = !1;
            const Ch = new Zh.d("Heatmap3DSchematicMaterial", xh);
            Ch.diffuseColor = new Rh.c(.6, .6, .6), Ch.emissiveColor = new Rh.c(.4, .4, .4), Ch.specularColor = Rh.c.Black();
            const ih = (0, oh.b)("Heatmap3DSchematicBlocks", {
              size: 1
            }, xh);
            ih.material = Ch, ih.iD = !1, ih.pD = !0, ih.isVisible = !1;
            const Yh = (0, Wh.d)("Heatmap3DTarget", {
              lines: uh([-.52, -.52, -.52], [.52, .52, .52])
            }, xh);
            return Yh.color = new Rh.c(.06, .14, .23), Yh.renderingGroupId = 1, Yh.iD = !1, Yh.isVisible = !1, {
              engine: Bh,
              KB: xh,
              camera: fh,
              cells: mh,
              translucentCells: lh,
              translucent: {
                hN: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: ih,
              targetOutline: Yh,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: bh,
              needsRender: !0
            }
          }(hh, zb.current.fieldOfView)
        } catch (Bh) {
          return console.error("Failed to start the 3D heatmap", Bh), void Tb(!0)
        }
        return nb.current = bh, bh.engine.runRenderLoop((() => {
          const hh = bh.camera;
          hh.fov !== bh.targetFieldOfView && (hh.fov += (bh.targetFieldOfView - hh.fov) * (hh.fov > bh.targetFieldOfView ? .3 : .2), Math.abs(bh.targetFieldOfView - hh.fov) < 5e-4 && (hh.fov = bh.targetFieldOfView), bh.needsRender = !0), bh.needsRender && (bh.KB.render(), bh.needsRender = !bh.KB.isReady() || !bh.engine.areAllEffectsReady())
        })), () => {
          nb.current = null, bh.engine.dispose()
        }
      }), []), (0, xh.useEffect)((() => {
        const hh = Rb.current;
        if (!hh) return;
        const bh = () => {
            Kb.current = !1, tb(document.pointerLockElement === hh)
          },
          Bh = () => {
            Kb.current && (Kb.current = !1, Xb(!1))
          },
          xh = bh => {
            const Bh = !zb.current.canLock && document.activeElement === hh && 0 !== (1 & bh.buttons);
            if (document.pointerLockElement !== hh && !Bh) return;
            const xh = zb.current.mouseSensitivity * ih.e;
            pb((hh => function(hh, bh, Bh) {
              const xh = 2 * Math.PI;
              return {
                ...hh,
                heading: ((hh.heading + bh) % xh + xh) % xh,
                pitch: Math.max(-sh, Math.min(sh, hh.pitch + Bh))
              }
            }(null !== hh && void 0 !== hh ? hh : zb.current.fittedView, bh.movementX * xh, bh.movementY * xh)))
          };
        return document.addEventListener("pointerlockchange", bh), document.addEventListener("pointerlockerror", Bh), document.addEventListener("pointermove", xh), () => {
          document.removeEventListener("pointerlockchange", bh), document.removeEventListener("pointerlockerror", Bh), document.removeEventListener("pointermove", xh), document.pointerLockElement === hh && (0, Ch.d)()
        }
      }), []), (0, xh.useEffect)((() => {
        const hh = nb.current;
        null !== hh && 0 !== ob.width && 0 !== ob.height && (hh.engine.resize(), hh.needsRender = !0)
      }), [ob.width, ob.height]), (0, xh.useEffect)((() => {
        const hh = nb.current;
        null !== hh && (hh.targetFieldOfView = Nb * (Cb ? Lh : 1))
      }), [Nb, Cb]), (0, xh.useEffect)((() => {
        const hh = nb.current;
        null !== hh && function(hh, bh, Bh, xh) {
          const Vh = [],
            kh = [],
            Oh = [],
            vh = [];
          for (let Zh = 0; Zh < bh.count; Zh++) {
            const hh = bh.values[Zh],
              Rh = (0, wh.y)(hh, Bh, xh);
            if (Rh <= 0) continue;
            const [nh, oh, Wh] = (0, wh.t)((0, wh.K)(hh, Bh)), Th = Rh >= 1;
            (Th ? Vh : Oh).push(bh.positions[3 * Zh] + .5, bh.positions[3 * Zh + 1] + .5, bh.positions[3 * Zh + 2] + .5), (Th ? kh : vh).push(nh / 255, oh / 255, Wh / 255, Rh)
          }
          Mh(hh.cells, Float32Array.from(Vh), Float32Array.from(kh), kh.length / 4), hh.translucent = {
            hN: Float32Array.from(Oh),
            colours: Float32Array.from(vh),
            count: vh.length / 4
          }, hh.translucentSortedFrom = null, Eh(hh), hh.needsRender = !0
        }(hh, ab, Bh, ah)
      }), [ab, Bh, ah]), (0, xh.useEffect)((() => {
        const hh = nb.current;
        null !== hh && function(hh, bh) {
          hh.chunkGridOrigin = bh, hh.chunkGridCentre = null, Ah(hh)
        }(hh, qh.min)
      }), [qh]), (0, xh.useEffect)((() => {
        const hh = nb.current;
        null !== hh && function(hh, bh, Bh) {
          const xh = [],
            Vh = [];
          if (null !== bh) {
            const {
              positions: hh,
              colours: kh,
              count: Oh
            } = bh.surface;
            for (let bh = 0; bh < Oh; bh++) {
              const Oh = [hh[3 * bh], hh[3 * bh + 1], hh[3 * bh + 2]];
              [0, 1, 2].every((hh => Oh[hh] >= Bh.min[hh] - Sh && Oh[hh] <= Bh.max[hh] + Sh)) && (xh.push(Oh[0] - Bh.min[0] + .5, Oh[1] - Bh.min[1] + .5, Oh[2] - Bh.min[2] + .5), Vh.push(kh[3 * bh] / 255, kh[3 * bh + 1] / 255, kh[3 * bh + 2] / 255, 1))
            }
          }
          Mh(hh.schematicBlocks, Float32Array.from(xh), Float32Array.from(Vh), Vh.length / 4), hh.needsRender = !0
        }(hh, ch, qh)
      }), [ch, qh]), (0, xh.useEffect)((() => {
        const hh = nb.current;
        null !== hh && null !== hh.chunkGrid && (hh.chunkGrid.isVisible = Yb, hh.needsRender = !0)
      }), [Yb, qh]), (0, xh.useEffect)((() => {
        const hh = nb.current;
        null !== hh && function(hh, bh, Bh) {
          const {
            camera: xh
          } = hh;
          xh.position.set(bh.position[0], bh.position[1], bh.position[2]), xh.rotation.set(bh.pitch, bh.heading, 0);
          const Vh = (Nh + 1) * Hh.l.KW * Math.sqrt(3);
          xh.maxZ = Math.max(Vh, Math.hypot(...Ob(bh.position, vb(Vb({
            min: [0, 0, 0],
            max: Bh
          }), -1))) + 2 * Math.hypot(...Bh)), Ah(hh), Eh(hh), hh.needsRender = !0
        }(hh, qb, Sb)
      }), [qb, Sb]), (0, xh.useEffect)((() => {
        const hh = nb.current;
        null !== hh && (hh.targetOutline.isVisible = null !== cb, null !== cb && hh.targetOutline.position.set(cb.x - db[0] + .5, cb.y - db[1] + .5, cb.z - db[2] + .5), hh.needsRender = !0)
      }), [cb, db]);
      return (0, Yh.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Zb,
        children: [(0, Yh.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          "data-click-sound": "off",
          ref: Rb,
          style: {
            width: `${ob.width}px`,
            height: `${ob.height}px`
          },
          tabIndex: 0,
          "aria-label": rh("3D heatmap"),
          onClick: () => {
            const hh = Rb.current;
            if (null === hh) return;
            if (hh.focus({
                preventScroll: !0
              }), Hb || !fb) return;
            const bh = hh.requestPointerLock();
            bh instanceof Promise ? bh.catch((hh => {
              hh instanceof DOMException && ("WrongDocumentError" === hh.name || "NotSupportedError" === hh.name) && Xb(!1)
            })) : Kb.current = !0
          },
          ...Db,
          onKeyDown: hh => {
            if (lb && ph.has(hh.code)) return hh.preventDefault(), void(() => {
              const hh = Rb.current;
              null !== hh && document.pointerLockElement === hh ? (0, Ch.d)() : null === hh || void 0 === hh || hh.blur()
            })();
            const bh = dh[hh.code];
            return lb && void 0 !== bh ? (hh.preventDefault(), void jh(bh)) : lb && (0, lh.b)("replayPlayPause", hh.code) && !(0, lh.b)("Zoom", hh.code) ? (hh.preventDefault(), void(hh.repeat || Gh())) : lb && hh.code === Ih ? (hh.preventDefault(), void eh()) : lb && hh.code === Fh ? (hh.preventDefault(), void pb(null)) : lb && hh.code === gh ? (hh.preventDefault(), void Qb((hh => !hh))) : void Db.onKeyDown(hh)
          },
          onFocus: () => {
            wb(!0)
          },
          onBlur: () => {
            wb(!1), Db.onBlur()
          }
        }), Wb && (0, Yh.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: rh("3D view isn't available in this browser.")
        }), lb && (0, Yh.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Yh.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: qb.position.map(((hh, bh) => (hh + db[bh]).toFixed(2))).join(" ")
        }), Yb && (0, Yh.jsx)(Uh, {
          heading: qb.heading,
          pitch: qb.pitch,
          onViewFrom: hh => {
            const bh = vb(hh, -1),
              Bh = 0 === bh[1] ? {
                heading: Math.atan2(bh[0], bh[2]),
                pitch: 0
              } : {
                heading: qb.heading,
                pitch: bh[1] < 0 ? sh : -sh
              };
            pb(Bb(Fb, gb, Nb, Bh))
          },
          onTurn: (hh, bh) => {
            pb((Bh => function(hh, bh, Bh, xh) {
              return xb(hh, bh, {
                heading: hh.heading + Bh * yh,
                pitch: Math.max(-sh, Math.min(sh, hh.pitch + xh * yh))
              })
            }(null !== Bh && void 0 !== Bh ? Bh : zb.current.fittedView, Vb(Fb), hh, bh)))
          },
          onFlip: () => {
            pb((hh => function(hh, bh) {
              return xb(hh, bh, {
                heading: hh.heading + Math.PI,
                pitch: -hh.pitch
              })
            }(null !== hh && void 0 !== hh ? hh : zb.current.fittedView, Vb(Fb))))
          }
        }), null !== cb && (0, Yh.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Ph ? rh("studio:heatmapBlockReadout", {
            x: cb.x,
            y: cb.y,
            z: cb.z,
            count: (0, Th.B)(cb.value)
          }) : Ph(cb.x, cb.y, cb.z, cb.value)
        }), (0, Yh.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Dh, (0, Yh.jsx)(Kh._, {
            active: null === Lb,
            onClick: () => {
              pb(null)
            },
            children: (0, Yh.jsx)(mh.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Uh(hh) {
      let {
        heading: bh,
        pitch: Bh,
        onViewFrom: Vh,
        onTurn: kh,
        onFlip: Oh
      } = hh;
      const {
        t: vh
      } = (0, th.D)(), Zh = (0, xh.useRef)(null), Rh = hb({
        heading: bh,
        pitch: Bh
      }), nh = bb(bh), oh = Rb(Rh, nh), Wh = jh + eh + 2, Th = Dh.flatMap((hh => [1, -1].map((bh => {
        const Bh = vb(hh.direction, bh);
        return {
          ...hh,
          sign: bh,
          direction: Bh,
          endX: Wh + Zb(Bh, nh) * jh,
          endY: Wh - Zb(Bh, oh) * jh,
          depth: Zb(Bh, Rh)
        }
      })))).sort(((hh, bh) => bh.depth - hh.depth));
      return (0, Yh.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * Wh,
        height: 2 * Wh,
        "aria-hidden": !0,
        onPointerDown: hh => {
          var bh, Bh;
          hh.currentTarget.setPointerCapture(hh.pointerId);
          const xh = hh.target,
            Vh = xh.getAttribute("data-end");
          Zh.current = {
            pointerId: hh.pointerId,
            x: hh.clientX,
            y: hh.clientY,
            travel: 0,
            side: null === Vh ? null : null !== (bh = null === (Bh = Th[Number(Vh)]) || void 0 === Bh ? void 0 : Bh.direction) && void 0 !== bh ? bh : null,
            isOnMiddle: xh.hasAttribute("data-middle")
          }
        },
        onPointerMove: hh => {
          const bh = Zh.current;
          if (null === bh || bh.pointerId !== hh.pointerId) return;
          const Bh = hh.clientX - bh.x,
            xh = hh.clientY - bh.y;
          bh.x = hh.clientX, bh.y = hh.clientY, bh.travel += Math.abs(Bh) + Math.abs(xh), bh.travel >= Ph && kh(Bh, xh)
        },
        onPointerUp: hh => {
          const bh = Zh.current;
          Zh.current = null, null === bh || bh.pointerId !== hh.pointerId || bh.travel >= Ph || (null !== bh.side ? Vh(bh.side) : bh.isOnMiddle && Oh())
        },
        onPointerCancel: () => {
          Zh.current = null
        },
        children: [Th.map(((hh, bh) => {
          const Bh = hh.sign > 0;
          return (0, Yh.jsxs)("g", {
            children: [(0, Yh.jsx)("line", {
              x1: Wh,
              y1: Wh,
              x2: hh.endX,
              y2: hh.endY,
              stroke: hh.colour,
              strokeOpacity: Bh ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Yh.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": bh,
              cx: hh.endX,
              cy: hh.endY,
              r: Bh ? eh : eh - 1,
              fill: hh.colour,
              fillOpacity: Bh ? 1 : .3,
              stroke: hh.colour,
              strokeWidth: Bh ? 0 : 1.5,
              children: (0, Yh.jsx)("title", {
                children: `${vh("View from")} ${Bh?"+":"\u2212"}${hh.name}`
              })
            }), Bh && (0, Yh.jsx)("text", {
              pointerEvents: "none",
              x: hh.endX,
              y: hh.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: hh.name
            })]
          }, `${Bh?"+":"-"}${hh.name}`)
        })), (0, Yh.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: Wh,
          cy: Wh,
          r: Gh,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Yh.jsx)("title", {
            children: vh("View from the opposite side")
          })
        })]
      })
    }

    function Ah(hh) {
      var bh, Bh, xh;
      const {
        chunkGridOrigin: Vh,
        camera: kh
      } = hh;
      if (null === Vh) return;
      const Oh = [kh.position.x, kh.position.y, kh.position.z],
        vh = [0, 2].map((hh => Math.floor((Oh[hh] + Vh[hh]) / Hh.l.KW))),
        Zh = hh.chunkGridCentre;
      if (null !== Zh && Zh.every(((hh, bh) => hh === vh[bh]))) return;
      const oh = null === (bh = null === (Bh = hh.chunkGrid) || void 0 === Bh ? void 0 : Bh.isVisible) || void 0 === bh || bh;
      null === (xh = hh.chunkGrid) || void 0 === xh || xh.dispose();
      const [Th, th] = [0, 2].map(((hh, bh) => {
        const Bh = [];
        for (let xh = vh[bh] - Nh; xh <= vh[bh] + Nh + 1; xh++) Bh.push(xh * Hh.l.KW - Vh[hh]);
        return Bh
      })), fh = -Vh[1], Xh = [];
      for (const Rh of th) Xh.push([new nh.b(Th[0], fh, Rh), new nh.b(Th[Th.length - 1], fh, Rh)]);
      for (const Rh of Th) Xh.push([new nh.b(Rh, fh, th[0]), new nh.b(Rh, fh, th[th.length - 1])]);
      const Kh = (0, Wh.d)("Heatmap3DChunkGrid", {
        lines: Xh
      }, hh.KB);
      Kh.color = new Rh.c(.45, .6, .78), Kh.iD = !1, Kh.isVisible = oh, hh.chunkGrid = Kh, hh.chunkGridCentre = vh, hh.needsRender = !0
    }

    function Mh(hh, bh, Bh, xh) {
      hh.dD("matrix", function(hh, bh) {
        const Bh = new Float32Array(16 * bh);
        for (let xh = 0; xh < bh; xh++) {
          const bh = 16 * xh;
          Bh[bh] = 1, Bh[bh + 5] = 1, Bh[bh + 10] = 1, Bh[bh + 12] = hh[3 * xh], Bh[bh + 13] = hh[3 * xh + 1], Bh[bh + 14] = hh[3 * xh + 2], Bh[bh + 15] = 1
        }
        return Bh
      }(bh, xh), 16, !0), hh.dD("color", Bh, 4, !0), hh.isVisible = xh > 0
    }

    function Eh(hh) {
      const {
        camera: bh,
        translucent: Bh
      } = hh, xh = [bh.position.x, bh.position.y, bh.position.z], Vh = hh.translucentSortedFrom;
      if (null !== Vh && Math.hypot(xh[0] - Vh[0], xh[1] - Vh[1], xh[2] - Vh[2]) < ah) return;
      hh.translucentSortedFrom = xh;
      const kh = new Float64Array(Bh.count),
        Oh = new Uint32Array(Bh.count);
      for (let Rh = 0; Rh < Bh.count; Rh++) {
        const hh = Bh.hN[3 * Rh] - xh[0],
          bh = Bh.hN[3 * Rh + 1] - xh[1],
          Vh = Bh.hN[3 * Rh + 2] - xh[2];
        kh[Rh] = hh * hh + bh * bh + Vh * Vh, Oh[Rh] = Rh
      }
      Oh.sort(((hh, bh) => kh[bh] - kh[hh]));
      const vh = new Float32Array(3 * Bh.count),
        Zh = new Float32Array(4 * Bh.count);
      Oh.forEach(((hh, bh) => {
        vh.set(Bh.hN.subarray(3 * hh, 3 * hh + 3), 3 * bh), Zh.set(Bh.colours.subarray(4 * hh, 4 * hh + 4), 4 * bh)
      })), Mh(hh.translucentCells, vh, Zh, Bh.count), hh.needsRender = !0
    }

    function uh(hh, bh) {
      const Bh = (Bh, xh, Vh) => new nh.b(0 === Bh ? hh[0] : bh[0], 0 === xh ? hh[1] : bh[1], 0 === Vh ? hh[2] : bh[2]),
        xh = [];
      for (const Vh of [0, 1])
        for (const hh of [0, 1]) xh.push([Bh(0, Vh, hh), Bh(1, Vh, hh)], [Bh(Vh, 0, hh), Bh(Vh, 1, hh)], [Bh(Vh, hh, 0), Bh(Vh, hh, 1)]);
      return xh
    }

    function hb(hh) {
      return [Math.sin(hh.heading) * Math.cos(hh.pitch), -Math.sin(hh.pitch), Math.cos(hh.heading) * Math.cos(hh.pitch)]
    }

    function bb(hh) {
      return [Math.cos(hh), 0, -Math.sin(hh)]
    }

    function Bb(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: qh,
        pitch: zh
      };
      const Vh = [hh.max[0] - hh.min[0], hh.max[1] - hh.min[1], hh.max[2] - hh.min[2]],
        kh = hb(xh),
        Oh = bb(xh.heading),
        vh = Rb(kh, Oh),
        Zh = Math.tan(Bh / 2),
        Rh = Zh * bh;
      let nh = 1;
      for (const oh of [-Vh[0] / 2, Vh[0] / 2])
        for (const hh of [-Vh[1] / 2, Vh[1] / 2])
          for (const bh of [-Vh[2] / 2, Vh[2] / 2]) {
            const Bh = [oh, hh, bh],
              xh = Zb(Bh, kh);
            nh = Math.max(nh, Math.abs(Zb(Bh, Oh)) / Rh - xh, Math.abs(Zb(Bh, vh)) / Zh - xh)
          }
      return {
        position: Ob([hh.min[0] + Vh[0] / 2, hh.min[1] + Vh[1] / 2, hh.min[2] + Vh[2] / 2], vb(kh, -nh * ch)),
        heading: xh.heading,
        pitch: xh.pitch
      }
    }

    function xb(hh, bh, Bh) {
      const xh = kb(hh),
        Vh = kb(Bh),
        kh = Ob(hh.position, vb(bh, -1)),
        Oh = [0, 1, 2].reduce(((hh, bh) => Ob(hh, vb(Vh[bh], Zb(kh, xh[bh])))), [0, 0, 0]);
      return {
        position: Ob(bh, Oh),
        heading: Bh.heading,
        pitch: Bh.pitch
      }
    }

    function Vb(hh) {
      return vb(Ob(hh.min, hh.max), .5)
    }

    function kb(hh) {
      const bh = hb(hh),
        Bh = bb(hh.heading);
      return [bh, Bh, Rb(bh, Bh)]
    }

    function Ob(hh, bh) {
      return [hh[0] + bh[0], hh[1] + bh[1], hh[2] + bh[2]]
    }

    function vb(hh, bh) {
      return [hh[0] * bh, hh[1] * bh, hh[2] * bh]
    }

    function Zb(hh, bh) {
      return hh[0] * bh[0] + hh[1] * bh[1] + hh[2] * bh[2]
    }

    function Rb(hh, bh) {
      return [hh[1] * bh[2] - hh[2] * bh[1], hh[2] * bh[0] - hh[0] * bh[2], hh[0] * bh[1] - hh[1] * bh[0]]
    }
  },
  42866: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      e: () => Vh,
      f: () => Wh,
      i: () => oh,
      j: () => vh,
      n: () => Hh,
      o: () => th,
      r: () => Rh,
      u: () => Zh,
      v: () => nh
    });
    const xh = Math.PI / 2 - .001,
      Vh = .0066 * Math.PI / 180,
      kh = 2 * Math.PI,
      Oh = 1e-9;

    function vh(hh, bh) {
      bh.heading = hh.heading, bh.pitch = hh.pitch
    }

    function Zh(hh, bh) {
      const Bh = bh - hh;
      return Bh - kh * Math.floor((Bh + Math.PI) / kh)
    }

    function Rh(hh) {
      if (!Number.isFinite(hh)) return hh;
      const bh = hh - kh * Math.floor(hh / kh);
      return bh < kh ? bh : 0
    }

    function nh(hh, bh) {
      return hh + Zh(hh, bh)
    }

    function oh(hh) {
      return Math.max(-xh, Math.min(xh, hh))
    }

    function Wh(hh, bh, Bh) {
      const xh = Math.cos(bh);
      return Bh[0] = xh * Math.sin(hh), Bh[1] = -Math.sin(bh), Bh[2] = xh * Math.cos(hh), Bh
    }

    function Th(hh, bh, Bh, xh) {
      const Vh = Math.sqrt(hh * hh + Bh * Bh);
      return Vh < Oh && Math.abs(bh) < Oh || (Vh >= Oh && (xh.heading = Math.atan2(hh, Bh)), xh.pitch = oh(Math.atan2(-bh, Vh) + 0)), xh
    }

    function Hh(hh, bh) {
      return Th(hh[0], hh[1], hh[2], bh)
    }

    function th(hh, bh, Bh) {
      return Th(bh[0] - hh[0], bh[1] - hh[1], bh[2] - hh[2], Bh)
    }
  },
  44282: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh
    });
    var xh = Bh(4835),
      Vh = Bh(4843);

    function kh() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Oh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kh;
      (0, Vh.w)(xh.j.PointerLock, xh.n.Releasing, 0, 0, 0), hh()
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
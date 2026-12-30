export const id = 330;
export const ids = [330];
export const modules = {
  44063: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => fm
    });
    Um(10243);
    var dm = Um(50),
      xm = Um(44070),
      Am = Um(44318),
      Dm = Um(44453),
      Bm = Um(44478),
      Pm = Um(44484),
      Lm = Um(44561),
      Fm = Um(44564),
      hm = Um(44568),
      bm = Um(44611),
      am = (Um(44619), Um(780)),
      km = Um(911),
      Rm = Um(1471),
      lm = Um(14),
      Im = Um(6308),
      Nm = Um(1946),
      sm = Um(1844),
      pm = Um(10239),
      Mm = Um(10245),
      Km = Um(44627),
      Qm = Um(43187),
      qm = Um(1361);
    const cm = 1.2,
      Xm = .2,
      tm = new Set(["Escape", "KeyG"]),
      jm = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Zm = "ArrowUp",
      Cm = new Set([...Object.keys(jm), Zm, "ArrowDown"]),
      nm = 32,
      om = 1,
      zm = 10,
      Jm = "F4",
      um = "Period",
      Tm = Math.PI / 2 - .001,
      em = Math.PI / 6,
      Sm = Math.PI / 6,
      rm = 1.08,
      gm = [{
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
      ym = 24,
      Em = 7,
      Vm = 4,
      Wm = .01,
      Om = 4;

    function fm(mm) {
      let {
        heatmap: Hm,
        scale: Um,
        fullyOpaqueFrom: om,
        bounds: em,
        fitBounds: Sm,
        schematic: rm,
        controls: gm,
        onStepTime: ym,
        onShowAllTime: Em,
        onTogglePlaying: Vm,
        getReadout: Om = null
      } = mm;
      const {
        t: fm
      } = (0, Rm.I)(), {
        clientEscMenuOptions: DH
      } = (0, lm.l)(["clientEscMenuOptions"]), LH = (0, dm.useRef)(null), FH = (0, dm.useRef)(null), hH = (0, dm.useRef)(null), bH = (0, Im.e)(LH), [aH, kH] = (0, dm.useState)(!1), [RH, lH] = (0, dm.useState)(!1), [IH, NH] = (0, dm.useState)(!0), sH = (0, dm.useRef)(!1), [pH, MH] = (0, dm.useState)(!1), KH = RH || !IH && pH, [QH, qH] = (0, dm.useState)(!1), [cH, vH] = (0, dm.useState)(!0), [XH, tH] = (0, dm.useState)(null), jH = em.min, [ZH, CH] = (0, dm.useState)(jH);
      ZH[0] === jH[0] && ZH[1] === jH[1] && ZH[2] === jH[2] || (CH(jH), null !== XH && tH({
        ...XH,
        position: BH(XH.position, BH(ZH, PH(jH, -1)))
      }));
      const nH = (0, dm.useMemo)((() => function(mm) {
          return [mm.max[0] - mm.min[0] + 1, mm.max[1] - mm.min[1] + 1, mm.max[2] - mm.min[2] + 1]
        }(em)), [em]),
        oH = (0, dm.useMemo)((() => function(mm, Hm) {
          const Um = [],
            dm = [];
          for (const [xm, Am] of Object.entries(mm.frequencies)) {
            const mm = Number(xm);
            for (const [xm, Dm] of Object.entries(Am)) {
              const Am = Number(xm);
              for (const [xm, Bm] of Object.entries(Dm)) Bm <= 0 || (Um.push(mm - Hm[0], Am - Hm[1], Number(xm) - Hm[2]), dm.push(Bm))
            }
          }
          return {
            positions: Int32Array.from(Um),
            values: Float64Array.from(dm),
            count: dm.length
          }
        }(Hm, jH)), [Hm, jH]),
        zH = cm * DH.cameraFOV / 100,
        JH = bH.height > 0 ? bH.width / bH.height : 1,
        uH = (0, dm.useMemo)((() => function(mm, Hm) {
          return {
            min: [mm.min[0] - Hm[0], mm.min[1] - Hm[1], mm.min[2] - Hm[2]],
            max: [mm.max[0] - Hm[0] + 1, mm.max[1] - Hm[1] + 1, mm.max[2] - Hm[2] + 1]
          }
        }(Sm, jH)), [Sm, jH]),
        TH = dH(uH, JH, zH),
        eH = null !== XH && void 0 !== XH ? XH : TH,
        SH = (0, dm.useRef)({
          fittedView: TH,
          fieldOfView: zH,
          mouseSensitivity: DH.mouseSensitivity,
          canLock: IH
        });
      SH.current = {
        fittedView: TH,
        fieldOfView: zH,
        mouseSensitivity: DH.mouseSensitivity,
        canLock: IH
      };
      const rH = (0, dm.useMemo)((() => {
          if (!KH) return null;
          const mm = (mm, Um, dm) => {
              var xm, Am, Dm;
              return null !== (xm = null === (Am = Hm.frequencies[mm + jH[0]]) || void 0 === Am || null === (Dm = Am[Um + jH[1]]) || void 0 === Dm ? void 0 : Dm[dm + jH[2]]) && void 0 !== xm ? xm : 0
            },
            dm = function(mm, Hm, Um, dm) {
              let xm = 0,
                Am = 1 / 0;
              for (const hm of [0, 1, 2]) {
                if (0 === Hm[hm]) {
                  if (mm[hm] < 0 || mm[hm] > Um[hm]) return null;
                  continue
                }
                const dm = (0 - mm[hm]) / Hm[hm],
                  Dm = (Um[hm] - mm[hm]) / Hm[hm];
                xm = Math.max(xm, Math.min(dm, Dm)), Am = Math.min(Am, Math.max(dm, Dm))
              }
              if (xm > Am) return null;
              const Dm = [0, 1, 2].map((dm => Math.min(Um[dm] - 1, Math.max(0, Math.floor(mm[dm] + Hm[dm] * xm))))),
                Bm = [0, 1, 2].map((mm => Math.sign(Hm[mm]))),
                Pm = [0, 1, 2].map((Um => {
                  if (0 === Bm[Um]) return 1 / 0;
                  return ((Bm[Um] > 0 ? Dm[Um] + 1 : Dm[Um]) - mm[Um]) / Hm[Um]
                })),
                Lm = [0, 1, 2].map((mm => 0 === Bm[mm] ? 1 / 0 : Math.abs(1 / Hm[mm])));
              let Fm = null;
              for (;;) {
                const mm = dm(Dm[0], Dm[1], Dm[2]);
                if (mm >= 1) return Dm;
                mm > 0 && (Fm = [Dm[0], Dm[1], Dm[2]]);
                const Hm = Pm[0] < Pm[1] ? Pm[0] < Pm[2] ? 0 : 2 : Pm[1] < Pm[2] ? 1 : 2;
                if (Pm[Hm] > Am) return Fm;
                if (Dm[Hm] += Bm[Hm], Pm[Hm] += Lm[Hm], Dm[Hm] < 0 || Dm[Hm] >= Um[Hm]) return Fm
              }
            }(eH.position, HH(eH), nH, ((Hm, dm, xm) => (0, pm.u)(mm(Hm, dm, xm), Um, om)));
          return null === dm ? null : {
            x: dm[0] + jH[0],
            y: dm[1] + jH[1],
            z: dm[2] + jH[2],
            value: mm(dm[0], dm[1], dm[2])
          }
        }), [KH, Hm, jH, eH, nH, Um, om]),
        {
          keyHandlers: gH
        } = (0, Mm.g)({
          isEnabled: KH,
          claimedKeyCodes: Cm,
          LJ: mm => {
            tH((Hm => function(mm, Hm) {
              const Um = [Math.sin(mm.heading), 0, Math.cos(mm.heading)],
                dm = BH(BH(PH(Um, Hm.forward), PH(UH(mm.heading), Hm.right)), [0, Hm.up, 0]);
              return {
                ...mm,
                position: BH(mm.position, dm)
              }
            }(null !== Hm && void 0 !== Hm ? Hm : SH.current.fittedView, mm)))
          },
          onZoomChange: qH
        });
      (0, dm.useEffect)((() => {
        const mm = FH.current;
        if (!mm) return;
        let Hm;
        try {
          Hm = function(mm, Hm) {
            const Um = new xm.b(mm, !0, {
                stencil: !1
              }, !0),
              dm = new Am.e(Um),
              [am, km, Rm] = pm.N;
            dm.clearColor = new Lm.i(am / 255, km / 255, Rm / 255, 1);
            const lm = new Dm.c("Heatmap3DCamera", Fm.b.Zero(), dm);
            lm.fov = Hm, lm.minZ = .05;
            const Im = new Bm.b("Heatmap3DLight", new Fm.b(.4, 1, -.6), dm);
            Im.diffuse = Lm.e.White(), Im.groundColor = Lm.e.Black(), Im.specular = Lm.e.Black();
            const Nm = new Pm.b("Heatmap3DCellMaterial", dm);
            Nm.diffuseColor = new Lm.e(.4, .4, .4), Nm.emissiveColor = new Lm.e(.62, .62, .62), Nm.specularColor = Lm.e.Black();
            const sm = (0, hm.e)("Heatmap3DCells", {
              size: 1
            }, dm);
            sm.material = Nm, sm.jy = !1, sm.Sy = !0, sm.isVisible = !1;
            const Mm = (0, hm.e)("Heatmap3DTranslucentCells", {
              size: 1
            }, dm);
            Mm.material = Nm, Mm.hasVertexAlpha = !0, Mm.jy = !1, Mm.Sy = !0, Mm.isVisible = !1;
            const Km = new Pm.b("Heatmap3DSchematicMaterial", dm);
            Km.diffuseColor = new Lm.e(.6, .6, .6), Km.emissiveColor = new Lm.e(.4, .4, .4), Km.specularColor = Lm.e.Black();
            const Qm = (0, hm.e)("Heatmap3DSchematicBlocks", {
              size: 1
            }, dm);
            Qm.material = Km, Qm.jy = !1, Qm.Sy = !0, Qm.isVisible = !1;
            const qm = (0, bm.e)("Heatmap3DTarget", {
              lines: mH([-.52, -.52, -.52], [.52, .52, .52])
            }, dm);
            return qm.color = new Lm.e(.06, .14, .23), qm.renderingGroupId = 1, qm.jy = !1, qm.isVisible = !1, {
              engine: Um,
              xx: dm,
              camera: lm,
              cells: sm,
              translucentCells: Mm,
              translucent: {
                zC: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Qm,
              targetOutline: qm,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Hm,
              needsRender: !0
            }
          }(mm, SH.current.fieldOfView)
        } catch (Um) {
          return console.error("Failed to start the 3D heatmap", Um), void kH(!0)
        }
        return hH.current = Hm, Hm.engine.runRenderLoop((() => {
          const mm = Hm.camera;
          mm.fov !== Hm.targetFieldOfView && (mm.fov += (Hm.targetFieldOfView - mm.fov) * (mm.fov > Hm.targetFieldOfView ? .3 : .2), Math.abs(Hm.targetFieldOfView - mm.fov) < 5e-4 && (mm.fov = Hm.targetFieldOfView), Hm.needsRender = !0), Hm.needsRender && (Hm.xx.render(), Hm.needsRender = !Hm.xx.isReady() || !Hm.engine.areAllEffectsReady())
        })), () => {
          hH.current = null, Hm.engine.dispose()
        }
      }), []), (0, dm.useEffect)((() => {
        const mm = FH.current;
        if (!mm) return;
        const Hm = () => {
            sH.current = !1, lH(document.pointerLockElement === mm)
          },
          Um = () => {
            sH.current && (sH.current = !1, NH(!1))
          },
          dm = Hm => {
            const Um = !SH.current.canLock && document.activeElement === mm && 0 !== (1 & Hm.buttons);
            if (document.pointerLockElement !== mm && !Um) return;
            const dm = SH.current.mouseSensitivity * Qm.h;
            tH((mm => function(mm, Hm, Um) {
              const dm = 2 * Math.PI;
              return {
                ...mm,
                heading: ((mm.heading + Hm) % dm + dm) % dm,
                pitch: Math.max(-Tm, Math.min(Tm, mm.pitch + Um))
              }
            }(null !== mm && void 0 !== mm ? mm : SH.current.fittedView, Hm.movementX * dm, Hm.movementY * dm)))
          };
        return document.addEventListener("pointerlockchange", Hm), document.addEventListener("pointerlockerror", Um), document.addEventListener("pointermove", dm), () => {
          document.removeEventListener("pointerlockchange", Hm), document.removeEventListener("pointerlockerror", Um), document.removeEventListener("pointermove", dm), document.pointerLockElement === mm && (0, Km.c)()
        }
      }), []), (0, dm.useEffect)((() => {
        const mm = hH.current;
        null !== mm && 0 !== bH.width && 0 !== bH.height && (mm.engine.resize(), mm.needsRender = !0)
      }), [bH.width, bH.height]), (0, dm.useEffect)((() => {
        const mm = hH.current;
        null !== mm && (mm.targetFieldOfView = zH * (QH ? Xm : 1))
      }), [zH, QH]), (0, dm.useEffect)((() => {
        const mm = hH.current;
        null !== mm && function(mm, Hm, Um, dm) {
          const xm = [],
            Am = [],
            Dm = [],
            Bm = [];
          for (let Pm = 0; Pm < Hm.count; Pm++) {
            const mm = Hm.values[Pm],
              Lm = (0, pm.u)(mm, Um, dm);
            if (Lm <= 0) continue;
            const [Fm, hm, bm] = (0, pm.o)((0, pm.D)(mm, Um)), am = Lm >= 1;
            (am ? xm : Dm).push(Hm.positions[3 * Pm] + .5, Hm.positions[3 * Pm + 1] + .5, Hm.positions[3 * Pm + 2] + .5), (am ? Am : Bm).push(Fm / 255, hm / 255, bm / 255, Lm)
          }
          Ym(mm.cells, Float32Array.from(xm), Float32Array.from(Am), Am.length / 4), mm.translucent = {
            zC: Float32Array.from(Dm),
            colours: Float32Array.from(Bm),
            count: Bm.length / 4
          }, mm.translucentSortedFrom = null, im(mm), mm.needsRender = !0
        }(mm, oH, Um, om)
      }), [oH, Um, om]), (0, dm.useEffect)((() => {
        const mm = hH.current;
        null !== mm && function(mm, Hm) {
          mm.chunkGridOrigin = Hm, mm.chunkGridCentre = null, wm(mm)
        }(mm, em.min)
      }), [em]), (0, dm.useEffect)((() => {
        const mm = hH.current;
        null !== mm && function(mm, Hm, Um) {
          const dm = [],
            xm = [];
          if (null !== Hm) {
            const {
              positions: mm,
              colours: Am,
              count: Dm
            } = Hm.surface;
            for (let Hm = 0; Hm < Dm; Hm++) {
              const Dm = [mm[3 * Hm], mm[3 * Hm + 1], mm[3 * Hm + 2]];
              [0, 1, 2].every((mm => Dm[mm] >= Um.min[mm] - nm && Dm[mm] <= Um.max[mm] + nm)) && (dm.push(Dm[0] - Um.min[0] + .5, Dm[1] - Um.min[1] + .5, Dm[2] - Um.min[2] + .5), xm.push(Am[3 * Hm] / 255, Am[3 * Hm + 1] / 255, Am[3 * Hm + 2] / 255, 1))
            }
          }
          Ym(mm.schematicBlocks, Float32Array.from(dm), Float32Array.from(xm), xm.length / 4), mm.needsRender = !0
        }(mm, rm, em)
      }), [rm, em]), (0, dm.useEffect)((() => {
        const mm = hH.current;
        null !== mm && null !== mm.chunkGrid && (mm.chunkGrid.isVisible = cH, mm.needsRender = !0)
      }), [cH, em]), (0, dm.useEffect)((() => {
        const mm = hH.current;
        null !== mm && function(mm, Hm, Um) {
          const {
            camera: dm
          } = mm;
          dm.position.set(Hm.position[0], Hm.position[1], Hm.position[2]), dm.rotation.set(Hm.pitch, Hm.heading, 0);
          const xm = (zm + 1) * km.h.Bb * Math.sqrt(3);
          dm.maxZ = Math.max(xm, Math.hypot(...BH(Hm.position, PH(AH({
            min: [0, 0, 0],
            max: Um
          }), -1))) + 2 * Math.hypot(...Um)), wm(mm), im(mm), mm.needsRender = !0
        }(mm, eH, nH)
      }), [eH, nH]), (0, dm.useEffect)((() => {
        const mm = hH.current;
        null !== mm && (mm.targetOutline.isVisible = null !== rH, null !== rH && mm.targetOutline.position.set(rH.x - jH[0] + .5, rH.y - jH[1] + .5, rH.z - jH[2] + .5), mm.needsRender = !0)
      }), [rH, jH]);
      return (0, qm.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: LH,
        children: [(0, qm.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          "data-click-sound": "off",
          ref: FH,
          style: {
            width: `${bH.width}px`,
            height: `${bH.height}px`
          },
          tabIndex: 0,
          "aria-label": fm("3D heatmap"),
          onClick: () => {
            const mm = FH.current;
            if (null === mm) return;
            if (mm.focus({
                preventScroll: !0
              }), RH || !IH) return;
            const Hm = mm.requestPointerLock();
            Hm instanceof Promise ? Hm.catch((mm => {
              mm instanceof DOMException && ("WrongDocumentError" === mm.name || "NotSupportedError" === mm.name) && NH(!1)
            })) : sH.current = !0
          },
          ...gH,
          onKeyDown: mm => {
            if (KH && tm.has(mm.code)) return mm.preventDefault(), void(() => {
              const mm = FH.current;
              null !== mm && document.pointerLockElement === mm ? (0, Km.c)() : null === mm || void 0 === mm || mm.blur()
            })();
            const Hm = jm[mm.code];
            return KH && void 0 !== Hm ? (mm.preventDefault(), void ym(Hm)) : KH && (0, Mm.e)("replayPlayPause", mm.code) && !(0, Mm.e)("Zoom", mm.code) ? (mm.preventDefault(), void(mm.repeat || Vm())) : KH && mm.code === Zm ? (mm.preventDefault(), void Em()) : KH && mm.code === um ? (mm.preventDefault(), void tH(null)) : KH && mm.code === Jm ? (mm.preventDefault(), void vH((mm => !mm))) : void gH.onKeyDown(mm)
          },
          onFocus: () => {
            MH(!0)
          },
          onBlur: () => {
            MH(!1), gH.onBlur()
          }
        }), aH && (0, qm.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: fm("3D view isn't available in this browser.")
        }), KH && (0, qm.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, qm.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: eH.position.map(((mm, Hm) => (mm + jH[Hm]).toFixed(2))).join(" ")
        }), cH && (0, qm.jsx)(Gm, {
          heading: eH.heading,
          pitch: eH.pitch,
          onViewFrom: mm => {
            const Hm = PH(mm, -1),
              Um = 0 === Hm[1] ? {
                heading: Math.atan2(Hm[0], Hm[2]),
                pitch: 0
              } : {
                heading: eH.heading,
                pitch: Hm[1] < 0 ? Tm : -Tm
              };
            tH(dH(uH, JH, zH, Um))
          },
          onTurn: (mm, Hm) => {
            tH((Um => function(mm, Hm, Um, dm) {
              return xH(mm, Hm, {
                heading: mm.heading + Um * Wm,
                pitch: Math.max(-Tm, Math.min(Tm, mm.pitch + dm * Wm))
              })
            }(null !== Um && void 0 !== Um ? Um : SH.current.fittedView, AH(uH), mm, Hm)))
          },
          onFlip: () => {
            tH((mm => function(mm, Hm) {
              return xH(mm, Hm, {
                heading: mm.heading + Math.PI,
                pitch: -mm.pitch
              })
            }(null !== mm && void 0 !== mm ? mm : SH.current.fittedView, AH(uH))))
          }
        }), null !== rH && (0, qm.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Om ? fm("studio:heatmapBlockReadout", {
            x: rH.x,
            y: rH.y,
            z: rH.z,
            count: (0, am.K)(rH.value)
          }) : Om(rH.x, rH.y, rH.z, rH.value)
        }), (0, qm.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [gm, (0, qm.jsx)(Nm.X, {
            active: null === XH,
            onClick: () => {
              tH(null)
            },
            children: (0, qm.jsx)(sm.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Gm(mm) {
      let {
        heading: Hm,
        pitch: Um,
        onViewFrom: xm,
        onTurn: Am,
        onFlip: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Rm.I)(), Pm = (0, dm.useRef)(null), Lm = HH({
        heading: Hm,
        pitch: Um
      }), Fm = UH(Hm), hm = FH(Lm, Fm), bm = ym + Em + 2, am = gm.flatMap((mm => [1, -1].map((Hm => {
        const Um = PH(mm.direction, Hm);
        return {
          ...mm,
          sign: Hm,
          direction: Um,
          endX: bm + LH(Um, Fm) * ym,
          endY: bm - LH(Um, hm) * ym,
          depth: LH(Um, Lm)
        }
      })))).sort(((mm, Hm) => Hm.depth - mm.depth));
      return (0, qm.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * bm,
        height: 2 * bm,
        "aria-hidden": !0,
        onPointerDown: mm => {
          var Hm, Um;
          mm.currentTarget.setPointerCapture(mm.pointerId);
          const dm = mm.target,
            xm = dm.getAttribute("data-end");
          Pm.current = {
            pointerId: mm.pointerId,
            x: mm.clientX,
            y: mm.clientY,
            travel: 0,
            side: null === xm ? null : null !== (Hm = null === (Um = am[Number(xm)]) || void 0 === Um ? void 0 : Um.direction) && void 0 !== Hm ? Hm : null,
            isOnMiddle: dm.hasAttribute("data-middle")
          }
        },
        onPointerMove: mm => {
          const Hm = Pm.current;
          if (null === Hm || Hm.pointerId !== mm.pointerId) return;
          const Um = mm.clientX - Hm.x,
            dm = mm.clientY - Hm.y;
          Hm.x = mm.clientX, Hm.y = mm.clientY, Hm.travel += Math.abs(Um) + Math.abs(dm), Hm.travel >= Om && Am(Um, dm)
        },
        onPointerUp: mm => {
          const Hm = Pm.current;
          Pm.current = null, null === Hm || Hm.pointerId !== mm.pointerId || Hm.travel >= Om || (null !== Hm.side ? xm(Hm.side) : Hm.isOnMiddle && Dm())
        },
        onPointerCancel: () => {
          Pm.current = null
        },
        children: [am.map(((mm, Hm) => {
          const Um = mm.sign > 0;
          return (0, qm.jsxs)("g", {
            children: [(0, qm.jsx)("line", {
              x1: bm,
              y1: bm,
              x2: mm.endX,
              y2: mm.endY,
              stroke: mm.colour,
              strokeOpacity: Um ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, qm.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Hm,
              cx: mm.endX,
              cy: mm.endY,
              r: Um ? Em : Em - 1,
              fill: mm.colour,
              fillOpacity: Um ? 1 : .3,
              stroke: mm.colour,
              strokeWidth: Um ? 0 : 1.5,
              children: (0, qm.jsx)("title", {
                children: `${Bm("View from")} ${Um?"+":"\u2212"}${mm.name}`
              })
            }), Um && (0, qm.jsx)("text", {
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
          }, `${Um?"+":"-"}${mm.name}`)
        })), (0, qm.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: bm,
          cy: bm,
          r: Vm,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, qm.jsx)("title", {
            children: Bm("View from the opposite side")
          })
        })]
      })
    }

    function wm(mm) {
      var Hm, Um, dm;
      const {
        chunkGridOrigin: xm,
        camera: Am
      } = mm;
      if (null === xm) return;
      const Dm = [Am.position.x, Am.position.y, Am.position.z],
        Bm = [0, 2].map((mm => Math.floor((Dm[mm] + xm[mm]) / km.h.Bb))),
        Pm = mm.chunkGridCentre;
      if (null !== Pm && Pm.every(((mm, Hm) => mm === Bm[Hm]))) return;
      const hm = null === (Hm = null === (Um = mm.chunkGrid) || void 0 === Um ? void 0 : Um.isVisible) || void 0 === Hm || Hm;
      null === (dm = mm.chunkGrid) || void 0 === dm || dm.dispose();
      const [am, Rm] = [0, 2].map(((mm, Hm) => {
        const Um = [];
        for (let dm = Bm[Hm] - zm; dm <= Bm[Hm] + zm + 1; dm++) Um.push(dm * km.h.Bb - xm[mm]);
        return Um
      })), lm = -xm[1], Im = [];
      for (const Lm of Rm) Im.push([new Fm.b(am[0], lm, Lm), new Fm.b(am[am.length - 1], lm, Lm)]);
      for (const Lm of am) Im.push([new Fm.b(Lm, lm, Rm[0]), new Fm.b(Lm, lm, Rm[Rm.length - 1])]);
      const Nm = (0, bm.e)("Heatmap3DChunkGrid", {
        lines: Im
      }, mm.xx);
      Nm.color = new Lm.e(.45, .6, .78), Nm.jy = !1, Nm.isVisible = hm, mm.chunkGrid = Nm, mm.chunkGridCentre = Bm, mm.needsRender = !0
    }

    function Ym(mm, Hm, Um, dm) {
      mm.Ey("matrix", function(mm, Hm) {
        const Um = new Float32Array(16 * Hm);
        for (let dm = 0; dm < Hm; dm++) {
          const Hm = 16 * dm;
          Um[Hm] = 1, Um[Hm + 5] = 1, Um[Hm + 10] = 1, Um[Hm + 12] = mm[3 * dm], Um[Hm + 13] = mm[3 * dm + 1], Um[Hm + 14] = mm[3 * dm + 2], Um[Hm + 15] = 1
        }
        return Um
      }(Hm, dm), 16, !0), mm.Ey("color", Um, 4, !0), mm.isVisible = dm > 0
    }

    function im(mm) {
      const {
        camera: Hm,
        translucent: Um
      } = mm, dm = [Hm.position.x, Hm.position.y, Hm.position.z], xm = mm.translucentSortedFrom;
      if (null !== xm && Math.hypot(dm[0] - xm[0], dm[1] - xm[1], dm[2] - xm[2]) < om) return;
      mm.translucentSortedFrom = dm;
      const Am = new Float64Array(Um.count),
        Dm = new Uint32Array(Um.count);
      for (let Lm = 0; Lm < Um.count; Lm++) {
        const mm = Um.zC[3 * Lm] - dm[0],
          Hm = Um.zC[3 * Lm + 1] - dm[1],
          xm = Um.zC[3 * Lm + 2] - dm[2];
        Am[Lm] = mm * mm + Hm * Hm + xm * xm, Dm[Lm] = Lm
      }
      Dm.sort(((mm, Hm) => Am[Hm] - Am[mm]));
      const Bm = new Float32Array(3 * Um.count),
        Pm = new Float32Array(4 * Um.count);
      Dm.forEach(((mm, Hm) => {
        Bm.set(Um.zC.subarray(3 * mm, 3 * mm + 3), 3 * Hm), Pm.set(Um.colours.subarray(4 * mm, 4 * mm + 4), 4 * Hm)
      })), Ym(mm.translucentCells, Bm, Pm, Um.count), mm.needsRender = !0
    }

    function mH(mm, Hm) {
      const Um = (Um, dm, xm) => new Fm.b(0 === Um ? mm[0] : Hm[0], 0 === dm ? mm[1] : Hm[1], 0 === xm ? mm[2] : Hm[2]),
        dm = [];
      for (const xm of [0, 1])
        for (const mm of [0, 1]) dm.push([Um(0, xm, mm), Um(1, xm, mm)], [Um(xm, 0, mm), Um(xm, 1, mm)], [Um(xm, mm, 0), Um(xm, mm, 1)]);
      return dm
    }

    function HH(mm) {
      return [Math.sin(mm.heading) * Math.cos(mm.pitch), -Math.sin(mm.pitch), Math.cos(mm.heading) * Math.cos(mm.pitch)]
    }

    function UH(mm) {
      return [Math.cos(mm), 0, -Math.sin(mm)]
    }

    function dH(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: em,
        pitch: Sm
      };
      const xm = [mm.max[0] - mm.min[0], mm.max[1] - mm.min[1], mm.max[2] - mm.min[2]],
        Am = HH(dm),
        Dm = UH(dm.heading),
        Bm = FH(Am, Dm),
        Pm = Math.tan(Um / 2),
        Lm = Pm * Hm;
      let Fm = 1;
      for (const hm of [-xm[0] / 2, xm[0] / 2])
        for (const mm of [-xm[1] / 2, xm[1] / 2])
          for (const Hm of [-xm[2] / 2, xm[2] / 2]) {
            const Um = [hm, mm, Hm],
              dm = LH(Um, Am);
            Fm = Math.max(Fm, Math.abs(LH(Um, Dm)) / Lm - dm, Math.abs(LH(Um, Bm)) / Pm - dm)
          }
      return {
        position: BH([mm.min[0] + xm[0] / 2, mm.min[1] + xm[1] / 2, mm.min[2] + xm[2] / 2], PH(Am, -Fm * rm)),
        heading: dm.heading,
        pitch: dm.pitch
      }
    }

    function xH(mm, Hm, Um) {
      const dm = DH(mm),
        xm = DH(Um),
        Am = BH(mm.position, PH(Hm, -1)),
        Dm = [0, 1, 2].reduce(((mm, Hm) => BH(mm, PH(xm[Hm], LH(Am, dm[Hm])))), [0, 0, 0]);
      return {
        position: BH(Hm, Dm),
        heading: Um.heading,
        pitch: Um.pitch
      }
    }

    function AH(mm) {
      return PH(BH(mm.min, mm.max), .5)
    }

    function DH(mm) {
      const Hm = HH(mm),
        Um = UH(mm.heading);
      return [Hm, Um, FH(Hm, Um)]
    }

    function BH(mm, Hm) {
      return [mm[0] + Hm[0], mm[1] + Hm[1], mm[2] + Hm[2]]
    }

    function PH(mm, Hm) {
      return [mm[0] * Hm, mm[1] * Hm, mm[2] * Hm]
    }

    function LH(mm, Hm) {
      return mm[0] * Hm[0] + mm[1] * Hm[1] + mm[2] * Hm[2]
    }

    function FH(mm, Hm) {
      return [mm[1] * Hm[2] - mm[2] * Hm[1], mm[2] * Hm[0] - mm[0] * Hm[2], mm[0] * Hm[1] - mm[1] * Hm[0]]
    }
  },
  43187: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => Fm,
      d: () => dm,
      h: () => xm,
      i: () => bm,
      j: () => hm,
      m: () => Bm,
      q: () => km,
      t: () => Rm,
      u: () => Lm,
      x: () => Pm
    });
    const dm = Math.PI / 2 - .001,
      xm = .0066 * Math.PI / 180,
      Am = 2 * Math.PI,
      Dm = 1e-9;

    function Bm(mm, Hm) {
      Hm.heading = mm.heading, Hm.pitch = mm.pitch
    }

    function Pm(mm, Hm) {
      const Um = Hm - mm;
      return Um - Am * Math.floor((Um + Math.PI) / Am)
    }

    function Lm(mm) {
      if (!Number.isFinite(mm)) return mm;
      const Hm = mm - Am * Math.floor(mm / Am);
      return Hm < Am ? Hm : 0
    }

    function Fm(mm, Hm) {
      return mm + Pm(mm, Hm)
    }

    function hm(mm) {
      return Math.max(-dm, Math.min(dm, mm))
    }

    function bm(mm, Hm, Um) {
      const dm = Math.cos(Hm);
      return Um[0] = dm * Math.sin(mm), Um[1] = -Math.sin(Hm), Um[2] = dm * Math.cos(mm), Um
    }

    function am(mm, Hm, Um, dm) {
      const xm = Math.sqrt(mm * mm + Um * Um);
      return xm < Dm && Math.abs(Hm) < Dm || (xm >= Dm && (dm.heading = Math.atan2(mm, Um)), dm.pitch = hm(Math.atan2(-Hm, xm) + 0)), dm
    }

    function km(mm, Hm) {
      return am(mm[0], mm[1], mm[2], Hm)
    }

    function Rm(mm, Hm, Um) {
      return am(Hm[0] - mm[0], Hm[1] - mm[1], Hm[2] - mm[2], Um)
    }
  },
  44627: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm
    });
    var dm = Um(4938),
      xm = Um(4943);

    function Am() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Dm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Am;
      (0, xm.m)(dm.j.PointerLock, dm.l.Releasing, 0, 0, 0), mm()
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
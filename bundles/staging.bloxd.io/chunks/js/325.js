export const id = 325;
export const ids = [325];
export const modules = {
  43299: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => sV
    });
    FV(9583);
    var kV = FV(76),
      iV = FV(43308),
      lV = FV(43590),
      fV = FV(43685),
      KV = FV(43714),
      yV = FV(43717),
      IV = FV(43786),
      dV = FV(43793),
      XV = FV(43799),
      MV = FV(43827),
      LV = (FV(43832), FV(786)),
      jV = FV(948),
      RV = FV(1565),
      eV = FV(21),
      gV = FV(5753),
      YV = FV(1979),
      wV = FV(1897),
      oV = FV(9581),
      OV = FV(9589),
      tV = FV(43838),
      qV = FV(42383),
      AV = FV(1444);
    const TV = 1.2,
      cV = .2,
      pV = new Set(["Escape", "KeyG"]),
      aV = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      BV = "ArrowUp",
      mV = new Set([...Object.keys(aV), BV, "ArrowDown"]),
      DV = 32,
      CV = 1,
      UV = 10,
      JV = "F4",
      EV = "Period",
      uV = Math.PI / 2 - .001,
      rV = Math.PI / 6,
      ZV = Math.PI / 6,
      WV = 1.08,
      vV = [{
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
      SV = 24,
      PV = 7,
      HV = 4,
      nV = .01,
      xV = 4;

    function sV(VV) {
      let {
        heatmap: GV,
        scale: FV,
        fullyOpaqueFrom: CV,
        bounds: rV,
        fitBounds: ZV,
        schematic: WV,
        controls: vV,
        onStepTime: SV,
        onShowAllTime: PV,
        onTogglePlaying: HV,
        getReadout: xV = null
      } = VV;
      const {
        t: sV
      } = (0, RV.D)(), {
        clientEscMenuOptions: lG
      } = (0, eV.l)(["clientEscMenuOptions"]), yG = (0, kV.useRef)(null), IG = (0, kV.useRef)(null), dG = (0, kV.useRef)(null), XG = (0, gV.d)(yG), [MG, LG] = (0, kV.useState)(!1), [jG, RG] = (0, kV.useState)(!1), [eG, gG] = (0, kV.useState)(!0), YG = (0, kV.useRef)(!1), [wG, oG] = (0, kV.useState)(!1), OG = jG || !eG && wG, [tG, qG] = (0, kV.useState)(!1), [AG, TG] = (0, kV.useState)(!0), [cG, pG] = (0, kV.useState)(null), aG = rV.min, [BG, mG] = (0, kV.useState)(aG);
      BG[0] === aG[0] && BG[1] === aG[1] && BG[2] === aG[2] || (mG(aG), null !== cG && pG({
        ...cG,
        position: fG(cG.position, fG(BG, KG(aG, -1)))
      }));
      const DG = (0, kV.useMemo)((() => function(VV) {
          return [VV.max[0] - VV.min[0] + 1, VV.max[1] - VV.min[1] + 1, VV.max[2] - VV.min[2] + 1]
        }(rV)), [rV]),
        CG = (0, kV.useMemo)((() => function(VV, GV) {
          const FV = [],
            kV = [];
          for (const [iV, lV] of Object.entries(VV.frequencies)) {
            const VV = Number(iV);
            for (const [iV, fV] of Object.entries(lV)) {
              const lV = Number(iV);
              for (const [iV, KV] of Object.entries(fV)) KV <= 0 || (FV.push(VV - GV[0], lV - GV[1], Number(iV) - GV[2]), kV.push(KV))
            }
          }
          return {
            positions: Int32Array.from(FV),
            values: Float64Array.from(kV),
            count: kV.length
          }
        }(GV, aG)), [GV, aG]),
        UG = TV * lG.cameraFOV / 100,
        JG = XG.height > 0 ? XG.width / XG.height : 1,
        EG = (0, kV.useMemo)((() => function(VV, GV) {
          return {
            min: [VV.min[0] - GV[0], VV.min[1] - GV[1], VV.min[2] - GV[2]],
            max: [VV.max[0] - GV[0] + 1, VV.max[1] - GV[1] + 1, VV.max[2] - GV[2] + 1]
          }
        }(ZV, aG)), [ZV, aG]),
        uG = FG(EG, JG, UG),
        rG = null !== cG && void 0 !== cG ? cG : uG,
        ZG = (0, kV.useRef)({
          fittedView: uG,
          fieldOfView: UG,
          mouseSensitivity: lG.mouseSensitivity,
          canLock: eG
        });
      ZG.current = {
        fittedView: uG,
        fieldOfView: UG,
        mouseSensitivity: lG.mouseSensitivity,
        canLock: eG
      };
      const WG = (0, kV.useMemo)((() => {
          if (!OG) return null;
          const VV = (VV, FV, kV) => {
              var iV, lV, fV;
              return null !== (iV = null === (lV = GV.frequencies[VV + aG[0]]) || void 0 === lV || null === (fV = lV[FV + aG[1]]) || void 0 === fV ? void 0 : fV[kV + aG[2]]) && void 0 !== iV ? iV : 0
            },
            kV = function(VV, GV, FV, kV) {
              let iV = 0,
                lV = 1 / 0;
              for (const XV of [0, 1, 2]) {
                if (0 === GV[XV]) {
                  if (VV[XV] < 0 || VV[XV] > FV[XV]) return null;
                  continue
                }
                const kV = (0 - VV[XV]) / GV[XV],
                  fV = (FV[XV] - VV[XV]) / GV[XV];
                iV = Math.max(iV, Math.min(kV, fV)), lV = Math.min(lV, Math.max(kV, fV))
              }
              if (iV > lV) return null;
              const fV = [0, 1, 2].map((kV => Math.min(FV[kV] - 1, Math.max(0, Math.floor(VV[kV] + GV[kV] * iV))))),
                KV = [0, 1, 2].map((VV => Math.sign(GV[VV]))),
                yV = [0, 1, 2].map((FV => {
                  if (0 === KV[FV]) return 1 / 0;
                  return ((KV[FV] > 0 ? fV[FV] + 1 : fV[FV]) - VV[FV]) / GV[FV]
                })),
                IV = [0, 1, 2].map((VV => 0 === KV[VV] ? 1 / 0 : Math.abs(1 / GV[VV])));
              let dV = null;
              for (;;) {
                const VV = kV(fV[0], fV[1], fV[2]);
                if (VV >= 1) return fV;
                VV > 0 && (dV = [fV[0], fV[1], fV[2]]);
                const GV = yV[0] < yV[1] ? yV[0] < yV[2] ? 0 : 2 : yV[1] < yV[2] ? 1 : 2;
                if (yV[GV] > lV) return dV;
                if (fV[GV] += KV[GV], yV[GV] += IV[GV], fV[GV] < 0 || fV[GV] >= FV[GV]) return dV
              }
            }(rG.position, VG(rG), DG, ((GV, kV, iV) => (0, oV.x)(VV(GV, kV, iV), FV, CV)));
          return null === kV ? null : {
            x: kV[0] + aG[0],
            y: kV[1] + aG[1],
            z: kV[2] + aG[2],
            value: VV(kV[0], kV[1], kV[2])
          }
        }), [OG, GV, aG, rG, DG, FV, CV]),
        {
          keyHandlers: vG
        } = (0, OV.f)({
          isEnabled: OG,
          claimedKeyCodes: mV,
          pU: VV => {
            pG((GV => function(VV, GV) {
              const FV = [Math.sin(VV.heading), 0, Math.cos(VV.heading)],
                kV = fG(fG(KG(FV, GV.forward), KG(GG(VV.heading), GV.right)), [0, GV.up, 0]);
              return {
                ...VV,
                position: fG(VV.position, kV)
              }
            }(null !== GV && void 0 !== GV ? GV : ZG.current.fittedView, VV)))
          },
          onZoomChange: qG
        });
      (0, kV.useEffect)((() => {
        const VV = IG.current;
        if (!VV) return;
        let GV;
        try {
          GV = function(VV, GV) {
            const FV = new iV.d(VV, !0, {
                stencil: !1
              }, !0),
              kV = new lV.c(FV),
              [LV, jV, RV] = oV.Q;
            kV.clearColor = new IV.c(LV / 255, jV / 255, RV / 255, 1);
            const eV = new fV.e("Heatmap3DCamera", dV.c.Zero(), kV);
            eV.fov = GV, eV.minZ = .05;
            const gV = new KV.d("Heatmap3DLight", new dV.c(.4, 1, -.6), kV);
            gV.diffuse = IV.b.White(), gV.groundColor = IV.b.Black(), gV.specular = IV.b.Black();
            const YV = new yV.b("Heatmap3DCellMaterial", kV);
            YV.diffuseColor = new IV.b(.4, .4, .4), YV.emissiveColor = new IV.b(.62, .62, .62), YV.specularColor = IV.b.Black();
            const wV = (0, XV.c)("Heatmap3DCells", {
              size: 1
            }, kV);
            wV.material = YV, wV.lE = !1, wV.yE = !0, wV.isVisible = !1;
            const OV = (0, XV.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, kV);
            OV.material = YV, OV.hasVertexAlpha = !0, OV.lE = !1, OV.yE = !0, OV.isVisible = !1;
            const tV = new yV.b("Heatmap3DSchematicMaterial", kV);
            tV.diffuseColor = new IV.b(.6, .6, .6), tV.emissiveColor = new IV.b(.4, .4, .4), tV.specularColor = IV.b.Black();
            const qV = (0, XV.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, kV);
            qV.material = tV, qV.lE = !1, qV.yE = !0, qV.isVisible = !1;
            const AV = (0, MV.e)("Heatmap3DTarget", {
              lines: QV([-.52, -.52, -.52], [.52, .52, .52])
            }, kV);
            return AV.color = new IV.b(.06, .14, .23), AV.renderingGroupId = 1, AV.lE = !1, AV.isVisible = !1, {
              engine: FV,
              OF: kV,
              camera: eV,
              cells: wV,
              translucentCells: OV,
              translucent: {
                uC: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: qV,
              targetOutline: AV,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: GV,
              needsRender: !0
            }
          }(VV, ZG.current.fieldOfView)
        } catch (FV) {
          return console.error("Failed to start the 3D heatmap", FV), void LG(!0)
        }
        return dG.current = GV, GV.engine.runRenderLoop((() => {
          const VV = GV.camera;
          VV.fov !== GV.targetFieldOfView && (VV.fov += (GV.targetFieldOfView - VV.fov) * (VV.fov > GV.targetFieldOfView ? .3 : .2), Math.abs(GV.targetFieldOfView - VV.fov) < 5e-4 && (VV.fov = GV.targetFieldOfView), GV.needsRender = !0), GV.needsRender && (GV.OF.render(), GV.needsRender = !GV.OF.isReady() || !GV.engine.areAllEffectsReady())
        })), () => {
          dG.current = null, GV.engine.dispose()
        }
      }), []), (0, kV.useEffect)((() => {
        const VV = IG.current;
        if (!VV) return;
        const GV = () => {
            YG.current = !1, RG(document.pointerLockElement === VV)
          },
          FV = () => {
            YG.current && (YG.current = !1, gG(!1))
          },
          kV = GV => {
            const FV = !ZG.current.canLock && document.activeElement === VV && 0 !== (1 & GV.buttons);
            if (document.pointerLockElement !== VV && !FV) return;
            const kV = ZG.current.mouseSensitivity * qV.f;
            pG((VV => function(VV, GV, FV) {
              const kV = 2 * Math.PI;
              return {
                ...VV,
                heading: ((VV.heading + GV) % kV + kV) % kV,
                pitch: Math.max(-uV, Math.min(uV, VV.pitch + FV))
              }
            }(null !== VV && void 0 !== VV ? VV : ZG.current.fittedView, GV.movementX * kV, GV.movementY * kV)))
          };
        return document.addEventListener("pointerlockchange", GV), document.addEventListener("pointerlockerror", FV), document.addEventListener("pointermove", kV), () => {
          document.removeEventListener("pointerlockchange", GV), document.removeEventListener("pointerlockerror", FV), document.removeEventListener("pointermove", kV), document.pointerLockElement === VV && (0, tV.e)()
        }
      }), []), (0, kV.useEffect)((() => {
        const VV = dG.current;
        null !== VV && 0 !== XG.width && 0 !== XG.height && (VV.engine.resize(), VV.needsRender = !0)
      }), [XG.width, XG.height]), (0, kV.useEffect)((() => {
        const VV = dG.current;
        null !== VV && (VV.targetFieldOfView = UG * (tG ? cV : 1))
      }), [UG, tG]), (0, kV.useEffect)((() => {
        const VV = dG.current;
        null !== VV && function(VV, GV, FV, kV) {
          const iV = [],
            lV = [],
            fV = [],
            KV = [];
          for (let yV = 0; yV < GV.count; yV++) {
            const VV = GV.values[yV],
              IV = (0, oV.x)(VV, FV, kV);
            if (IV <= 0) continue;
            const [dV, XV, MV] = (0, oV.q)((0, oV.K)(VV, FV)), LV = IV >= 1;
            (LV ? iV : fV).push(GV.positions[3 * yV] + .5, GV.positions[3 * yV + 1] + .5, GV.positions[3 * yV + 2] + .5), (LV ? lV : KV).push(dV / 255, XV / 255, MV / 255, IV)
          }
          bV(VV.cells, Float32Array.from(iV), Float32Array.from(lV), lV.length / 4), VV.translucent = {
            uC: Float32Array.from(fV),
            colours: Float32Array.from(KV),
            count: KV.length / 4
          }, VV.translucentSortedFrom = null, hV(VV), VV.needsRender = !0
        }(VV, CG, FV, CV)
      }), [CG, FV, CV]), (0, kV.useEffect)((() => {
        const VV = dG.current;
        null !== VV && function(VV, GV) {
          VV.chunkGridOrigin = GV, VV.chunkGridCentre = null, zV(VV)
        }(VV, rV.min)
      }), [rV]), (0, kV.useEffect)((() => {
        const VV = dG.current;
        null !== VV && function(VV, GV, FV) {
          const kV = [],
            iV = [];
          if (null !== GV) {
            const {
              positions: VV,
              colours: lV,
              count: fV
            } = GV.surface;
            for (let GV = 0; GV < fV; GV++) {
              const fV = [VV[3 * GV], VV[3 * GV + 1], VV[3 * GV + 2]];
              [0, 1, 2].every((VV => fV[VV] >= FV.min[VV] - DV && fV[VV] <= FV.max[VV] + DV)) && (kV.push(fV[0] - FV.min[0] + .5, fV[1] - FV.min[1] + .5, fV[2] - FV.min[2] + .5), iV.push(lV[3 * GV] / 255, lV[3 * GV + 1] / 255, lV[3 * GV + 2] / 255, 1))
            }
          }
          bV(VV.schematicBlocks, Float32Array.from(kV), Float32Array.from(iV), iV.length / 4), VV.needsRender = !0
        }(VV, WV, rV)
      }), [WV, rV]), (0, kV.useEffect)((() => {
        const VV = dG.current;
        null !== VV && null !== VV.chunkGrid && (VV.chunkGrid.isVisible = AG, VV.needsRender = !0)
      }), [AG, rV]), (0, kV.useEffect)((() => {
        const VV = dG.current;
        null !== VV && function(VV, GV, FV) {
          const {
            camera: kV
          } = VV;
          kV.position.set(GV.position[0], GV.position[1], GV.position[2]), kV.rotation.set(GV.pitch, GV.heading, 0);
          const iV = (UV + 1) * jV.h.UX * Math.sqrt(3);
          kV.maxZ = Math.max(iV, Math.hypot(...fG(GV.position, KG(iG({
            min: [0, 0, 0],
            max: FV
          }), -1))) + 2 * Math.hypot(...FV)), zV(VV), hV(VV), VV.needsRender = !0
        }(VV, rG, DG)
      }), [rG, DG]), (0, kV.useEffect)((() => {
        const VV = dG.current;
        null !== VV && (VV.targetOutline.isVisible = null !== WG, null !== WG && VV.targetOutline.position.set(WG.x - aG[0] + .5, WG.y - aG[1] + .5, WG.z - aG[2] + .5), VV.needsRender = !0)
      }), [WG, aG]);
      return (0, AV.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: yG,
        children: [(0, AV.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: IG,
          style: {
            width: `${XG.width}px`,
            height: `${XG.height}px`
          },
          tabIndex: 0,
          "aria-label": sV("3D heatmap"),
          onClick: () => {
            const VV = IG.current;
            if (null === VV) return;
            if (VV.focus({
                preventScroll: !0
              }), jG || !eG) return;
            const GV = VV.requestPointerLock();
            GV instanceof Promise ? GV.catch((VV => {
              VV instanceof DOMException && ("WrongDocumentError" === VV.name || "NotSupportedError" === VV.name) && gG(!1)
            })) : YG.current = !0
          },
          ...vG,
          onKeyDown: VV => {
            if (OG && pV.has(VV.code)) return VV.preventDefault(), void(() => {
              const VV = IG.current;
              null !== VV && document.pointerLockElement === VV ? (0, tV.e)() : null === VV || void 0 === VV || VV.blur()
            })();
            const GV = aV[VV.code];
            return OG && void 0 !== GV ? (VV.preventDefault(), void SV(GV)) : OG && (0, OV.e)("replayPlayPause", VV.code) && !(0, OV.e)("Zoom", VV.code) ? (VV.preventDefault(), void(VV.repeat || HV())) : OG && VV.code === BV ? (VV.preventDefault(), void PV()) : OG && VV.code === EV ? (VV.preventDefault(), void pG(null)) : OG && VV.code === JV ? (VV.preventDefault(), void TG((VV => !VV))) : void vG.onKeyDown(VV)
          },
          onFocus: () => {
            oG(!0)
          },
          onBlur: () => {
            oG(!1), vG.onBlur()
          }
        }), MG && (0, AV.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: sV("3D view isn't available in this browser.")
        }), OG && (0, AV.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, AV.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: rG.position.map(((VV, GV) => (VV + aG[GV]).toFixed(2))).join(" ")
        }), AG && (0, AV.jsx)(NV, {
          heading: rG.heading,
          pitch: rG.pitch,
          onViewFrom: VV => {
            const GV = KG(VV, -1),
              FV = 0 === GV[1] ? {
                heading: Math.atan2(GV[0], GV[2]),
                pitch: 0
              } : {
                heading: rG.heading,
                pitch: GV[1] < 0 ? uV : -uV
              };
            pG(FG(EG, JG, UG, FV))
          },
          onTurn: (VV, GV) => {
            pG((FV => function(VV, GV, FV, kV) {
              return kG(VV, GV, {
                heading: VV.heading + FV * nV,
                pitch: Math.max(-uV, Math.min(uV, VV.pitch + kV * nV))
              })
            }(null !== FV && void 0 !== FV ? FV : ZG.current.fittedView, iG(EG), VV, GV)))
          },
          onFlip: () => {
            pG((VV => function(VV, GV) {
              return kG(VV, GV, {
                heading: VV.heading + Math.PI,
                pitch: -VV.pitch
              })
            }(null !== VV && void 0 !== VV ? VV : ZG.current.fittedView, iG(EG))))
          }
        }), null !== WG && (0, AV.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === xV ? sV("studio:heatmapBlockReadout", {
            x: WG.x,
            y: WG.y,
            z: WG.z,
            count: (0, LV.I)(WG.value)
          }) : xV(WG.x, WG.y, WG.z, WG.value)
        }), (0, AV.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [vV, (0, AV.jsx)(YV.W, {
            active: null === cG,
            onClick: () => {
              pG(null)
            },
            children: (0, AV.jsx)(wV.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function NV(VV) {
      let {
        heading: GV,
        pitch: FV,
        onViewFrom: iV,
        onTurn: lV,
        onFlip: fV
      } = VV;
      const {
        t: KV
      } = (0, RV.D)(), yV = (0, kV.useRef)(null), IV = VG({
        heading: GV,
        pitch: FV
      }), dV = GG(GV), XV = IG(IV, dV), MV = SV + PV + 2, LV = vV.flatMap((VV => [1, -1].map((GV => {
        const FV = KG(VV.direction, GV);
        return {
          ...VV,
          sign: GV,
          direction: FV,
          endX: MV + yG(FV, dV) * SV,
          endY: MV - yG(FV, XV) * SV,
          depth: yG(FV, IV)
        }
      })))).sort(((VV, GV) => GV.depth - VV.depth));
      return (0, AV.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * MV,
        height: 2 * MV,
        "aria-hidden": !0,
        onPointerDown: VV => {
          var GV, FV;
          VV.currentTarget.setPointerCapture(VV.pointerId);
          const kV = VV.target,
            iV = kV.getAttribute("data-end");
          yV.current = {
            pointerId: VV.pointerId,
            x: VV.clientX,
            y: VV.clientY,
            travel: 0,
            side: null === iV ? null : null !== (GV = null === (FV = LV[Number(iV)]) || void 0 === FV ? void 0 : FV.direction) && void 0 !== GV ? GV : null,
            isOnMiddle: kV.hasAttribute("data-middle")
          }
        },
        onPointerMove: VV => {
          const GV = yV.current;
          if (null === GV || GV.pointerId !== VV.pointerId) return;
          const FV = VV.clientX - GV.x,
            kV = VV.clientY - GV.y;
          GV.x = VV.clientX, GV.y = VV.clientY, GV.travel += Math.abs(FV) + Math.abs(kV), GV.travel >= xV && lV(FV, kV)
        },
        onPointerUp: VV => {
          const GV = yV.current;
          yV.current = null, null === GV || GV.pointerId !== VV.pointerId || GV.travel >= xV || (null !== GV.side ? iV(GV.side) : GV.isOnMiddle && fV())
        },
        onPointerCancel: () => {
          yV.current = null
        },
        children: [LV.map(((VV, GV) => {
          const FV = VV.sign > 0;
          return (0, AV.jsxs)("g", {
            children: [(0, AV.jsx)("line", {
              x1: MV,
              y1: MV,
              x2: VV.endX,
              y2: VV.endY,
              stroke: VV.colour,
              strokeOpacity: FV ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, AV.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": GV,
              cx: VV.endX,
              cy: VV.endY,
              r: FV ? PV : PV - 1,
              fill: VV.colour,
              fillOpacity: FV ? 1 : .3,
              stroke: VV.colour,
              strokeWidth: FV ? 0 : 1.5,
              children: (0, AV.jsx)("title", {
                children: `${KV("View from")} ${FV?"+":"\u2212"}${VV.name}`
              })
            }), FV && (0, AV.jsx)("text", {
              pointerEvents: "none",
              x: VV.endX,
              y: VV.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: VV.name
            })]
          }, `${FV?"+":"-"}${VV.name}`)
        })), (0, AV.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: MV,
          cy: MV,
          r: HV,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, AV.jsx)("title", {
            children: KV("View from the opposite side")
          })
        })]
      })
    }

    function zV(VV) {
      var GV, FV, kV;
      const {
        chunkGridOrigin: iV,
        camera: lV
      } = VV;
      if (null === iV) return;
      const fV = [lV.position.x, lV.position.y, lV.position.z],
        KV = [0, 2].map((VV => Math.floor((fV[VV] + iV[VV]) / jV.h.UX))),
        yV = VV.chunkGridCentre;
      if (null !== yV && yV.every(((VV, GV) => VV === KV[GV]))) return;
      const XV = null === (GV = null === (FV = VV.chunkGrid) || void 0 === FV ? void 0 : FV.isVisible) || void 0 === GV || GV;
      null === (kV = VV.chunkGrid) || void 0 === kV || kV.dispose();
      const [LV, RV] = [0, 2].map(((VV, GV) => {
        const FV = [];
        for (let kV = KV[GV] - UV; kV <= KV[GV] + UV + 1; kV++) FV.push(kV * jV.h.UX - iV[VV]);
        return FV
      })), eV = -iV[1], gV = [];
      for (const IV of RV) gV.push([new dV.c(LV[0], eV, IV), new dV.c(LV[LV.length - 1], eV, IV)]);
      for (const IV of LV) gV.push([new dV.c(IV, eV, RV[0]), new dV.c(IV, eV, RV[RV.length - 1])]);
      const YV = (0, MV.e)("Heatmap3DChunkGrid", {
        lines: gV
      }, VV.OF);
      YV.color = new IV.b(.45, .6, .78), YV.lE = !1, YV.isVisible = XV, VV.chunkGrid = YV, VV.chunkGridCentre = KV, VV.needsRender = !0
    }

    function bV(VV, GV, FV, kV) {
      VV.XE("matrix", function(VV, GV) {
        const FV = new Float32Array(16 * GV);
        for (let kV = 0; kV < GV; kV++) {
          const GV = 16 * kV;
          FV[GV] = 1, FV[GV + 5] = 1, FV[GV + 10] = 1, FV[GV + 12] = VV[3 * kV], FV[GV + 13] = VV[3 * kV + 1], FV[GV + 14] = VV[3 * kV + 2], FV[GV + 15] = 1
        }
        return FV
      }(GV, kV), 16, !0), VV.XE("color", FV, 4, !0), VV.isVisible = kV > 0
    }

    function hV(VV) {
      const {
        camera: GV,
        translucent: FV
      } = VV, kV = [GV.position.x, GV.position.y, GV.position.z], iV = VV.translucentSortedFrom;
      if (null !== iV && Math.hypot(kV[0] - iV[0], kV[1] - iV[1], kV[2] - iV[2]) < CV) return;
      VV.translucentSortedFrom = kV;
      const lV = new Float64Array(FV.count),
        fV = new Uint32Array(FV.count);
      for (let IV = 0; IV < FV.count; IV++) {
        const VV = FV.uC[3 * IV] - kV[0],
          GV = FV.uC[3 * IV + 1] - kV[1],
          iV = FV.uC[3 * IV + 2] - kV[2];
        lV[IV] = VV * VV + GV * GV + iV * iV, fV[IV] = IV
      }
      fV.sort(((VV, GV) => lV[GV] - lV[VV]));
      const KV = new Float32Array(3 * FV.count),
        yV = new Float32Array(4 * FV.count);
      fV.forEach(((VV, GV) => {
        KV.set(FV.uC.subarray(3 * VV, 3 * VV + 3), 3 * GV), yV.set(FV.colours.subarray(4 * VV, 4 * VV + 4), 4 * GV)
      })), bV(VV.translucentCells, KV, yV, FV.count), VV.needsRender = !0
    }

    function QV(VV, GV) {
      const FV = (FV, kV, iV) => new dV.c(0 === FV ? VV[0] : GV[0], 0 === kV ? VV[1] : GV[1], 0 === iV ? VV[2] : GV[2]),
        kV = [];
      for (const iV of [0, 1])
        for (const VV of [0, 1]) kV.push([FV(0, iV, VV), FV(1, iV, VV)], [FV(iV, 0, VV), FV(iV, 1, VV)], [FV(iV, VV, 0), FV(iV, VV, 1)]);
      return kV
    }

    function VG(VV) {
      return [Math.sin(VV.heading) * Math.cos(VV.pitch), -Math.sin(VV.pitch), Math.cos(VV.heading) * Math.cos(VV.pitch)]
    }

    function GG(VV) {
      return [Math.cos(VV), 0, -Math.sin(VV)]
    }

    function FG(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: rV,
        pitch: ZV
      };
      const iV = [VV.max[0] - VV.min[0], VV.max[1] - VV.min[1], VV.max[2] - VV.min[2]],
        lV = VG(kV),
        fV = GG(kV.heading),
        KV = IG(lV, fV),
        yV = Math.tan(FV / 2),
        IV = yV * GV;
      let dV = 1;
      for (const XV of [-iV[0] / 2, iV[0] / 2])
        for (const VV of [-iV[1] / 2, iV[1] / 2])
          for (const GV of [-iV[2] / 2, iV[2] / 2]) {
            const FV = [XV, VV, GV],
              kV = yG(FV, lV);
            dV = Math.max(dV, Math.abs(yG(FV, fV)) / IV - kV, Math.abs(yG(FV, KV)) / yV - kV)
          }
      return {
        position: fG([VV.min[0] + iV[0] / 2, VV.min[1] + iV[1] / 2, VV.min[2] + iV[2] / 2], KG(lV, -dV * WV)),
        heading: kV.heading,
        pitch: kV.pitch
      }
    }

    function kG(VV, GV, FV) {
      const kV = lG(VV),
        iV = lG(FV),
        lV = fG(VV.position, KG(GV, -1)),
        fV = [0, 1, 2].reduce(((VV, GV) => fG(VV, KG(iV[GV], yG(lV, kV[GV])))), [0, 0, 0]);
      return {
        position: fG(GV, fV),
        heading: FV.heading,
        pitch: FV.pitch
      }
    }

    function iG(VV) {
      return KG(fG(VV.min, VV.max), .5)
    }

    function lG(VV) {
      const GV = VG(VV),
        FV = GG(VV.heading);
      return [GV, FV, IG(GV, FV)]
    }

    function fG(VV, GV) {
      return [VV[0] + GV[0], VV[1] + GV[1], VV[2] + GV[2]]
    }

    function KG(VV, GV) {
      return [VV[0] * GV, VV[1] * GV, VV[2] * GV]
    }

    function yG(VV, GV) {
      return VV[0] * GV[0] + VV[1] * GV[1] + VV[2] * GV[2]
    }

    function IG(VV, GV) {
      return [VV[1] * GV[2] - VV[2] * GV[1], VV[2] * GV[0] - VV[0] * GV[2], VV[0] * GV[1] - VV[1] * GV[0]]
    }
  },
  42383: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      f: () => iV,
      h: () => MV,
      j: () => XV,
      l: () => KV,
      m: () => jV,
      n: () => RV,
      p: () => IV,
      t: () => yV,
      x: () => dV
    });
    const kV = Math.PI / 2 - .001,
      iV = .0066 * Math.PI / 180,
      lV = 2 * Math.PI,
      fV = 1e-9;

    function KV(VV, GV) {
      GV.heading = VV.heading, GV.pitch = VV.pitch
    }

    function yV(VV, GV) {
      const FV = GV - VV;
      return FV - lV * Math.floor((FV + Math.PI) / lV)
    }

    function IV(VV) {
      if (!Number.isFinite(VV)) return VV;
      const GV = VV - lV * Math.floor(VV / lV);
      return GV < lV ? GV : 0
    }

    function dV(VV, GV) {
      return VV + yV(VV, GV)
    }

    function XV(VV) {
      return Math.max(-kV, Math.min(kV, VV))
    }

    function MV(VV, GV, FV) {
      const kV = Math.cos(GV);
      return FV[0] = kV * Math.sin(VV), FV[1] = -Math.sin(GV), FV[2] = kV * Math.cos(VV), FV
    }

    function LV(VV, GV, FV, kV) {
      const iV = Math.sqrt(VV * VV + FV * FV);
      return iV < fV && Math.abs(GV) < fV || (iV >= fV && (kV.heading = Math.atan2(VV, FV)), kV.pitch = XV(Math.atan2(-GV, iV) + 0)), kV
    }

    function jV(VV, GV) {
      return LV(VV[0], VV[1], VV[2], GV)
    }

    function RV(VV, GV, FV) {
      return LV(GV[0] - VV[0], GV[1] - VV[1], GV[2] - VV[2], FV)
    }
  },
  43838: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV
    });
    var kV = FV(4268),
      iV = FV(4277);

    function lV() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function fV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lV;
      (0, iV.w)(kV.f.PointerLock, kV.i.Releasing, 0, 0, 0), VV()
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
export const id = 330;
export const ids = [330];
export const modules = {
  43737: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => GK
    });
    iK(10335);
    var pK = iK(59),
      aK = iK(43740),
      AK = iK(44010),
      XK = iK(44142),
      VK = iK(44172),
      rK = iK(44174),
      QK = iK(44241),
      WK = iK(44248),
      UK = iK(44256),
      vK = iK(44294),
      sK = (iK(44296), iK(710)),
      jK = iK(866),
      tK = iK(1496),
      RK = iK(26),
      cK = iK(6358),
      PK = iK(1974),
      uK = iK(1884),
      YK = iK(10327),
      qK = iK(10342),
      gK = iK(44305),
      IK = iK(42848),
      LK = iK(1368);
    const HK = 1.2,
      hK = .2,
      NK = new Set(["Escape", "KeyG"]),
      bK = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      CK = "ArrowUp",
      DK = new Set([...Object.keys(bK), CK, "ArrowDown"]),
      JK = 32,
      MK = 1,
      OK = 10,
      dK = "F4",
      fK = "Period",
      eK = Math.PI / 2 - .001,
      oK = Math.PI / 6,
      FK = Math.PI / 6,
      ZK = 1.08,
      xK = [{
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
      yK = 24,
      zK = 7,
      SK = 4,
      mK = .01,
      TK = 4;

    function GK(KK) {
      let {
        heatmap: wK,
        scale: iK,
        fullyOpaqueFrom: MK,
        bounds: oK,
        fitBounds: FK,
        schematic: ZK,
        controls: xK,
        onStepTime: yK,
        onShowAllTime: zK,
        onTogglePlaying: SK,
        getReadout: TK = null
      } = KK;
      const {
        t: GK
      } = (0, tK.C)(), {
        clientEscMenuOptions: Aw
      } = (0, RK.t)(["clientEscMenuOptions"]), rw = (0, pK.useRef)(null), Qw = (0, pK.useRef)(null), Ww = (0, pK.useRef)(null), Uw = (0, cK.d)(rw), [vw, sw] = (0, pK.useState)(!1), [jw, tw] = (0, pK.useState)(!1), [Rw, Pw] = (0, pK.useState)(!0), uw = (0, pK.useRef)(!1), [Yw, qw] = (0, pK.useState)(!1), gw = jw || !Rw && Yw, [Iw, Lw] = (0, pK.useState)(!1), [Hw, hw] = (0, pK.useState)(!0), [Nw, bw] = (0, pK.useState)(null), Cw = oK.min, [Dw, Jw] = (0, pK.useState)(Cw);
      Dw[0] === Cw[0] && Dw[1] === Cw[1] && Dw[2] === Cw[2] || (Jw(Cw), null !== Nw && bw({
        ...Nw,
        position: Xw(Nw.position, Xw(Dw, Vw(Cw, -1)))
      }));
      const Mw = (0, pK.useMemo)((() => function(KK) {
          return [KK.max[0] - KK.min[0] + 1, KK.max[1] - KK.min[1] + 1, KK.max[2] - KK.min[2] + 1]
        }(oK)), [oK]),
        Ow = (0, pK.useMemo)((() => function(KK, wK) {
          const iK = [],
            pK = [];
          for (const [aK, AK] of Object.entries(KK.frequencies)) {
            const KK = Number(aK);
            for (const [aK, XK] of Object.entries(AK)) {
              const AK = Number(aK);
              for (const [aK, VK] of Object.entries(XK)) VK <= 0 || (iK.push(KK - wK[0], AK - wK[1], Number(aK) - wK[2]), pK.push(VK))
            }
          }
          return {
            positions: Int32Array.from(iK),
            values: Float64Array.from(pK),
            count: pK.length
          }
        }(wK, Cw)), [wK, Cw]),
        dw = HK * Aw.cameraFOV / 100,
        fw = Uw.height > 0 ? Uw.width / Uw.height : 1,
        ew = (0, pK.useMemo)((() => function(KK, wK) {
          return {
            min: [KK.min[0] - wK[0], KK.min[1] - wK[1], KK.min[2] - wK[2]],
            max: [KK.max[0] - wK[0] + 1, KK.max[1] - wK[1] + 1, KK.max[2] - wK[2] + 1]
          }
        }(FK, Cw)), [FK, Cw]),
        ow = iw(ew, fw, dw),
        Fw = null !== Nw && void 0 !== Nw ? Nw : ow,
        Zw = (0, pK.useRef)({
          fittedView: ow,
          fieldOfView: dw,
          mouseSensitivity: Aw.mouseSensitivity,
          canLock: Rw
        });
      Zw.current = {
        fittedView: ow,
        fieldOfView: dw,
        mouseSensitivity: Aw.mouseSensitivity,
        canLock: Rw
      };
      const xw = (0, pK.useMemo)((() => {
          if (!gw) return null;
          const KK = (KK, iK, pK) => {
              var aK, AK, XK;
              return null !== (aK = null === (AK = wK.frequencies[KK + Cw[0]]) || void 0 === AK || null === (XK = AK[iK + Cw[1]]) || void 0 === XK ? void 0 : XK[pK + Cw[2]]) && void 0 !== aK ? aK : 0
            },
            pK = function(KK, wK, iK, pK) {
              let aK = 0,
                AK = 1 / 0;
              for (const UK of [0, 1, 2]) {
                if (0 === wK[UK]) {
                  if (KK[UK] < 0 || KK[UK] > iK[UK]) return null;
                  continue
                }
                const pK = (0 - KK[UK]) / wK[UK],
                  XK = (iK[UK] - KK[UK]) / wK[UK];
                aK = Math.max(aK, Math.min(pK, XK)), AK = Math.min(AK, Math.max(pK, XK))
              }
              if (aK > AK) return null;
              const XK = [0, 1, 2].map((pK => Math.min(iK[pK] - 1, Math.max(0, Math.floor(KK[pK] + wK[pK] * aK))))),
                VK = [0, 1, 2].map((KK => Math.sign(wK[KK]))),
                rK = [0, 1, 2].map((iK => {
                  if (0 === VK[iK]) return 1 / 0;
                  return ((VK[iK] > 0 ? XK[iK] + 1 : XK[iK]) - KK[iK]) / wK[iK]
                })),
                QK = [0, 1, 2].map((KK => 0 === VK[KK] ? 1 / 0 : Math.abs(1 / wK[KK])));
              let WK = null;
              for (;;) {
                const KK = pK(XK[0], XK[1], XK[2]);
                if (KK >= 1) return XK;
                KK > 0 && (WK = [XK[0], XK[1], XK[2]]);
                const wK = rK[0] < rK[1] ? rK[0] < rK[2] ? 0 : 2 : rK[1] < rK[2] ? 1 : 2;
                if (rK[wK] > AK) return WK;
                if (XK[wK] += VK[wK], rK[wK] += QK[wK], XK[wK] < 0 || XK[wK] >= iK[wK]) return WK
              }
            }(Fw.position, Kw(Fw), Mw, ((wK, pK, aK) => (0, YK.B)(KK(wK, pK, aK), iK, MK)));
          return null === pK ? null : {
            x: pK[0] + Cw[0],
            y: pK[1] + Cw[1],
            z: pK[2] + Cw[2],
            value: KK(pK[0], pK[1], pK[2])
          }
        }), [gw, wK, Cw, Fw, Mw, iK, MK]),
        {
          keyHandlers: yw
        } = (0, qK.h)({
          isEnabled: gw,
          claimedKeyCodes: DK,
          gJ: KK => {
            bw((wK => function(KK, wK) {
              const iK = [Math.sin(KK.heading), 0, Math.cos(KK.heading)],
                pK = Xw(Xw(Vw(iK, wK.forward), Vw(ww(KK.heading), wK.right)), [0, wK.up, 0]);
              return {
                ...KK,
                position: Xw(KK.position, pK)
              }
            }(null !== wK && void 0 !== wK ? wK : Zw.current.fittedView, KK)))
          },
          onZoomChange: Lw
        });
      (0, pK.useEffect)((() => {
        const KK = Qw.current;
        if (!KK) return;
        let wK;
        try {
          wK = function(KK, wK) {
            const iK = new aK.e(KK, !0, {
                stencil: !1
              }, !0),
              pK = new AK.d(iK),
              [sK, jK, tK] = YK.W;
            pK.clearColor = new QK.g(sK / 255, jK / 255, tK / 255, 1);
            const RK = new XK.d("Heatmap3DCamera", WK.c.Zero(), pK);
            RK.fov = wK, RK.minZ = .05;
            const cK = new VK.b("Heatmap3DLight", new WK.c(.4, 1, -.6), pK);
            cK.diffuse = QK.e.White(), cK.groundColor = QK.e.Black(), cK.specular = QK.e.Black();
            const PK = new rK.c("Heatmap3DCellMaterial", pK);
            PK.diffuseColor = new QK.e(.4, .4, .4), PK.emissiveColor = new QK.e(.62, .62, .62), PK.specularColor = QK.e.Black();
            const uK = (0, UK.c)("Heatmap3DCells", {
              size: 1
            }, pK);
            uK.material = PK, uK.HZ = !1, uK.bZ = !0, uK.isVisible = !1;
            const qK = (0, UK.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, pK);
            qK.material = PK, qK.hasVertexAlpha = !0, qK.HZ = !1, qK.bZ = !0, qK.isVisible = !1;
            const gK = new rK.c("Heatmap3DSchematicMaterial", pK);
            gK.diffuseColor = new QK.e(.6, .6, .6), gK.emissiveColor = new QK.e(.4, .4, .4), gK.specularColor = QK.e.Black();
            const IK = (0, UK.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, pK);
            IK.material = gK, IK.HZ = !1, IK.bZ = !0, IK.isVisible = !1;
            const LK = (0, vK.d)("Heatmap3DTarget", {
              lines: BK([-.52, -.52, -.52], [.52, .52, .52])
            }, pK);
            return LK.color = new QK.e(.06, .14, .23), LK.renderingGroupId = 1, LK.HZ = !1, LK.isVisible = !1, {
              engine: iK,
              ip: pK,
              camera: RK,
              cells: uK,
              translucentCells: qK,
              translucent: {
                PD: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: IK,
              targetOutline: LK,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: wK,
              needsRender: !0
            }
          }(KK, Zw.current.fieldOfView)
        } catch (iK) {
          return console.error("Failed to start the 3D heatmap", iK), void sw(!0)
        }
        return Ww.current = wK, wK.engine.runRenderLoop((() => {
          const KK = wK.camera;
          KK.fov !== wK.targetFieldOfView && (KK.fov += (wK.targetFieldOfView - KK.fov) * (KK.fov > wK.targetFieldOfView ? .3 : .2), Math.abs(wK.targetFieldOfView - KK.fov) < 5e-4 && (KK.fov = wK.targetFieldOfView), wK.needsRender = !0), wK.needsRender && (wK.ip.render(), wK.needsRender = !wK.ip.isReady() || !wK.engine.areAllEffectsReady())
        })), () => {
          Ww.current = null, wK.engine.dispose()
        }
      }), []), (0, pK.useEffect)((() => {
        const KK = Qw.current;
        if (!KK) return;
        const wK = () => {
            uw.current = !1, tw(document.pointerLockElement === KK)
          },
          iK = () => {
            uw.current && (uw.current = !1, Pw(!1))
          },
          pK = wK => {
            const iK = !Zw.current.canLock && document.activeElement === KK && 0 !== (1 & wK.buttons);
            if (document.pointerLockElement !== KK && !iK) return;
            const pK = Zw.current.mouseSensitivity * IK.f;
            bw((KK => function(KK, wK, iK) {
              const pK = 2 * Math.PI;
              return {
                ...KK,
                heading: ((KK.heading + wK) % pK + pK) % pK,
                pitch: Math.max(-eK, Math.min(eK, KK.pitch + iK))
              }
            }(null !== KK && void 0 !== KK ? KK : Zw.current.fittedView, wK.movementX * pK, wK.movementY * pK)))
          };
        return document.addEventListener("pointerlockchange", wK), document.addEventListener("pointerlockerror", iK), document.addEventListener("pointermove", pK), () => {
          document.removeEventListener("pointerlockchange", wK), document.removeEventListener("pointerlockerror", iK), document.removeEventListener("pointermove", pK), document.pointerLockElement === KK && (0, gK.c)()
        }
      }), []), (0, pK.useEffect)((() => {
        const KK = Ww.current;
        null !== KK && 0 !== Uw.width && 0 !== Uw.height && (KK.engine.resize(), KK.needsRender = !0)
      }), [Uw.width, Uw.height]), (0, pK.useEffect)((() => {
        const KK = Ww.current;
        null !== KK && (KK.targetFieldOfView = dw * (Iw ? hK : 1))
      }), [dw, Iw]), (0, pK.useEffect)((() => {
        const KK = Ww.current;
        null !== KK && function(KK, wK, iK, pK) {
          const aK = [],
            AK = [],
            XK = [],
            VK = [];
          for (let rK = 0; rK < wK.count; rK++) {
            const KK = wK.values[rK],
              QK = (0, YK.B)(KK, iK, pK);
            if (QK <= 0) continue;
            const [WK, UK, vK] = (0, YK.s)((0, YK.O)(KK, iK)), sK = QK >= 1;
            (sK ? aK : XK).push(wK.positions[3 * rK] + .5, wK.positions[3 * rK + 1] + .5, wK.positions[3 * rK + 2] + .5), (sK ? AK : VK).push(WK / 255, UK / 255, vK / 255, QK)
          }
          lK(KK.cells, Float32Array.from(aK), Float32Array.from(AK), AK.length / 4), KK.translucent = {
            PD: Float32Array.from(XK),
            colours: Float32Array.from(VK),
            count: VK.length / 4
          }, KK.translucentSortedFrom = null, nK(KK), KK.needsRender = !0
        }(KK, Ow, iK, MK)
      }), [Ow, iK, MK]), (0, pK.useEffect)((() => {
        const KK = Ww.current;
        null !== KK && function(KK, wK) {
          KK.chunkGridOrigin = wK, KK.chunkGridCentre = null, kK(KK)
        }(KK, oK.min)
      }), [oK]), (0, pK.useEffect)((() => {
        const KK = Ww.current;
        null !== KK && function(KK, wK, iK) {
          const pK = [],
            aK = [];
          if (null !== wK) {
            const {
              positions: KK,
              colours: AK,
              count: XK
            } = wK.surface;
            for (let wK = 0; wK < XK; wK++) {
              const XK = [KK[3 * wK], KK[3 * wK + 1], KK[3 * wK + 2]];
              [0, 1, 2].every((KK => XK[KK] >= iK.min[KK] - JK && XK[KK] <= iK.max[KK] + JK)) && (pK.push(XK[0] - iK.min[0] + .5, XK[1] - iK.min[1] + .5, XK[2] - iK.min[2] + .5), aK.push(AK[3 * wK] / 255, AK[3 * wK + 1] / 255, AK[3 * wK + 2] / 255, 1))
            }
          }
          lK(KK.schematicBlocks, Float32Array.from(pK), Float32Array.from(aK), aK.length / 4), KK.needsRender = !0
        }(KK, ZK, oK)
      }), [ZK, oK]), (0, pK.useEffect)((() => {
        const KK = Ww.current;
        null !== KK && null !== KK.chunkGrid && (KK.chunkGrid.isVisible = Hw, KK.needsRender = !0)
      }), [Hw, oK]), (0, pK.useEffect)((() => {
        const KK = Ww.current;
        null !== KK && function(KK, wK, iK) {
          const {
            camera: pK
          } = KK;
          pK.position.set(wK.position[0], wK.position[1], wK.position[2]), pK.rotation.set(wK.pitch, wK.heading, 0);
          const aK = (OK + 1) * jK.k.TU * Math.sqrt(3);
          pK.maxZ = Math.max(aK, Math.hypot(...Xw(wK.position, Vw(aw({
            min: [0, 0, 0],
            max: iK
          }), -1))) + 2 * Math.hypot(...iK)), kK(KK), nK(KK), KK.needsRender = !0
        }(KK, Fw, Mw)
      }), [Fw, Mw]), (0, pK.useEffect)((() => {
        const KK = Ww.current;
        null !== KK && (KK.targetOutline.isVisible = null !== xw, null !== xw && KK.targetOutline.position.set(xw.x - Cw[0] + .5, xw.y - Cw[1] + .5, xw.z - Cw[2] + .5), KK.needsRender = !0)
      }), [xw, Cw]);
      return (0, LK.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: rw,
        children: [(0, LK.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          "data-click-sound": "off",
          ref: Qw,
          style: {
            width: `${Uw.width}px`,
            height: `${Uw.height}px`
          },
          tabIndex: 0,
          "aria-label": GK("3D heatmap"),
          onClick: () => {
            const KK = Qw.current;
            if (null === KK) return;
            if (KK.focus({
                preventScroll: !0
              }), jw || !Rw) return;
            const wK = KK.requestPointerLock();
            wK instanceof Promise ? wK.catch((KK => {
              KK instanceof DOMException && ("WrongDocumentError" === KK.name || "NotSupportedError" === KK.name) && Pw(!1)
            })) : uw.current = !0
          },
          ...yw,
          onKeyDown: KK => {
            if (gw && NK.has(KK.code)) return KK.preventDefault(), void(() => {
              const KK = Qw.current;
              null !== KK && document.pointerLockElement === KK ? (0, gK.c)() : null === KK || void 0 === KK || KK.blur()
            })();
            const wK = bK[KK.code];
            return gw && void 0 !== wK ? (KK.preventDefault(), void yK(wK)) : gw && (0, qK.e)("replayPlayPause", KK.code) && !(0, qK.e)("Zoom", KK.code) ? (KK.preventDefault(), void(KK.repeat || SK())) : gw && KK.code === CK ? (KK.preventDefault(), void zK()) : gw && KK.code === fK ? (KK.preventDefault(), void bw(null)) : gw && KK.code === dK ? (KK.preventDefault(), void hw((KK => !KK))) : void yw.onKeyDown(KK)
          },
          onFocus: () => {
            qw(!0)
          },
          onBlur: () => {
            qw(!1), yw.onBlur()
          }
        }), vw && (0, LK.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: GK("3D view isn't available in this browser.")
        }), gw && (0, LK.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, LK.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: Fw.position.map(((KK, wK) => (KK + Cw[wK]).toFixed(2))).join(" ")
        }), Hw && (0, LK.jsx)(EK, {
          heading: Fw.heading,
          pitch: Fw.pitch,
          onViewFrom: KK => {
            const wK = Vw(KK, -1),
              iK = 0 === wK[1] ? {
                heading: Math.atan2(wK[0], wK[2]),
                pitch: 0
              } : {
                heading: Fw.heading,
                pitch: wK[1] < 0 ? eK : -eK
              };
            bw(iw(ew, fw, dw, iK))
          },
          onTurn: (KK, wK) => {
            bw((iK => function(KK, wK, iK, pK) {
              return pw(KK, wK, {
                heading: KK.heading + iK * mK,
                pitch: Math.max(-eK, Math.min(eK, KK.pitch + pK * mK))
              })
            }(null !== iK && void 0 !== iK ? iK : Zw.current.fittedView, aw(ew), KK, wK)))
          },
          onFlip: () => {
            bw((KK => function(KK, wK) {
              return pw(KK, wK, {
                heading: KK.heading + Math.PI,
                pitch: -KK.pitch
              })
            }(null !== KK && void 0 !== KK ? KK : Zw.current.fittedView, aw(ew))))
          }
        }), null !== xw && (0, LK.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === TK ? GK("studio:heatmapBlockReadout", {
            x: xw.x,
            y: xw.y,
            z: xw.z,
            count: (0, sK.I)(xw.value)
          }) : TK(xw.x, xw.y, xw.z, xw.value)
        }), (0, LK.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [xK, (0, LK.jsx)(PK._, {
            active: null === Nw,
            onClick: () => {
              bw(null)
            },
            children: (0, LK.jsx)(uK.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function EK(KK) {
      let {
        heading: wK,
        pitch: iK,
        onViewFrom: aK,
        onTurn: AK,
        onFlip: XK
      } = KK;
      const {
        t: VK
      } = (0, tK.C)(), rK = (0, pK.useRef)(null), QK = Kw({
        heading: wK,
        pitch: iK
      }), WK = ww(wK), UK = Qw(QK, WK), vK = yK + zK + 2, sK = xK.flatMap((KK => [1, -1].map((wK => {
        const iK = Vw(KK.direction, wK);
        return {
          ...KK,
          sign: wK,
          direction: iK,
          endX: vK + rw(iK, WK) * yK,
          endY: vK - rw(iK, UK) * yK,
          depth: rw(iK, QK)
        }
      })))).sort(((KK, wK) => wK.depth - KK.depth));
      return (0, LK.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * vK,
        height: 2 * vK,
        "aria-hidden": !0,
        onPointerDown: KK => {
          var wK, iK;
          KK.currentTarget.setPointerCapture(KK.pointerId);
          const pK = KK.target,
            aK = pK.getAttribute("data-end");
          rK.current = {
            pointerId: KK.pointerId,
            x: KK.clientX,
            y: KK.clientY,
            travel: 0,
            side: null === aK ? null : null !== (wK = null === (iK = sK[Number(aK)]) || void 0 === iK ? void 0 : iK.direction) && void 0 !== wK ? wK : null,
            isOnMiddle: pK.hasAttribute("data-middle")
          }
        },
        onPointerMove: KK => {
          const wK = rK.current;
          if (null === wK || wK.pointerId !== KK.pointerId) return;
          const iK = KK.clientX - wK.x,
            pK = KK.clientY - wK.y;
          wK.x = KK.clientX, wK.y = KK.clientY, wK.travel += Math.abs(iK) + Math.abs(pK), wK.travel >= TK && AK(iK, pK)
        },
        onPointerUp: KK => {
          const wK = rK.current;
          rK.current = null, null === wK || wK.pointerId !== KK.pointerId || wK.travel >= TK || (null !== wK.side ? aK(wK.side) : wK.isOnMiddle && XK())
        },
        onPointerCancel: () => {
          rK.current = null
        },
        children: [sK.map(((KK, wK) => {
          const iK = KK.sign > 0;
          return (0, LK.jsxs)("g", {
            children: [(0, LK.jsx)("line", {
              x1: vK,
              y1: vK,
              x2: KK.endX,
              y2: KK.endY,
              stroke: KK.colour,
              strokeOpacity: iK ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, LK.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": wK,
              cx: KK.endX,
              cy: KK.endY,
              r: iK ? zK : zK - 1,
              fill: KK.colour,
              fillOpacity: iK ? 1 : .3,
              stroke: KK.colour,
              strokeWidth: iK ? 0 : 1.5,
              children: (0, LK.jsx)("title", {
                children: `${VK("View from")} ${iK?"+":"\u2212"}${KK.name}`
              })
            }), iK && (0, LK.jsx)("text", {
              pointerEvents: "none",
              x: KK.endX,
              y: KK.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: KK.name
            })]
          }, `${iK?"+":"-"}${KK.name}`)
        })), (0, LK.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: vK,
          cy: vK,
          r: SK,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, LK.jsx)("title", {
            children: VK("View from the opposite side")
          })
        })]
      })
    }

    function kK(KK) {
      var wK, iK, pK;
      const {
        chunkGridOrigin: aK,
        camera: AK
      } = KK;
      if (null === aK) return;
      const XK = [AK.position.x, AK.position.y, AK.position.z],
        VK = [0, 2].map((KK => Math.floor((XK[KK] + aK[KK]) / jK.k.TU))),
        rK = KK.chunkGridCentre;
      if (null !== rK && rK.every(((KK, wK) => KK === VK[wK]))) return;
      const UK = null === (wK = null === (iK = KK.chunkGrid) || void 0 === iK ? void 0 : iK.isVisible) || void 0 === wK || wK;
      null === (pK = KK.chunkGrid) || void 0 === pK || pK.dispose();
      const [sK, tK] = [0, 2].map(((KK, wK) => {
        const iK = [];
        for (let pK = VK[wK] - OK; pK <= VK[wK] + OK + 1; pK++) iK.push(pK * jK.k.TU - aK[KK]);
        return iK
      })), RK = -aK[1], cK = [];
      for (const QK of tK) cK.push([new WK.c(sK[0], RK, QK), new WK.c(sK[sK.length - 1], RK, QK)]);
      for (const QK of sK) cK.push([new WK.c(QK, RK, tK[0]), new WK.c(QK, RK, tK[tK.length - 1])]);
      const PK = (0, vK.d)("Heatmap3DChunkGrid", {
        lines: cK
      }, KK.ip);
      PK.color = new QK.e(.45, .6, .78), PK.HZ = !1, PK.isVisible = UK, KK.chunkGrid = PK, KK.chunkGridCentre = VK, KK.needsRender = !0
    }

    function lK(KK, wK, iK, pK) {
      KK.vx("matrix", function(KK, wK) {
        const iK = new Float32Array(16 * wK);
        for (let pK = 0; pK < wK; pK++) {
          const wK = 16 * pK;
          iK[wK] = 1, iK[wK + 5] = 1, iK[wK + 10] = 1, iK[wK + 12] = KK[3 * pK], iK[wK + 13] = KK[3 * pK + 1], iK[wK + 14] = KK[3 * pK + 2], iK[wK + 15] = 1
        }
        return iK
      }(wK, pK), 16, !0), KK.vx("color", iK, 4, !0), KK.isVisible = pK > 0
    }

    function nK(KK) {
      const {
        camera: wK,
        translucent: iK
      } = KK, pK = [wK.position.x, wK.position.y, wK.position.z], aK = KK.translucentSortedFrom;
      if (null !== aK && Math.hypot(pK[0] - aK[0], pK[1] - aK[1], pK[2] - aK[2]) < MK) return;
      KK.translucentSortedFrom = pK;
      const AK = new Float64Array(iK.count),
        XK = new Uint32Array(iK.count);
      for (let QK = 0; QK < iK.count; QK++) {
        const KK = iK.PD[3 * QK] - pK[0],
          wK = iK.PD[3 * QK + 1] - pK[1],
          aK = iK.PD[3 * QK + 2] - pK[2];
        AK[QK] = KK * KK + wK * wK + aK * aK, XK[QK] = QK
      }
      XK.sort(((KK, wK) => AK[wK] - AK[KK]));
      const VK = new Float32Array(3 * iK.count),
        rK = new Float32Array(4 * iK.count);
      XK.forEach(((KK, wK) => {
        VK.set(iK.PD.subarray(3 * KK, 3 * KK + 3), 3 * wK), rK.set(iK.colours.subarray(4 * KK, 4 * KK + 4), 4 * wK)
      })), lK(KK.translucentCells, VK, rK, iK.count), KK.needsRender = !0
    }

    function BK(KK, wK) {
      const iK = (iK, pK, aK) => new WK.c(0 === iK ? KK[0] : wK[0], 0 === pK ? KK[1] : wK[1], 0 === aK ? KK[2] : wK[2]),
        pK = [];
      for (const aK of [0, 1])
        for (const KK of [0, 1]) pK.push([iK(0, aK, KK), iK(1, aK, KK)], [iK(aK, 0, KK), iK(aK, 1, KK)], [iK(aK, KK, 0), iK(aK, KK, 1)]);
      return pK
    }

    function Kw(KK) {
      return [Math.sin(KK.heading) * Math.cos(KK.pitch), -Math.sin(KK.pitch), Math.cos(KK.heading) * Math.cos(KK.pitch)]
    }

    function ww(KK) {
      return [Math.cos(KK), 0, -Math.sin(KK)]
    }

    function iw(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: oK,
        pitch: FK
      };
      const aK = [KK.max[0] - KK.min[0], KK.max[1] - KK.min[1], KK.max[2] - KK.min[2]],
        AK = Kw(pK),
        XK = ww(pK.heading),
        VK = Qw(AK, XK),
        rK = Math.tan(iK / 2),
        QK = rK * wK;
      let WK = 1;
      for (const UK of [-aK[0] / 2, aK[0] / 2])
        for (const KK of [-aK[1] / 2, aK[1] / 2])
          for (const wK of [-aK[2] / 2, aK[2] / 2]) {
            const iK = [UK, KK, wK],
              pK = rw(iK, AK);
            WK = Math.max(WK, Math.abs(rw(iK, XK)) / QK - pK, Math.abs(rw(iK, VK)) / rK - pK)
          }
      return {
        position: Xw([KK.min[0] + aK[0] / 2, KK.min[1] + aK[1] / 2, KK.min[2] + aK[2] / 2], Vw(AK, -WK * ZK)),
        heading: pK.heading,
        pitch: pK.pitch
      }
    }

    function pw(KK, wK, iK) {
      const pK = Aw(KK),
        aK = Aw(iK),
        AK = Xw(KK.position, Vw(wK, -1)),
        XK = [0, 1, 2].reduce(((KK, wK) => Xw(KK, Vw(aK[wK], rw(AK, pK[wK])))), [0, 0, 0]);
      return {
        position: Xw(wK, XK),
        heading: iK.heading,
        pitch: iK.pitch
      }
    }

    function aw(KK) {
      return Vw(Xw(KK.min, KK.max), .5)
    }

    function Aw(KK) {
      const wK = Kw(KK),
        iK = ww(KK.heading);
      return [wK, iK, Qw(wK, iK)]
    }

    function Xw(KK, wK) {
      return [KK[0] + wK[0], KK[1] + wK[1], KK[2] + wK[2]]
    }

    function Vw(KK, wK) {
      return [KK[0] * wK, KK[1] * wK, KK[2] * wK]
    }

    function rw(KK, wK) {
      return KK[0] * wK[0] + KK[1] * wK[1] + KK[2] * wK[2]
    }

    function Qw(KK, wK) {
      return [KK[1] * wK[2] - KK[2] * wK[1], KK[2] * wK[0] - KK[0] * wK[2], KK[0] * wK[1] - KK[1] * wK[0]]
    }
  },
  42848: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => rK,
      C: () => WK,
      b: () => pK,
      f: () => aK,
      i: () => vK,
      m: () => UK,
      n: () => VK,
      r: () => jK,
      v: () => tK,
      z: () => QK
    });
    const pK = Math.PI / 2 - .001,
      aK = .0066 * Math.PI / 180,
      AK = 2 * Math.PI,
      XK = 1e-9;

    function VK(KK, wK) {
      wK.heading = KK.heading, wK.pitch = KK.pitch
    }

    function rK(KK, wK) {
      const iK = wK - KK;
      return iK - AK * Math.floor((iK + Math.PI) / AK)
    }

    function QK(KK) {
      if (!Number.isFinite(KK)) return KK;
      const wK = KK - AK * Math.floor(KK / AK);
      return wK < AK ? wK : 0
    }

    function WK(KK, wK) {
      return KK + rK(KK, wK)
    }

    function UK(KK) {
      return Math.max(-pK, Math.min(pK, KK))
    }

    function vK(KK, wK, iK) {
      const pK = Math.cos(wK);
      return iK[0] = pK * Math.sin(KK), iK[1] = -Math.sin(wK), iK[2] = pK * Math.cos(KK), iK
    }

    function sK(KK, wK, iK, pK) {
      const aK = Math.sqrt(KK * KK + iK * iK);
      return aK < XK && Math.abs(wK) < XK || (aK >= XK && (pK.heading = Math.atan2(KK, iK)), pK.pitch = UK(Math.atan2(-wK, aK) + 0)), pK
    }

    function jK(KK, wK) {
      return sK(KK[0], KK[1], KK[2], wK)
    }

    function tK(KK, wK, iK) {
      return sK(wK[0] - KK[0], wK[1] - KK[1], wK[2] - KK[2], iK)
    }
  },
  44305: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(4964),
      aK = iK(4969);

    function AK() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function XK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AK;
      (0, aK.u)(pK.i.PointerLock, pK.m.Releasing, 0, 0, 0), KK()
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
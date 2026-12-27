export const id = 327;
export const ids = [327];
export const modules = {
  43806: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => mZ
    });
    QZ(10049);
    var aZ = QZ(74),
      sZ = QZ(43811),
      GZ = QZ(44100),
      pZ = QZ(44194),
      yZ = QZ(44229),
      rZ = QZ(44238),
      NZ = QZ(44310),
      gZ = QZ(44319),
      IZ = QZ(44325),
      CZ = QZ(44362),
      KZ = (QZ(44371), QZ(746)),
      vZ = QZ(913),
      uZ = QZ(1509),
      qZ = QZ(20),
      zZ = QZ(6141),
      hZ = QZ(1909),
      oZ = QZ(1829),
      nZ = QZ(10045),
      JZ = QZ(10055),
      cZ = QZ(44373),
      bZ = QZ(42924),
      AZ = QZ(1395);
    const WZ = 1.2,
      SZ = .2,
      LZ = new Set(["Escape", "KeyG"]),
      eZ = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      MZ = "ArrowUp",
      XZ = new Set([...Object.keys(eZ), MZ, "ArrowDown"]),
      dZ = 32,
      EZ = 1,
      tZ = 10,
      iZ = "F4",
      HZ = "Period",
      PZ = Math.PI / 2 - .001,
      UZ = Math.PI / 6,
      kZ = Math.PI / 6,
      VZ = 1.08,
      DZ = [{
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
      YZ = 24,
      OZ = 7,
      FZ = 4,
      TZ = .01,
      RZ = 4;

    function mZ(ZZ) {
      let {
        heatmap: fZ,
        scale: QZ,
        fullyOpaqueFrom: EZ,
        bounds: UZ,
        fitBounds: kZ,
        schematic: VZ,
        controls: DZ,
        onStepTime: YZ,
        onShowAllTime: OZ,
        onTogglePlaying: FZ,
        getReadout: RZ = null
      } = ZZ;
      const {
        t: mZ
      } = (0, uZ.J)(), {
        clientEscMenuOptions: Gf
      } = (0, qZ.p)(["clientEscMenuOptions"]), rf = (0, aZ.useRef)(null), Nf = (0, aZ.useRef)(null), gf = (0, aZ.useRef)(null), If = (0, zZ.b)(rf), [Cf, Kf] = (0, aZ.useState)(!1), [vf, uf] = (0, aZ.useState)(!1), [qf, zf] = (0, aZ.useState)(!0), hf = (0, aZ.useRef)(!1), [of, nf] = (0, aZ.useState)(!1), Jf = vf || !qf && of, [bf, Af] = (0, aZ.useState)(!1), [Wf, Sf] = (0, aZ.useState)(!0), [Lf, ef] = (0, aZ.useState)(null), Mf = UZ.min, [Xf, df] = (0, aZ.useState)(Mf);
      Xf[0] === Mf[0] && Xf[1] === Mf[1] && Xf[2] === Mf[2] || (df(Mf), null !== Lf && ef({
        ...Lf,
        position: pf(Lf.position, pf(Xf, yf(Mf, -1)))
      }));
      const Ef = (0, aZ.useMemo)((() => function(ZZ) {
          return [ZZ.max[0] - ZZ.min[0] + 1, ZZ.max[1] - ZZ.min[1] + 1, ZZ.max[2] - ZZ.min[2] + 1]
        }(UZ)), [UZ]),
        tf = (0, aZ.useMemo)((() => function(ZZ, fZ) {
          const QZ = [],
            aZ = [];
          for (const [sZ, GZ] of Object.entries(ZZ.frequencies)) {
            const ZZ = Number(sZ);
            for (const [sZ, pZ] of Object.entries(GZ)) {
              const GZ = Number(sZ);
              for (const [sZ, yZ] of Object.entries(pZ)) yZ <= 0 || (QZ.push(ZZ - fZ[0], GZ - fZ[1], Number(sZ) - fZ[2]), aZ.push(yZ))
            }
          }
          return {
            positions: Int32Array.from(QZ),
            values: Float64Array.from(aZ),
            count: aZ.length
          }
        }(fZ, Mf)), [fZ, Mf]),
        Hf = WZ * Gf.cameraFOV / 100,
        Pf = If.height > 0 ? If.width / If.height : 1,
        Uf = (0, aZ.useMemo)((() => function(ZZ, fZ) {
          return {
            min: [ZZ.min[0] - fZ[0], ZZ.min[1] - fZ[1], ZZ.min[2] - fZ[2]],
            max: [ZZ.max[0] - fZ[0] + 1, ZZ.max[1] - fZ[1] + 1, ZZ.max[2] - fZ[2] + 1]
          }
        }(kZ, Mf)), [kZ, Mf]),
        kf = Qf(Uf, Pf, Hf),
        Vf = null !== Lf && void 0 !== Lf ? Lf : kf,
        Df = (0, aZ.useRef)({
          fittedView: kf,
          fieldOfView: Hf,
          mouseSensitivity: Gf.mouseSensitivity,
          canLock: qf
        });
      Df.current = {
        fittedView: kf,
        fieldOfView: Hf,
        mouseSensitivity: Gf.mouseSensitivity,
        canLock: qf
      };
      const Yf = (0, aZ.useMemo)((() => {
          if (!Jf) return null;
          const ZZ = (ZZ, QZ, aZ) => {
              var sZ, GZ, pZ;
              return null !== (sZ = null === (GZ = fZ.frequencies[ZZ + Mf[0]]) || void 0 === GZ || null === (pZ = GZ[QZ + Mf[1]]) || void 0 === pZ ? void 0 : pZ[aZ + Mf[2]]) && void 0 !== sZ ? sZ : 0
            },
            aZ = function(ZZ, fZ, QZ, aZ) {
              let sZ = 0,
                GZ = 1 / 0;
              for (const IZ of [0, 1, 2]) {
                if (0 === fZ[IZ]) {
                  if (ZZ[IZ] < 0 || ZZ[IZ] > QZ[IZ]) return null;
                  continue
                }
                const aZ = (0 - ZZ[IZ]) / fZ[IZ],
                  pZ = (QZ[IZ] - ZZ[IZ]) / fZ[IZ];
                sZ = Math.max(sZ, Math.min(aZ, pZ)), GZ = Math.min(GZ, Math.max(aZ, pZ))
              }
              if (sZ > GZ) return null;
              const pZ = [0, 1, 2].map((aZ => Math.min(QZ[aZ] - 1, Math.max(0, Math.floor(ZZ[aZ] + fZ[aZ] * sZ))))),
                yZ = [0, 1, 2].map((ZZ => Math.sign(fZ[ZZ]))),
                rZ = [0, 1, 2].map((QZ => {
                  if (0 === yZ[QZ]) return 1 / 0;
                  return ((yZ[QZ] > 0 ? pZ[QZ] + 1 : pZ[QZ]) - ZZ[QZ]) / fZ[QZ]
                })),
                NZ = [0, 1, 2].map((ZZ => 0 === yZ[ZZ] ? 1 / 0 : Math.abs(1 / fZ[ZZ])));
              let gZ = null;
              for (;;) {
                const ZZ = aZ(pZ[0], pZ[1], pZ[2]);
                if (ZZ >= 1) return pZ;
                ZZ > 0 && (gZ = [pZ[0], pZ[1], pZ[2]]);
                const fZ = rZ[0] < rZ[1] ? rZ[0] < rZ[2] ? 0 : 2 : rZ[1] < rZ[2] ? 1 : 2;
                if (rZ[fZ] > GZ) return gZ;
                if (pZ[fZ] += yZ[fZ], rZ[fZ] += NZ[fZ], pZ[fZ] < 0 || pZ[fZ] >= QZ[fZ]) return gZ
              }
            }(Vf.position, Zf(Vf), Ef, ((fZ, aZ, sZ) => (0, nZ.A)(ZZ(fZ, aZ, sZ), QZ, EZ)));
          return null === aZ ? null : {
            x: aZ[0] + Mf[0],
            y: aZ[1] + Mf[1],
            z: aZ[2] + Mf[2],
            value: ZZ(aZ[0], aZ[1], aZ[2])
          }
        }), [Jf, fZ, Mf, Vf, Ef, QZ, EZ]),
        {
          keyHandlers: Of
        } = (0, JZ.d)({
          isEnabled: Jf,
          claimedKeyCodes: XZ,
          Nk: ZZ => {
            ef((fZ => function(ZZ, fZ) {
              const QZ = [Math.sin(ZZ.heading), 0, Math.cos(ZZ.heading)],
                aZ = pf(pf(yf(QZ, fZ.forward), yf(ff(ZZ.heading), fZ.right)), [0, fZ.up, 0]);
              return {
                ...ZZ,
                position: pf(ZZ.position, aZ)
              }
            }(null !== fZ && void 0 !== fZ ? fZ : Df.current.fittedView, ZZ)))
          },
          onZoomChange: Af
        });
      (0, aZ.useEffect)((() => {
        const ZZ = Nf.current;
        if (!ZZ) return;
        let fZ;
        try {
          fZ = function(ZZ, fZ) {
            const QZ = new sZ.d(ZZ, !0, {
                stencil: !1
              }, !0),
              aZ = new GZ.b(QZ),
              [KZ, vZ, uZ] = nZ.T;
            aZ.clearColor = new NZ.e(KZ / 255, vZ / 255, uZ / 255, 1);
            const qZ = new pZ.e("Heatmap3DCamera", gZ.c.Zero(), aZ);
            qZ.fov = fZ, qZ.minZ = .05;
            const zZ = new yZ.e("Heatmap3DLight", new gZ.c(.4, 1, -.6), aZ);
            zZ.diffuse = NZ.c.White(), zZ.groundColor = NZ.c.Black(), zZ.specular = NZ.c.Black();
            const hZ = new rZ.d("Heatmap3DCellMaterial", aZ);
            hZ.diffuseColor = new NZ.c(.4, .4, .4), hZ.emissiveColor = new NZ.c(.62, .62, .62), hZ.specularColor = NZ.c.Black();
            const oZ = (0, IZ.c)("Heatmap3DCells", {
              size: 1
            }, aZ);
            oZ.material = hZ, oZ.pD = !1, oZ.rD = !0, oZ.isVisible = !1;
            const JZ = (0, IZ.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, aZ);
            JZ.material = hZ, JZ.hasVertexAlpha = !0, JZ.pD = !1, JZ.rD = !0, JZ.isVisible = !1;
            const cZ = new rZ.d("Heatmap3DSchematicMaterial", aZ);
            cZ.diffuseColor = new NZ.c(.6, .6, .6), cZ.emissiveColor = new NZ.c(.4, .4, .4), cZ.specularColor = NZ.c.Black();
            const bZ = (0, IZ.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, aZ);
            bZ.material = cZ, bZ.pD = !1, bZ.rD = !0, bZ.isVisible = !1;
            const AZ = (0, CZ.b)("Heatmap3DTarget", {
              lines: BZ([-.52, -.52, -.52], [.52, .52, .52])
            }, aZ);
            return AZ.color = new NZ.c(.06, .14, .23), AZ.renderingGroupId = 1, AZ.pD = !1, AZ.isVisible = !1, {
              engine: QZ,
              ip: aZ,
              camera: qZ,
              cells: oZ,
              translucentCells: JZ,
              translucent: {
                RP: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: bZ,
              targetOutline: AZ,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: fZ,
              needsRender: !0
            }
          }(ZZ, Df.current.fieldOfView)
        } catch (QZ) {
          return console.error("Failed to start the 3D heatmap", QZ), void Kf(!0)
        }
        return gf.current = fZ, fZ.engine.runRenderLoop((() => {
          const ZZ = fZ.camera;
          ZZ.fov !== fZ.targetFieldOfView && (ZZ.fov += (fZ.targetFieldOfView - ZZ.fov) * (ZZ.fov > fZ.targetFieldOfView ? .3 : .2), Math.abs(fZ.targetFieldOfView - ZZ.fov) < 5e-4 && (ZZ.fov = fZ.targetFieldOfView), fZ.needsRender = !0), fZ.needsRender && (fZ.ip.render(), fZ.needsRender = !fZ.ip.isReady() || !fZ.engine.areAllEffectsReady())
        })), () => {
          gf.current = null, fZ.engine.dispose()
        }
      }), []), (0, aZ.useEffect)((() => {
        const ZZ = Nf.current;
        if (!ZZ) return;
        const fZ = () => {
            hf.current = !1, uf(document.pointerLockElement === ZZ)
          },
          QZ = () => {
            hf.current && (hf.current = !1, zf(!1))
          },
          aZ = fZ => {
            const QZ = !Df.current.canLock && document.activeElement === ZZ && 0 !== (1 & fZ.buttons);
            if (document.pointerLockElement !== ZZ && !QZ) return;
            const aZ = Df.current.mouseSensitivity * bZ.d;
            ef((ZZ => function(ZZ, fZ, QZ) {
              const aZ = 2 * Math.PI;
              return {
                ...ZZ,
                heading: ((ZZ.heading + fZ) % aZ + aZ) % aZ,
                pitch: Math.max(-PZ, Math.min(PZ, ZZ.pitch + QZ))
              }
            }(null !== ZZ && void 0 !== ZZ ? ZZ : Df.current.fittedView, fZ.movementX * aZ, fZ.movementY * aZ)))
          };
        return document.addEventListener("pointerlockchange", fZ), document.addEventListener("pointerlockerror", QZ), document.addEventListener("pointermove", aZ), () => {
          document.removeEventListener("pointerlockchange", fZ), document.removeEventListener("pointerlockerror", QZ), document.removeEventListener("pointermove", aZ), document.pointerLockElement === ZZ && (0, cZ.c)()
        }
      }), []), (0, aZ.useEffect)((() => {
        const ZZ = gf.current;
        null !== ZZ && 0 !== If.width && 0 !== If.height && (ZZ.engine.resize(), ZZ.needsRender = !0)
      }), [If.width, If.height]), (0, aZ.useEffect)((() => {
        const ZZ = gf.current;
        null !== ZZ && (ZZ.targetFieldOfView = Hf * (bf ? SZ : 1))
      }), [Hf, bf]), (0, aZ.useEffect)((() => {
        const ZZ = gf.current;
        null !== ZZ && function(ZZ, fZ, QZ, aZ) {
          const sZ = [],
            GZ = [],
            pZ = [],
            yZ = [];
          for (let rZ = 0; rZ < fZ.count; rZ++) {
            const ZZ = fZ.values[rZ],
              NZ = (0, nZ.A)(ZZ, QZ, aZ);
            if (NZ <= 0) continue;
            const [gZ, IZ, CZ] = (0, nZ.s)((0, nZ.L)(ZZ, QZ)), KZ = NZ >= 1;
            (KZ ? sZ : pZ).push(fZ.positions[3 * rZ] + .5, fZ.positions[3 * rZ + 1] + .5, fZ.positions[3 * rZ + 2] + .5), (KZ ? GZ : yZ).push(gZ / 255, IZ / 255, CZ / 255, NZ)
          }
          wZ(ZZ.cells, Float32Array.from(sZ), Float32Array.from(GZ), GZ.length / 4), ZZ.translucent = {
            RP: Float32Array.from(pZ),
            colours: Float32Array.from(yZ),
            count: yZ.length / 4
          }, ZZ.translucentSortedFrom = null, jZ(ZZ), ZZ.needsRender = !0
        }(ZZ, tf, QZ, EZ)
      }), [tf, QZ, EZ]), (0, aZ.useEffect)((() => {
        const ZZ = gf.current;
        null !== ZZ && function(ZZ, fZ) {
          ZZ.chunkGridOrigin = fZ, ZZ.chunkGridCentre = null, xZ(ZZ)
        }(ZZ, UZ.min)
      }), [UZ]), (0, aZ.useEffect)((() => {
        const ZZ = gf.current;
        null !== ZZ && function(ZZ, fZ, QZ) {
          const aZ = [],
            sZ = [];
          if (null !== fZ) {
            const {
              positions: ZZ,
              colours: GZ,
              count: pZ
            } = fZ.surface;
            for (let fZ = 0; fZ < pZ; fZ++) {
              const pZ = [ZZ[3 * fZ], ZZ[3 * fZ + 1], ZZ[3 * fZ + 2]];
              [0, 1, 2].every((ZZ => pZ[ZZ] >= QZ.min[ZZ] - dZ && pZ[ZZ] <= QZ.max[ZZ] + dZ)) && (aZ.push(pZ[0] - QZ.min[0] + .5, pZ[1] - QZ.min[1] + .5, pZ[2] - QZ.min[2] + .5), sZ.push(GZ[3 * fZ] / 255, GZ[3 * fZ + 1] / 255, GZ[3 * fZ + 2] / 255, 1))
            }
          }
          wZ(ZZ.schematicBlocks, Float32Array.from(aZ), Float32Array.from(sZ), sZ.length / 4), ZZ.needsRender = !0
        }(ZZ, VZ, UZ)
      }), [VZ, UZ]), (0, aZ.useEffect)((() => {
        const ZZ = gf.current;
        null !== ZZ && null !== ZZ.chunkGrid && (ZZ.chunkGrid.isVisible = Wf, ZZ.needsRender = !0)
      }), [Wf, UZ]), (0, aZ.useEffect)((() => {
        const ZZ = gf.current;
        null !== ZZ && function(ZZ, fZ, QZ) {
          const {
            camera: aZ
          } = ZZ;
          aZ.position.set(fZ.position[0], fZ.position[1], fZ.position[2]), aZ.rotation.set(fZ.pitch, fZ.heading, 0);
          const sZ = (tZ + 1) * vZ.h.IC * Math.sqrt(3);
          aZ.maxZ = Math.max(sZ, Math.hypot(...pf(fZ.position, yf(sf({
            min: [0, 0, 0],
            max: QZ
          }), -1))) + 2 * Math.hypot(...QZ)), xZ(ZZ), jZ(ZZ), ZZ.needsRender = !0
        }(ZZ, Vf, Ef)
      }), [Vf, Ef]), (0, aZ.useEffect)((() => {
        const ZZ = gf.current;
        null !== ZZ && (ZZ.targetOutline.isVisible = null !== Yf, null !== Yf && ZZ.targetOutline.position.set(Yf.x - Mf[0] + .5, Yf.y - Mf[1] + .5, Yf.z - Mf[2] + .5), ZZ.needsRender = !0)
      }), [Yf, Mf]);
      return (0, AZ.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: rf,
        children: [(0, AZ.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Nf,
          style: {
            width: `${If.width}px`,
            height: `${If.height}px`
          },
          tabIndex: 0,
          "aria-label": mZ("3D heatmap"),
          onClick: () => {
            const ZZ = Nf.current;
            if (null === ZZ) return;
            if (ZZ.focus({
                preventScroll: !0
              }), vf || !qf) return;
            const fZ = ZZ.requestPointerLock();
            fZ instanceof Promise ? fZ.catch((ZZ => {
              ZZ instanceof DOMException && ("WrongDocumentError" === ZZ.name || "NotSupportedError" === ZZ.name) && zf(!1)
            })) : hf.current = !0
          },
          ...Of,
          onKeyDown: ZZ => {
            if (Jf && LZ.has(ZZ.code)) return ZZ.preventDefault(), void(() => {
              const ZZ = Nf.current;
              null !== ZZ && document.pointerLockElement === ZZ ? (0, cZ.c)() : null === ZZ || void 0 === ZZ || ZZ.blur()
            })();
            const fZ = eZ[ZZ.code];
            return Jf && void 0 !== fZ ? (ZZ.preventDefault(), void YZ(fZ)) : Jf && (0, JZ.b)("replayPlayPause", ZZ.code) && !(0, JZ.b)("Zoom", ZZ.code) ? (ZZ.preventDefault(), void(ZZ.repeat || FZ())) : Jf && ZZ.code === MZ ? (ZZ.preventDefault(), void OZ()) : Jf && ZZ.code === HZ ? (ZZ.preventDefault(), void ef(null)) : Jf && ZZ.code === iZ ? (ZZ.preventDefault(), void Sf((ZZ => !ZZ))) : void Of.onKeyDown(ZZ)
          },
          onFocus: () => {
            nf(!0)
          },
          onBlur: () => {
            nf(!1), Of.onBlur()
          }
        }), Cf && (0, AZ.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: mZ("3D view isn't available in this browser.")
        }), Jf && (0, AZ.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, AZ.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: Vf.position.map(((ZZ, fZ) => (ZZ + Mf[fZ]).toFixed(2))).join(" ")
        }), Wf && (0, AZ.jsx)(lZ, {
          heading: Vf.heading,
          pitch: Vf.pitch,
          onViewFrom: ZZ => {
            const fZ = yf(ZZ, -1),
              QZ = 0 === fZ[1] ? {
                heading: Math.atan2(fZ[0], fZ[2]),
                pitch: 0
              } : {
                heading: Vf.heading,
                pitch: fZ[1] < 0 ? PZ : -PZ
              };
            ef(Qf(Uf, Pf, Hf, QZ))
          },
          onTurn: (ZZ, fZ) => {
            ef((QZ => function(ZZ, fZ, QZ, aZ) {
              return af(ZZ, fZ, {
                heading: ZZ.heading + QZ * TZ,
                pitch: Math.max(-PZ, Math.min(PZ, ZZ.pitch + aZ * TZ))
              })
            }(null !== QZ && void 0 !== QZ ? QZ : Df.current.fittedView, sf(Uf), ZZ, fZ)))
          },
          onFlip: () => {
            ef((ZZ => function(ZZ, fZ) {
              return af(ZZ, fZ, {
                heading: ZZ.heading + Math.PI,
                pitch: -ZZ.pitch
              })
            }(null !== ZZ && void 0 !== ZZ ? ZZ : Df.current.fittedView, sf(Uf))))
          }
        }), null !== Yf && (0, AZ.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === RZ ? mZ("studio:heatmapBlockReadout", {
            x: Yf.x,
            y: Yf.y,
            z: Yf.z,
            count: (0, KZ.M)(Yf.value)
          }) : RZ(Yf.x, Yf.y, Yf.z, Yf.value)
        }), (0, AZ.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [DZ, (0, AZ.jsx)(hZ.U, {
            active: null === Lf,
            onClick: () => {
              ef(null)
            },
            children: (0, AZ.jsx)(oZ.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function lZ(ZZ) {
      let {
        heading: fZ,
        pitch: QZ,
        onViewFrom: sZ,
        onTurn: GZ,
        onFlip: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, uZ.J)(), rZ = (0, aZ.useRef)(null), NZ = Zf({
        heading: fZ,
        pitch: QZ
      }), gZ = ff(fZ), IZ = Nf(NZ, gZ), CZ = YZ + OZ + 2, KZ = DZ.flatMap((ZZ => [1, -1].map((fZ => {
        const QZ = yf(ZZ.direction, fZ);
        return {
          ...ZZ,
          sign: fZ,
          direction: QZ,
          endX: CZ + rf(QZ, gZ) * YZ,
          endY: CZ - rf(QZ, IZ) * YZ,
          depth: rf(QZ, NZ)
        }
      })))).sort(((ZZ, fZ) => fZ.depth - ZZ.depth));
      return (0, AZ.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * CZ,
        height: 2 * CZ,
        "aria-hidden": !0,
        onPointerDown: ZZ => {
          var fZ, QZ;
          ZZ.currentTarget.setPointerCapture(ZZ.pointerId);
          const aZ = ZZ.target,
            sZ = aZ.getAttribute("data-end");
          rZ.current = {
            pointerId: ZZ.pointerId,
            x: ZZ.clientX,
            y: ZZ.clientY,
            travel: 0,
            side: null === sZ ? null : null !== (fZ = null === (QZ = KZ[Number(sZ)]) || void 0 === QZ ? void 0 : QZ.direction) && void 0 !== fZ ? fZ : null,
            isOnMiddle: aZ.hasAttribute("data-middle")
          }
        },
        onPointerMove: ZZ => {
          const fZ = rZ.current;
          if (null === fZ || fZ.pointerId !== ZZ.pointerId) return;
          const QZ = ZZ.clientX - fZ.x,
            aZ = ZZ.clientY - fZ.y;
          fZ.x = ZZ.clientX, fZ.y = ZZ.clientY, fZ.travel += Math.abs(QZ) + Math.abs(aZ), fZ.travel >= RZ && GZ(QZ, aZ)
        },
        onPointerUp: ZZ => {
          const fZ = rZ.current;
          rZ.current = null, null === fZ || fZ.pointerId !== ZZ.pointerId || fZ.travel >= RZ || (null !== fZ.side ? sZ(fZ.side) : fZ.isOnMiddle && pZ())
        },
        onPointerCancel: () => {
          rZ.current = null
        },
        children: [KZ.map(((ZZ, fZ) => {
          const QZ = ZZ.sign > 0;
          return (0, AZ.jsxs)("g", {
            children: [(0, AZ.jsx)("line", {
              x1: CZ,
              y1: CZ,
              x2: ZZ.endX,
              y2: ZZ.endY,
              stroke: ZZ.colour,
              strokeOpacity: QZ ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, AZ.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": fZ,
              cx: ZZ.endX,
              cy: ZZ.endY,
              r: QZ ? OZ : OZ - 1,
              fill: ZZ.colour,
              fillOpacity: QZ ? 1 : .3,
              stroke: ZZ.colour,
              strokeWidth: QZ ? 0 : 1.5,
              children: (0, AZ.jsx)("title", {
                children: `${yZ("View from")} ${QZ?"+":"\u2212"}${ZZ.name}`
              })
            }), QZ && (0, AZ.jsx)("text", {
              pointerEvents: "none",
              x: ZZ.endX,
              y: ZZ.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: ZZ.name
            })]
          }, `${QZ?"+":"-"}${ZZ.name}`)
        })), (0, AZ.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: CZ,
          cy: CZ,
          r: FZ,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, AZ.jsx)("title", {
            children: yZ("View from the opposite side")
          })
        })]
      })
    }

    function xZ(ZZ) {
      var fZ, QZ, aZ;
      const {
        chunkGridOrigin: sZ,
        camera: GZ
      } = ZZ;
      if (null === sZ) return;
      const pZ = [GZ.position.x, GZ.position.y, GZ.position.z],
        yZ = [0, 2].map((ZZ => Math.floor((pZ[ZZ] + sZ[ZZ]) / vZ.h.IC))),
        rZ = ZZ.chunkGridCentre;
      if (null !== rZ && rZ.every(((ZZ, fZ) => ZZ === yZ[fZ]))) return;
      const IZ = null === (fZ = null === (QZ = ZZ.chunkGrid) || void 0 === QZ ? void 0 : QZ.isVisible) || void 0 === fZ || fZ;
      null === (aZ = ZZ.chunkGrid) || void 0 === aZ || aZ.dispose();
      const [KZ, uZ] = [0, 2].map(((ZZ, fZ) => {
        const QZ = [];
        for (let aZ = yZ[fZ] - tZ; aZ <= yZ[fZ] + tZ + 1; aZ++) QZ.push(aZ * vZ.h.IC - sZ[ZZ]);
        return QZ
      })), qZ = -sZ[1], zZ = [];
      for (const NZ of uZ) zZ.push([new gZ.c(KZ[0], qZ, NZ), new gZ.c(KZ[KZ.length - 1], qZ, NZ)]);
      for (const NZ of KZ) zZ.push([new gZ.c(NZ, qZ, uZ[0]), new gZ.c(NZ, qZ, uZ[uZ.length - 1])]);
      const hZ = (0, CZ.b)("Heatmap3DChunkGrid", {
        lines: zZ
      }, ZZ.ip);
      hZ.color = new NZ.c(.45, .6, .78), hZ.pD = !1, hZ.isVisible = IZ, ZZ.chunkGrid = hZ, ZZ.chunkGridCentre = yZ, ZZ.needsRender = !0
    }

    function wZ(ZZ, fZ, QZ, aZ) {
      ZZ.zD("matrix", function(ZZ, fZ) {
        const QZ = new Float32Array(16 * fZ);
        for (let aZ = 0; aZ < fZ; aZ++) {
          const fZ = 16 * aZ;
          QZ[fZ] = 1, QZ[fZ + 5] = 1, QZ[fZ + 10] = 1, QZ[fZ + 12] = ZZ[3 * aZ], QZ[fZ + 13] = ZZ[3 * aZ + 1], QZ[fZ + 14] = ZZ[3 * aZ + 2], QZ[fZ + 15] = 1
        }
        return QZ
      }(fZ, aZ), 16, !0), ZZ.zD("color", QZ, 4, !0), ZZ.isVisible = aZ > 0
    }

    function jZ(ZZ) {
      const {
        camera: fZ,
        translucent: QZ
      } = ZZ, aZ = [fZ.position.x, fZ.position.y, fZ.position.z], sZ = ZZ.translucentSortedFrom;
      if (null !== sZ && Math.hypot(aZ[0] - sZ[0], aZ[1] - sZ[1], aZ[2] - sZ[2]) < EZ) return;
      ZZ.translucentSortedFrom = aZ;
      const GZ = new Float64Array(QZ.count),
        pZ = new Uint32Array(QZ.count);
      for (let NZ = 0; NZ < QZ.count; NZ++) {
        const ZZ = QZ.RP[3 * NZ] - aZ[0],
          fZ = QZ.RP[3 * NZ + 1] - aZ[1],
          sZ = QZ.RP[3 * NZ + 2] - aZ[2];
        GZ[NZ] = ZZ * ZZ + fZ * fZ + sZ * sZ, pZ[NZ] = NZ
      }
      pZ.sort(((ZZ, fZ) => GZ[fZ] - GZ[ZZ]));
      const yZ = new Float32Array(3 * QZ.count),
        rZ = new Float32Array(4 * QZ.count);
      pZ.forEach(((ZZ, fZ) => {
        yZ.set(QZ.RP.subarray(3 * ZZ, 3 * ZZ + 3), 3 * fZ), rZ.set(QZ.colours.subarray(4 * ZZ, 4 * ZZ + 4), 4 * fZ)
      })), wZ(ZZ.translucentCells, yZ, rZ, QZ.count), ZZ.needsRender = !0
    }

    function BZ(ZZ, fZ) {
      const QZ = (QZ, aZ, sZ) => new gZ.c(0 === QZ ? ZZ[0] : fZ[0], 0 === aZ ? ZZ[1] : fZ[1], 0 === sZ ? ZZ[2] : fZ[2]),
        aZ = [];
      for (const sZ of [0, 1])
        for (const ZZ of [0, 1]) aZ.push([QZ(0, sZ, ZZ), QZ(1, sZ, ZZ)], [QZ(sZ, 0, ZZ), QZ(sZ, 1, ZZ)], [QZ(sZ, ZZ, 0), QZ(sZ, ZZ, 1)]);
      return aZ
    }

    function Zf(ZZ) {
      return [Math.sin(ZZ.heading) * Math.cos(ZZ.pitch), -Math.sin(ZZ.pitch), Math.cos(ZZ.heading) * Math.cos(ZZ.pitch)]
    }

    function ff(ZZ) {
      return [Math.cos(ZZ), 0, -Math.sin(ZZ)]
    }

    function Qf(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: UZ,
        pitch: kZ
      };
      const sZ = [ZZ.max[0] - ZZ.min[0], ZZ.max[1] - ZZ.min[1], ZZ.max[2] - ZZ.min[2]],
        GZ = Zf(aZ),
        pZ = ff(aZ.heading),
        yZ = Nf(GZ, pZ),
        rZ = Math.tan(QZ / 2),
        NZ = rZ * fZ;
      let gZ = 1;
      for (const IZ of [-sZ[0] / 2, sZ[0] / 2])
        for (const ZZ of [-sZ[1] / 2, sZ[1] / 2])
          for (const fZ of [-sZ[2] / 2, sZ[2] / 2]) {
            const QZ = [IZ, ZZ, fZ],
              aZ = rf(QZ, GZ);
            gZ = Math.max(gZ, Math.abs(rf(QZ, pZ)) / NZ - aZ, Math.abs(rf(QZ, yZ)) / rZ - aZ)
          }
      return {
        position: pf([ZZ.min[0] + sZ[0] / 2, ZZ.min[1] + sZ[1] / 2, ZZ.min[2] + sZ[2] / 2], yf(GZ, -gZ * VZ)),
        heading: aZ.heading,
        pitch: aZ.pitch
      }
    }

    function af(ZZ, fZ, QZ) {
      const aZ = Gf(ZZ),
        sZ = Gf(QZ),
        GZ = pf(ZZ.position, yf(fZ, -1)),
        pZ = [0, 1, 2].reduce(((ZZ, fZ) => pf(ZZ, yf(sZ[fZ], rf(GZ, aZ[fZ])))), [0, 0, 0]);
      return {
        position: pf(fZ, pZ),
        heading: QZ.heading,
        pitch: QZ.pitch
      }
    }

    function sf(ZZ) {
      return yf(pf(ZZ.min, ZZ.max), .5)
    }

    function Gf(ZZ) {
      const fZ = Zf(ZZ),
        QZ = ff(ZZ.heading);
      return [fZ, QZ, Nf(fZ, QZ)]
    }

    function pf(ZZ, fZ) {
      return [ZZ[0] + fZ[0], ZZ[1] + fZ[1], ZZ[2] + fZ[2]]
    }

    function yf(ZZ, fZ) {
      return [ZZ[0] * fZ, ZZ[1] * fZ, ZZ[2] * fZ]
    }

    function rf(ZZ, fZ) {
      return ZZ[0] * fZ[0] + ZZ[1] * fZ[1] + ZZ[2] * fZ[2]
    }

    function Nf(ZZ, fZ) {
      return [ZZ[1] * fZ[2] - ZZ[2] * fZ[1], ZZ[2] * fZ[0] - ZZ[0] * fZ[2], ZZ[0] * fZ[1] - ZZ[1] * fZ[0]]
    }
  },
  42924: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => gZ,
      c: () => aZ,
      d: () => sZ,
      g: () => CZ,
      i: () => IZ,
      k: () => yZ,
      o: () => vZ,
      s: () => uZ,
      u: () => NZ,
      x: () => rZ
    });
    const aZ = Math.PI / 2 - .001,
      sZ = .0066 * Math.PI / 180,
      GZ = 2 * Math.PI,
      pZ = 1e-9;

    function yZ(ZZ, fZ) {
      fZ.heading = ZZ.heading, fZ.pitch = ZZ.pitch
    }

    function rZ(ZZ, fZ) {
      const QZ = fZ - ZZ;
      return QZ - GZ * Math.floor((QZ + Math.PI) / GZ)
    }

    function NZ(ZZ) {
      if (!Number.isFinite(ZZ)) return ZZ;
      const fZ = ZZ - GZ * Math.floor(ZZ / GZ);
      return fZ < GZ ? fZ : 0
    }

    function gZ(ZZ, fZ) {
      return ZZ + rZ(ZZ, fZ)
    }

    function IZ(ZZ) {
      return Math.max(-aZ, Math.min(aZ, ZZ))
    }

    function CZ(ZZ, fZ, QZ) {
      const aZ = Math.cos(fZ);
      return QZ[0] = aZ * Math.sin(ZZ), QZ[1] = -Math.sin(fZ), QZ[2] = aZ * Math.cos(ZZ), QZ
    }

    function KZ(ZZ, fZ, QZ, aZ) {
      const sZ = Math.sqrt(ZZ * ZZ + QZ * QZ);
      return sZ < pZ && Math.abs(fZ) < pZ || (sZ >= pZ && (aZ.heading = Math.atan2(ZZ, QZ)), aZ.pitch = IZ(Math.atan2(-fZ, sZ) + 0)), aZ
    }

    function vZ(ZZ, fZ) {
      return KZ(ZZ[0], ZZ[1], ZZ[2], fZ)
    }

    function uZ(ZZ, fZ, QZ) {
      return KZ(fZ[0] - ZZ[0], fZ[1] - ZZ[1], fZ[2] - ZZ[2], QZ)
    }
  },
  44373: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ
    });
    var aZ = QZ(4543),
      sZ = QZ(4548);

    function GZ() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function pZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
      (0, sZ.s)(aZ.l.PointerLock, aZ.n.Releasing, 0, 0, 0), ZZ()
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
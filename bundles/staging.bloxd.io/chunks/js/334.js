export const id = 334;
export const ids = [334];
export const modules = {
  44285: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => oU
    });
    aU(10354);
    var EU = aU(76),
      cU = aU(44287),
      XU = aU(44561),
      dU = aU(44670),
      HU = aU(44697),
      sU = aU(44703),
      hU = aU(44769),
      DU = aU(44772),
      vU = aU(44777),
      AU = aU(44810),
      nU = (aU(44812), aU(768)),
      MU = aU(951),
      KU = aU(1609),
      VU = aU(28),
      bU = aU(6508),
      CU = aU(2018),
      rU = aU(1932),
      TU = aU(10348),
      fU = aU(10363),
      WU = aU(44814),
      qU = aU(43407),
      lU = aU(1455);
    const RU = 1.2,
      FU = .2,
      PU = new Set(["Escape", "KeyG"]),
      IU = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      ZU = "ArrowUp",
      xU = new Set([...Object.keys(IU), ZU, "ArrowDown"]),
      zU = 32,
      BU = 1,
      uU = 10,
      YU = "F4",
      NU = "Period",
      LU = Math.PI / 2 - .001,
      GU = Math.PI / 6,
      SU = Math.PI / 6,
      iU = 1.08,
      jU = [{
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
      eU = 24,
      QU = 7,
      tU = 4,
      JU = .01,
      yU = 4;

    function kU(UU) {
      return [UU.max[0] - UU.min[0] + 1, UU.max[1] - UU.min[1] + 1, UU.max[2] - UU.min[2] + 1]
    }

    function oU(UU) {
      let {
        heatmap: pU,
        scale: aU,
        fullyOpaqueFrom: cU,
        bounds: XU,
        fitBounds: dU,
        schematic: HU,
        controls: sU,
        onStepTime: hU,
        onShowAllTime: DU,
        onTogglePlaying: vU,
        getReadout: AU = null
      } = UU;
      const {
        t: MU
      } = (0, KU.J)(), {
        clientEscMenuOptions: zU
      } = (0, VU.o)(["clientEscMenuOptions"]), BU = (0, EU.useRef)(null), uU = (0, EU.useRef)(null), GU = (0, EU.useRef)(null), SU = (0, bU.e)(BU), [iU, jU] = (0, EU.useState)(!1), [eU, QU] = (0, EU.useState)(!1), [tU, JU] = (0, EU.useState)(!0), yU = (0, EU.useRef)(!1), [oU, Up] = (0, EU.useState)(!1), pp = eU || !tU && oU, [ap, Xp] = (0, EU.useState)(!1), [Hp, hp] = (0, EU.useState)(!0), [Kp, bp] = (0, EU.useState)(null), Wp = XU.min, [qp, lp] = (0, EU.useState)(Wp);
      qp[0] === Wp[0] && qp[1] === Wp[1] && qp[2] === Wp[2] || (lp(Wp), null !== Kp && bp({
        ...Kp,
        position: Tp(Kp.position, Tp(qp, fp(Wp, -1)))
      }));
      const Rp = (0, EU.useMemo)((() => kU(XU)), [XU]),
        Fp = (0, EU.useMemo)((() => mU(pU, Wp)), [pU, Wp]),
        Pp = RU * zU.cameraFOV / 100,
        Ip = SU.height > 0 ? SU.width / SU.height : 1,
        Zp = (0, EU.useMemo)((() => Dp(dU, Wp)), [dU, Wp]),
        xp = vp(Zp, Ip, Pp),
        zp = null !== Kp && void 0 !== Kp ? Kp : xp,
        Bp = (0, EU.useRef)({
          fittedView: xp,
          fieldOfView: Pp,
          mouseSensitivity: zU.mouseSensitivity,
          canLock: tU
        });
      Bp.current = {
        fittedView: xp,
        fieldOfView: Pp,
        mouseSensitivity: zU.mouseSensitivity,
        canLock: tU
      };
      const Yp = (0, EU.useMemo)((() => {
          if (!pp) return null;
          const UU = (UU, aU, EU) => {
              var cU, XU, dU;
              return null !== (cU = null === (XU = pU.frequencies[UU + Wp[0]]) || void 0 === XU || null === (dU = XU[aU + Wp[1]]) || void 0 === dU ? void 0 : dU[EU + Wp[2]]) && void 0 !== cU ? cU : 0
            },
            EU = rp(zp.position, sp(zp), Rp, ((pU, EU, XU) => (0, TU.t)(UU(pU, EU, XU), aU, cU)));
          return null === EU ? null : {
            x: EU[0] + Wp[0],
            y: EU[1] + Wp[1],
            z: EU[2] + Wp[2],
            value: UU(EU[0], EU[1], EU[2])
          }
        }), [pp, pU, Wp, zp, Rp, aU, cU]),
        {
          keyHandlers: Np
        } = (0, fU.d)({
          isEnabled: pp,
          claimedKeyCodes: xU,
          gI: UU => {
            bp((pU => Cp(null !== pU && void 0 !== pU ? pU : Bp.current.fittedView, UU)))
          },
          onZoomChange: Xp
        });
      (0, EU.useEffect)((() => {
        const UU = uU.current;
        if (!UU) return;
        let pU;
        try {
          pU = wU(UU, Bp.current.fieldOfView)
        } catch (aU) {
          return console.error("Failed to start the 3D heatmap", aU), void jU(!0)
        }
        return GU.current = pU, pU.engine.runRenderLoop((() => {
          const UU = pU.camera;
          UU.fov !== pU.targetFieldOfView && (UU.fov += (pU.targetFieldOfView - UU.fov) * (UU.fov > pU.targetFieldOfView ? .3 : .2), Math.abs(pU.targetFieldOfView - UU.fov) < 5e-4 && (UU.fov = pU.targetFieldOfView), pU.needsRender = !0), pU.needsRender && (pU.ip.render(), pU.needsRender = !pU.ip.isReady() || !pU.engine.areAllEffectsReady())
        })), () => {
          GU.current = null, pU.engine.dispose()
        }
      }), []), (0, EU.useEffect)((() => {
        const UU = uU.current;
        if (!UU) return;
        const pU = () => {
            yU.current = !1, QU(document.pointerLockElement === UU)
          },
          aU = () => {
            yU.current && (yU.current = !1, JU(!1))
          },
          EU = pU => {
            const aU = !Bp.current.canLock && document.activeElement === UU && 0 !== (1 & pU.buttons);
            if (document.pointerLockElement !== UU && !aU) return;
            const EU = Bp.current.mouseSensitivity * qU.e;
            bp((UU => Ap(null !== UU && void 0 !== UU ? UU : Bp.current.fittedView, pU.movementX * EU, pU.movementY * EU)))
          };
        return document.addEventListener("pointerlockchange", pU), document.addEventListener("pointerlockerror", aU), document.addEventListener("pointermove", EU), () => {
          document.removeEventListener("pointerlockchange", pU), document.removeEventListener("pointerlockerror", aU), document.removeEventListener("pointermove", EU), document.pointerLockElement === UU && (0, WU.b)()
        }
      }), []), (0, EU.useEffect)((() => {
        const UU = GU.current;
        null !== UU && 0 !== SU.width && 0 !== SU.height && (UU.engine.resize(), UU.needsRender = !0)
      }), [SU.width, SU.height]), (0, EU.useEffect)((() => {
        const UU = GU.current;
        null !== UU && (UU.targetFieldOfView = Pp * (ap ? FU : 1))
      }), [Pp, ap]), (0, EU.useEffect)((() => {
        const UU = GU.current;
        null !== UU && Ep(UU, Fp, aU, cU)
      }), [Fp, aU, cU]), (0, EU.useEffect)((() => {
        const UU = GU.current;
        null !== UU && OU(UU, XU.min)
      }), [XU]), (0, EU.useEffect)((() => {
        const UU = GU.current;
        null !== UU && cp(UU, HU, XU)
      }), [HU, XU]), (0, EU.useEffect)((() => {
        const UU = GU.current;
        null !== UU && null !== UU.chunkGrid && (UU.chunkGrid.isVisible = Hp, UU.needsRender = !0)
      }), [Hp, XU]), (0, EU.useEffect)((() => {
        const UU = GU.current;
        null !== UU && dp(UU, zp, Rp)
      }), [zp, Rp]), (0, EU.useEffect)((() => {
        const UU = GU.current;
        null !== UU && (UU.targetOutline.isVisible = null !== Yp, null !== Yp && UU.targetOutline.position.set(Yp.x - Wp[0] + .5, Yp.y - Wp[1] + .5, Yp.z - Wp[2] + .5), UU.needsRender = !0)
      }), [Yp, Wp]);
      const Lp = () => {
        const UU = uU.current;
        null !== UU && document.pointerLockElement === UU ? (0, WU.b)() : null === UU || void 0 === UU || UU.blur()
      };
      return (0, lU.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: BU,
        children: [(0, lU.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          "data-click-sound": "off",
          ref: uU,
          style: {
            width: `${SU.width}px`,
            height: `${SU.height}px`
          },
          tabIndex: 0,
          "aria-label": MU("3D heatmap"),
          onClick: () => {
            const UU = uU.current;
            if (null === UU) return;
            if (UU.focus({
                preventScroll: !0
              }), eU || !tU) return;
            const pU = UU.requestPointerLock();
            pU instanceof Promise ? pU.catch((UU => {
              UU instanceof DOMException && ("WrongDocumentError" === UU.name || "NotSupportedError" === UU.name) && JU(!1)
            })) : yU.current = !0
          },
          ...Np,
          onKeyDown: UU => {
            if (pp && PU.has(UU.code)) return UU.preventDefault(), void Lp();
            const pU = IU[UU.code];
            return pp && void 0 !== pU ? (UU.preventDefault(), void hU(pU)) : pp && (0, fU.c)("replayPlayPause", UU.code) && !(0, fU.c)("Zoom", UU.code) ? (UU.preventDefault(), void(UU.repeat || vU())) : pp && UU.code === ZU ? (UU.preventDefault(), void DU()) : pp && UU.code === NU ? (UU.preventDefault(), void bp(null)) : pp && UU.code === YU ? (UU.preventDefault(), void hp((UU => !UU))) : void Np.onKeyDown(UU)
          },
          onFocus: () => {
            Up(!0)
          },
          onBlur: () => {
            Up(!1), Np.onBlur()
          }
        }), iU && (0, lU.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: MU("3D view isn't available in this browser.")
        }), pp && (0, lU.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, lU.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: zp.position.map(((UU, pU) => (UU + Wp[pU]).toFixed(2))).join(" ")
        }), Hp && (0, lU.jsx)(gU, {
          heading: zp.heading,
          pitch: zp.pitch,
          onViewFrom: UU => {
            const pU = fp(UU, -1),
              aU = 0 === pU[1] ? {
                heading: Math.atan2(pU[0], pU[2]),
                pitch: 0
              } : {
                heading: zp.heading,
                pitch: pU[1] < 0 ? LU : -LU
              };
            bp(vp(Zp, Ip, Pp, aU))
          },
          onTurn: (UU, pU) => {
            bp((aU => np(null !== aU && void 0 !== aU ? aU : Bp.current.fittedView, Vp(Zp), UU, pU)))
          },
          onFlip: () => {
            bp((UU => Mp(null !== UU && void 0 !== UU ? UU : Bp.current.fittedView, Vp(Zp))))
          }
        }), null !== Yp && (0, lU.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === AU ? MU("studio:heatmapBlockReadout", {
            x: Yp.x,
            y: Yp.y,
            z: Yp.z,
            count: (0, nU.H)(Yp.value)
          }) : AU(Yp.x, Yp.y, Yp.z, Yp.value)
        }), (0, lU.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [sU, (0, lU.jsx)(CU.V, {
            active: null === Kp,
            onClick: () => {
              bp(null)
            },
            children: (0, lU.jsx)(rU.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function gU(UU) {
      let {
        heading: pU,
        pitch: aU,
        onViewFrom: cU,
        onTurn: XU,
        onFlip: dU
      } = UU;
      const {
        t: HU
      } = (0, KU.J)(), sU = (0, EU.useRef)(null), hU = sp({
        heading: pU,
        pitch: aU
      }), DU = hp(pU), vU = qp(hU, DU), AU = eU + QU + 2, nU = jU.flatMap((UU => [1, -1].map((pU => {
        const aU = fp(UU.direction, pU);
        return {
          ...UU,
          sign: pU,
          direction: aU,
          endX: AU + Wp(aU, DU) * eU,
          endY: AU - Wp(aU, vU) * eU,
          depth: Wp(aU, hU)
        }
      })))).sort(((UU, pU) => pU.depth - UU.depth));
      return (0, lU.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * AU,
        height: 2 * AU,
        "aria-hidden": !0,
        onPointerDown: UU => {
          var pU, aU;
          UU.currentTarget.setPointerCapture(UU.pointerId);
          const EU = UU.target,
            cU = EU.getAttribute("data-end");
          sU.current = {
            pointerId: UU.pointerId,
            x: UU.clientX,
            y: UU.clientY,
            travel: 0,
            side: null === cU ? null : null !== (pU = null === (aU = nU[Number(cU)]) || void 0 === aU ? void 0 : aU.direction) && void 0 !== pU ? pU : null,
            isOnMiddle: EU.hasAttribute("data-middle")
          }
        },
        onPointerMove: UU => {
          const pU = sU.current;
          if (null === pU || pU.pointerId !== UU.pointerId) return;
          const aU = UU.clientX - pU.x,
            EU = UU.clientY - pU.y;
          pU.x = UU.clientX, pU.y = UU.clientY, pU.travel += Math.abs(aU) + Math.abs(EU), pU.travel >= yU && XU(aU, EU)
        },
        onPointerUp: UU => {
          const pU = sU.current;
          sU.current = null, null === pU || pU.pointerId !== UU.pointerId || pU.travel >= yU || (null !== pU.side ? cU(pU.side) : pU.isOnMiddle && dU())
        },
        onPointerCancel: () => {
          sU.current = null
        },
        children: [nU.map(((UU, pU) => {
          const aU = UU.sign > 0;
          return (0, lU.jsxs)("g", {
            children: [(0, lU.jsx)("line", {
              x1: AU,
              y1: AU,
              x2: UU.endX,
              y2: UU.endY,
              stroke: UU.colour,
              strokeOpacity: aU ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, lU.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": pU,
              cx: UU.endX,
              cy: UU.endY,
              r: aU ? QU : QU - 1,
              fill: UU.colour,
              fillOpacity: aU ? 1 : .3,
              stroke: UU.colour,
              strokeWidth: aU ? 0 : 1.5,
              children: (0, lU.jsx)("title", {
                children: `${HU("View from")} ${aU?"+":"\u2212"}${UU.name}`
              })
            }), aU && (0, lU.jsx)("text", {
              pointerEvents: "none",
              x: UU.endX,
              y: UU.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: UU.name
            })]
          }, `${aU?"+":"-"}${UU.name}`)
        })), (0, lU.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: AU,
          cy: AU,
          r: tU,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, lU.jsx)("title", {
            children: HU("View from the opposite side")
          })
        })]
      })
    }

    function mU(UU, pU) {
      const aU = [],
        EU = [];
      for (const [cU, XU] of Object.entries(UU.frequencies)) {
        const UU = Number(cU);
        for (const [cU, dU] of Object.entries(XU)) {
          const XU = Number(cU);
          for (const [cU, HU] of Object.entries(dU)) HU <= 0 || (aU.push(UU - pU[0], XU - pU[1], Number(cU) - pU[2]), EU.push(HU))
        }
      }
      return {
        positions: Int32Array.from(aU),
        values: Float64Array.from(EU),
        count: EU.length
      }
    }

    function wU(UU, pU) {
      const aU = new cU.c(UU, !0, {
          stencil: !1
        }, !0),
        EU = new XU.c(aU),
        [nU, MU, KU] = TU.G;
      EU.clearColor = new hU.f(nU / 255, MU / 255, KU / 255, 1);
      const VU = new dU.e("Heatmap3DCamera", DU.c.Zero(), EU);
      VU.fov = pU, VU.minZ = .05;
      const bU = new HU.d("Heatmap3DLight", new DU.c(.4, 1, -.6), EU);
      bU.diffuse = hU.e.White(), bU.groundColor = hU.e.Black(), bU.specular = hU.e.Black();
      const CU = new sU.e("Heatmap3DCellMaterial", EU);
      CU.diffuseColor = new hU.e(.4, .4, .4), CU.emissiveColor = new hU.e(.62, .62, .62), CU.specularColor = hU.e.Black();
      const rU = (0, vU.c)("Heatmap3DCells", {
        size: 1
      }, EU);
      rU.material = CU, rU.jB = !1, rU.pY = !0, rU.isVisible = !1;
      const fU = (0, vU.c)("Heatmap3DTranslucentCells", {
        size: 1
      }, EU);
      fU.material = CU, fU.hasVertexAlpha = !0, fU.jB = !1, fU.pY = !0, fU.isVisible = !1;
      const WU = new sU.e("Heatmap3DSchematicMaterial", EU);
      WU.diffuseColor = new hU.e(.6, .6, .6), WU.emissiveColor = new hU.e(.4, .4, .4), WU.specularColor = hU.e.Black();
      const qU = (0, vU.c)("Heatmap3DSchematicBlocks", {
        size: 1
      }, EU);
      qU.material = WU, qU.jB = !1, qU.pY = !0, qU.isVisible = !1;
      const lU = (0, AU.b)("Heatmap3DTarget", {
        lines: Hp([-.52, -.52, -.52], [.52, .52, .52])
      }, EU);
      return lU.color = new hU.e(.06, .14, .23), lU.renderingGroupId = 1, lU.jB = !1, lU.isVisible = !1, {
        engine: aU,
        ip: EU,
        camera: VU,
        cells: rU,
        translucentCells: fU,
        translucent: {
          YF: new Float32Array(0),
          colours: new Float32Array(0),
          count: 0
        },
        translucentSortedFrom: null,
        schematicBlocks: qU,
        targetOutline: lU,
        chunkGrid: null,
        chunkGridCentre: null,
        chunkGridOrigin: null,
        targetFieldOfView: pU,
        needsRender: !0
      }
    }

    function OU(UU, pU) {
      UU.chunkGridOrigin = pU, UU.chunkGridCentre = null, Up(UU)
    }

    function Up(UU) {
      var pU, aU, EU;
      const {
        chunkGridOrigin: cU,
        camera: XU
      } = UU;
      if (null === cU) return;
      const dU = [XU.position.x, XU.position.y, XU.position.z],
        HU = [0, 2].map((UU => Math.floor((dU[UU] + cU[UU]) / MU.f.vA))),
        sU = UU.chunkGridCentre;
      if (null !== sU && sU.every(((UU, pU) => UU === HU[pU]))) return;
      const vU = null === (pU = null === (aU = UU.chunkGrid) || void 0 === aU ? void 0 : aU.isVisible) || void 0 === pU || pU;
      null === (EU = UU.chunkGrid) || void 0 === EU || EU.dispose();
      const [nU, KU] = [0, 2].map(((UU, pU) => {
        const aU = [];
        for (let EU = HU[pU] - uU; EU <= HU[pU] + uU + 1; EU++) aU.push(EU * MU.f.vA - cU[UU]);
        return aU
      })), VU = -cU[1], bU = [];
      for (const hU of KU) bU.push([new DU.c(nU[0], VU, hU), new DU.c(nU[nU.length - 1], VU, hU)]);
      for (const hU of nU) bU.push([new DU.c(hU, VU, KU[0]), new DU.c(hU, VU, KU[KU.length - 1])]);
      const CU = (0, AU.b)("Heatmap3DChunkGrid", {
        lines: bU
      }, UU.ip);
      CU.color = new hU.e(.45, .6, .78), CU.jB = !1, CU.isVisible = vU, UU.chunkGrid = CU, UU.chunkGridCentre = HU, UU.needsRender = !0
    }

    function pp(UU, pU) {
      const aU = new Float32Array(16 * pU);
      for (let EU = 0; EU < pU; EU++) {
        const pU = 16 * EU;
        aU[pU] = 1, aU[pU + 5] = 1, aU[pU + 10] = 1, aU[pU + 12] = UU[3 * EU], aU[pU + 13] = UU[3 * EU + 1], aU[pU + 14] = UU[3 * EU + 2], aU[pU + 15] = 1
      }
      return aU
    }

    function ap(UU, pU, aU, EU) {
      UU.aY("matrix", pp(pU, EU), 16, !0), UU.aY("color", aU, 4, !0), UU.isVisible = EU > 0
    }

    function Ep(UU, pU, aU, EU) {
      const cU = [],
        XU = [],
        dU = [],
        HU = [];
      for (let sU = 0; sU < pU.count; sU++) {
        const UU = pU.values[sU],
          hU = (0, TU.t)(UU, aU, EU);
        if (hU <= 0) continue;
        const [DU, vU, AU] = (0, TU.m)((0, TU.A)(UU, aU)), nU = hU >= 1;
        (nU ? cU : dU).push(pU.positions[3 * sU] + .5, pU.positions[3 * sU + 1] + .5, pU.positions[3 * sU + 2] + .5), (nU ? XU : HU).push(DU / 255, vU / 255, AU / 255, hU)
      }
      ap(UU.cells, Float32Array.from(cU), Float32Array.from(XU), XU.length / 4), UU.translucent = {
        YF: Float32Array.from(dU),
        colours: Float32Array.from(HU),
        count: HU.length / 4
      }, UU.translucentSortedFrom = null, Xp(UU), UU.needsRender = !0
    }

    function cp(UU, pU, aU) {
      const EU = [],
        cU = [];
      if (null !== pU) {
        const {
          positions: UU,
          colours: XU,
          count: dU
        } = pU.surface;
        for (let pU = 0; pU < dU; pU++) {
          const dU = [UU[3 * pU], UU[3 * pU + 1], UU[3 * pU + 2]];
          [0, 1, 2].every((UU => dU[UU] >= aU.min[UU] - zU && dU[UU] <= aU.max[UU] + zU)) && (EU.push(dU[0] - aU.min[0] + .5, dU[1] - aU.min[1] + .5, dU[2] - aU.min[2] + .5), cU.push(XU[3 * pU] / 255, XU[3 * pU + 1] / 255, XU[3 * pU + 2] / 255, 1))
        }
      }
      ap(UU.schematicBlocks, Float32Array.from(EU), Float32Array.from(cU), cU.length / 4), UU.needsRender = !0
    }

    function Xp(UU) {
      const {
        camera: pU,
        translucent: aU
      } = UU, EU = [pU.position.x, pU.position.y, pU.position.z], cU = UU.translucentSortedFrom;
      if (null !== cU && Math.hypot(EU[0] - cU[0], EU[1] - cU[1], EU[2] - cU[2]) < BU) return;
      UU.translucentSortedFrom = EU;
      const XU = new Float64Array(aU.count),
        dU = new Uint32Array(aU.count);
      for (let hU = 0; hU < aU.count; hU++) {
        const UU = aU.YF[3 * hU] - EU[0],
          pU = aU.YF[3 * hU + 1] - EU[1],
          cU = aU.YF[3 * hU + 2] - EU[2];
        XU[hU] = UU * UU + pU * pU + cU * cU, dU[hU] = hU
      }
      dU.sort(((UU, pU) => XU[pU] - XU[UU]));
      const HU = new Float32Array(3 * aU.count),
        sU = new Float32Array(4 * aU.count);
      dU.forEach(((UU, pU) => {
        HU.set(aU.YF.subarray(3 * UU, 3 * UU + 3), 3 * pU), sU.set(aU.colours.subarray(4 * UU, 4 * UU + 4), 4 * pU)
      })), ap(UU.translucentCells, HU, sU, aU.count), UU.needsRender = !0
    }

    function dp(UU, pU, aU) {
      const {
        camera: EU
      } = UU;
      EU.position.set(pU.position[0], pU.position[1], pU.position[2]), EU.rotation.set(pU.pitch, pU.heading, 0);
      const cU = (uU + 1) * MU.f.vA * Math.sqrt(3);
      EU.maxZ = Math.max(cU, Math.hypot(...Tp(pU.position, fp(Vp({
        min: [0, 0, 0],
        max: aU
      }), -1))) + 2 * Math.hypot(...aU)), Up(UU), Xp(UU), UU.needsRender = !0
    }

    function Hp(UU, pU) {
      const aU = (aU, EU, cU) => new DU.c(0 === aU ? UU[0] : pU[0], 0 === EU ? UU[1] : pU[1], 0 === cU ? UU[2] : pU[2]),
        EU = [];
      for (const cU of [0, 1])
        for (const UU of [0, 1]) EU.push([aU(0, cU, UU), aU(1, cU, UU)], [aU(cU, 0, UU), aU(cU, 1, UU)], [aU(cU, UU, 0), aU(cU, UU, 1)]);
      return EU
    }

    function sp(UU) {
      return [Math.sin(UU.heading) * Math.cos(UU.pitch), -Math.sin(UU.pitch), Math.cos(UU.heading) * Math.cos(UU.pitch)]
    }

    function hp(UU) {
      return [Math.cos(UU), 0, -Math.sin(UU)]
    }

    function Dp(UU, pU) {
      return {
        min: [UU.min[0] - pU[0], UU.min[1] - pU[1], UU.min[2] - pU[2]],
        max: [UU.max[0] - pU[0] + 1, UU.max[1] - pU[1] + 1, UU.max[2] - pU[2] + 1]
      }
    }

    function vp(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: GU,
        pitch: SU
      };
      const cU = [UU.max[0] - UU.min[0], UU.max[1] - UU.min[1], UU.max[2] - UU.min[2]],
        XU = sp(EU),
        dU = hp(EU.heading),
        HU = qp(XU, dU),
        sU = Math.tan(aU / 2),
        hU = sU * pU;
      let DU = 1;
      for (const vU of [-cU[0] / 2, cU[0] / 2])
        for (const UU of [-cU[1] / 2, cU[1] / 2])
          for (const pU of [-cU[2] / 2, cU[2] / 2]) {
            const aU = [vU, UU, pU],
              EU = Wp(aU, XU);
            DU = Math.max(DU, Math.abs(Wp(aU, dU)) / hU - EU, Math.abs(Wp(aU, HU)) / sU - EU)
          }
      return {
        position: Tp([UU.min[0] + cU[0] / 2, UU.min[1] + cU[1] / 2, UU.min[2] + cU[2] / 2], fp(XU, -DU * iU)),
        heading: EU.heading,
        pitch: EU.pitch
      }
    }

    function Ap(UU, pU, aU) {
      const EU = 2 * Math.PI;
      return {
        ...UU,
        heading: ((UU.heading + pU) % EU + EU) % EU,
        pitch: Math.max(-LU, Math.min(LU, UU.pitch + aU))
      }
    }

    function np(UU, pU, aU, EU) {
      return Kp(UU, pU, {
        heading: UU.heading + aU * JU,
        pitch: Math.max(-LU, Math.min(LU, UU.pitch + EU * JU))
      })
    }

    function Mp(UU, pU) {
      return Kp(UU, pU, {
        heading: UU.heading + Math.PI,
        pitch: -UU.pitch
      })
    }

    function Kp(UU, pU, aU) {
      const EU = bp(UU),
        cU = bp(aU),
        XU = Tp(UU.position, fp(pU, -1)),
        dU = [0, 1, 2].reduce(((UU, pU) => Tp(UU, fp(cU[pU], Wp(XU, EU[pU])))), [0, 0, 0]);
      return {
        position: Tp(pU, dU),
        heading: aU.heading,
        pitch: aU.pitch
      }
    }

    function Vp(UU) {
      return fp(Tp(UU.min, UU.max), .5)
    }

    function bp(UU) {
      const pU = sp(UU),
        aU = hp(UU.heading);
      return [pU, aU, qp(pU, aU)]
    }

    function Cp(UU, pU) {
      const aU = Tp(Tp(fp([Math.sin(UU.heading), 0, Math.cos(UU.heading)], pU.forward), fp(hp(UU.heading), pU.right)), [0, pU.up, 0]);
      return {
        ...UU,
        position: Tp(UU.position, aU)
      }
    }

    function rp(UU, pU, aU, EU) {
      let cU = 0,
        XU = 1 / 0;
      for (const vU of [0, 1, 2]) {
        if (0 === pU[vU]) {
          if (UU[vU] < 0 || UU[vU] > aU[vU]) return null;
          continue
        }
        const EU = (0 - UU[vU]) / pU[vU],
          dU = (aU[vU] - UU[vU]) / pU[vU];
        cU = Math.max(cU, Math.min(EU, dU)), XU = Math.min(XU, Math.max(EU, dU))
      }
      if (cU > XU) return null;
      const dU = [0, 1, 2].map((EU => Math.min(aU[EU] - 1, Math.max(0, Math.floor(UU[EU] + pU[EU] * cU))))),
        HU = [0, 1, 2].map((UU => Math.sign(pU[UU]))),
        sU = [0, 1, 2].map((aU => {
          if (0 === HU[aU]) return 1 / 0;
          return ((HU[aU] > 0 ? dU[aU] + 1 : dU[aU]) - UU[aU]) / pU[aU]
        })),
        hU = [0, 1, 2].map((UU => 0 === HU[UU] ? 1 / 0 : Math.abs(1 / pU[UU])));
      let DU = null;
      for (;;) {
        const UU = EU(dU[0], dU[1], dU[2]);
        if (UU >= 1) return dU;
        UU > 0 && (DU = [dU[0], dU[1], dU[2]]);
        const pU = sU[0] < sU[1] ? sU[0] < sU[2] ? 0 : 2 : sU[1] < sU[2] ? 1 : 2;
        if (sU[pU] > XU) return DU;
        if (dU[pU] += HU[pU], sU[pU] += hU[pU], dU[pU] < 0 || dU[pU] >= aU[pU]) return DU
      }
    }

    function Tp(UU, pU) {
      return [UU[0] + pU[0], UU[1] + pU[1], UU[2] + pU[2]]
    }

    function fp(UU, pU) {
      return [UU[0] * pU, UU[1] * pU, UU[2] * pU]
    }

    function Wp(UU, pU) {
      return UU[0] * pU[0] + UU[1] * pU[1] + UU[2] * pU[2]
    }

    function qp(UU, pU) {
      return [UU[1] * pU[2] - UU[2] * pU[1], UU[2] * pU[0] - UU[0] * pU[2], UU[0] * pU[1] - UU[1] * pU[0]]
    }
  },
  43407: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      e: () => cU,
      f: () => AU,
      j: () => vU,
      l: () => HU,
      p: () => MU,
      r: () => KU,
      s: () => hU,
      u: () => sU,
      w: () => DU
    });
    const EU = Math.PI / 2 - .001,
      cU = .0066 * Math.PI / 180,
      XU = 2 * Math.PI,
      dU = 1e-9;

    function HU(UU, pU) {
      pU.heading = UU.heading, pU.pitch = UU.pitch
    }

    function sU(UU, pU) {
      const aU = pU - UU;
      return aU - XU * Math.floor((aU + Math.PI) / XU)
    }

    function hU(UU) {
      if (!Number.isFinite(UU)) return UU;
      const pU = UU - XU * Math.floor(UU / XU);
      return pU < XU ? pU : 0
    }

    function DU(UU, pU) {
      return UU + sU(UU, pU)
    }

    function vU(UU) {
      return Math.max(-EU, Math.min(EU, UU))
    }

    function AU(UU, pU, aU) {
      const EU = Math.cos(pU);
      return aU[0] = EU * Math.sin(UU), aU[1] = -Math.sin(pU), aU[2] = EU * Math.cos(UU), aU
    }

    function nU(UU, pU, aU, EU) {
      const cU = Math.sqrt(UU * UU + aU * aU);
      return cU < dU && Math.abs(pU) < dU || (cU >= dU && (EU.heading = Math.atan2(UU, aU)), EU.pitch = vU(Math.atan2(-pU, cU) + 0)), EU
    }

    function MU(UU, pU) {
      return nU(UU[0], UU[1], UU[2], pU)
    }

    function KU(UU, pU, aU) {
      return nU(pU[0] - UU[0], pU[1] - UU[1], pU[2] - UU[2], aU)
    }
  },
  44814: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(5061),
      cU = aU(5065);

    function XU() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function dU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XU;
      (0, cU.v)(EU.f.PointerLock, EU.g.Releasing, 0, 0, 0), UU()
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
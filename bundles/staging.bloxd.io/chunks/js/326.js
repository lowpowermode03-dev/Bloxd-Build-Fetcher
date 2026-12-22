export const id = 326;
export const ids = [326];
export const modules = {
  43328: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => yk
    });
    Gk(9530);
    var Qk = Gk(68),
      hk = Gk(43335),
      ck = Gk(43616),
      xk = Gk(43715),
      Hk = Gk(43741),
      Jk = Gk(43749),
      dk = Gk(43809),
      Zk = Gk(43818),
      jk = Gk(43825),
      Mk = Gk(43865),
      nk = (Gk(43870), Gk(434)),
      ek = Gk(906),
      Xk = Gk(1424),
      Uk = Gk(19),
      gk = Gk(5760),
      lk = Gk(1913),
      pk = Gk(1807),
      qk = Gk(9526),
      Ck = Gk(9534),
      Rk = Gk(43876),
      Pk = Gk(42382),
      Lk = Gk(1322);
    const ik = 1.2,
      Ik = .2,
      Tk = new Set(["Escape", "KeyG"]),
      vk = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Sk = "ArrowUp",
      uk = new Set([...Object.keys(vk), Sk, "ArrowDown"]),
      Dk = 32,
      ak = 1,
      wk = 10,
      Ek = "F4",
      Yk = "Period",
      Ok = Math.PI / 2 - .001,
      Kk = Math.PI / 6,
      bk = Math.PI / 6,
      tk = 1.08,
      Bk = [{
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
      Nk = 24,
      Wk = 7,
      Vk = 4,
      zk = .01,
      Ak = 4;

    function yk(kk) {
      let {
        heatmap: mk,
        scale: Gk,
        fullyOpaqueFrom: ak,
        bounds: Kk,
        fitBounds: bk,
        schematic: tk,
        controls: Bk,
        onStepTime: Nk,
        onShowAllTime: Wk,
        onTogglePlaying: Vk,
        getReadout: Ak = null
      } = kk;
      const {
        t: yk
      } = (0, Xk.F)(), {
        clientEscMenuOptions: xm
      } = (0, Uk.o)(["clientEscMenuOptions"]), dm = (0, Qk.useRef)(null), Zm = (0, Qk.useRef)(null), jm = (0, Qk.useRef)(null), Mm = (0, gk.b)(dm), [nm, em] = (0, Qk.useState)(!1), [Xm, Um] = (0, Qk.useState)(!1), [gm, lm] = (0, Qk.useState)(!0), pm = (0, Qk.useRef)(!1), [qm, Cm] = (0, Qk.useState)(!1), om = Xm || !gm && qm, [Rm, Pm] = (0, Qk.useState)(!1), [Lm, im] = (0, Qk.useState)(!0), [Im, Tm] = (0, Qk.useState)(null), Sm = Kk.min, [um, Dm] = (0, Qk.useState)(Sm);
      um[0] === Sm[0] && um[1] === Sm[1] && um[2] === Sm[2] || (Dm(Sm), null !== Im && Tm({
        ...Im,
        position: Hm(Im.position, Hm(um, Jm(Sm, -1)))
      }));
      const am = (0, Qk.useMemo)((() => function(kk) {
          return [kk.max[0] - kk.min[0] + 1, kk.max[1] - kk.min[1] + 1, kk.max[2] - kk.min[2] + 1]
        }(Kk)), [Kk]),
        wm = (0, Qk.useMemo)((() => function(kk, mk) {
          const Gk = [],
            Qk = [];
          for (const [hk, ck] of Object.entries(kk.frequencies)) {
            const kk = Number(hk);
            for (const [hk, xk] of Object.entries(ck)) {
              const ck = Number(hk);
              for (const [hk, Hk] of Object.entries(xk)) Hk <= 0 || (Gk.push(kk - mk[0], ck - mk[1], Number(hk) - mk[2]), Qk.push(Hk))
            }
          }
          return {
            positions: Int32Array.from(Gk),
            values: Float64Array.from(Qk),
            count: Qk.length
          }
        }(mk, Sm)), [mk, Sm]),
        Em = ik * xm.cameraFOV / 100,
        Ym = Mm.height > 0 ? Mm.width / Mm.height : 1,
        Om = (0, Qk.useMemo)((() => function(kk, mk) {
          return {
            min: [kk.min[0] - mk[0], kk.min[1] - mk[1], kk.min[2] - mk[2]],
            max: [kk.max[0] - mk[0] + 1, kk.max[1] - mk[1] + 1, kk.max[2] - mk[2] + 1]
          }
        }(bk, Sm)), [bk, Sm]),
        Km = Qm(Om, Ym, Em),
        bm = null !== Im && void 0 !== Im ? Im : Km,
        tm = (0, Qk.useRef)({
          fittedView: Km,
          fieldOfView: Em,
          mouseSensitivity: xm.mouseSensitivity,
          canLock: gm
        });
      tm.current = {
        fittedView: Km,
        fieldOfView: Em,
        mouseSensitivity: xm.mouseSensitivity,
        canLock: gm
      };
      const Bm = (0, Qk.useMemo)((() => {
          if (!om) return null;
          const kk = (kk, Gk, Qk) => {
              var hk, ck, xk;
              return null !== (hk = null === (ck = mk.frequencies[kk + Sm[0]]) || void 0 === ck || null === (xk = ck[Gk + Sm[1]]) || void 0 === xk ? void 0 : xk[Qk + Sm[2]]) && void 0 !== hk ? hk : 0
            },
            Qk = function(kk, mk, Gk, Qk) {
              let hk = 0,
                ck = 1 / 0;
              for (const jk of [0, 1, 2]) {
                if (0 === mk[jk]) {
                  if (kk[jk] < 0 || kk[jk] > Gk[jk]) return null;
                  continue
                }
                const Qk = (0 - kk[jk]) / mk[jk],
                  xk = (Gk[jk] - kk[jk]) / mk[jk];
                hk = Math.max(hk, Math.min(Qk, xk)), ck = Math.min(ck, Math.max(Qk, xk))
              }
              if (hk > ck) return null;
              const xk = [0, 1, 2].map((Qk => Math.min(Gk[Qk] - 1, Math.max(0, Math.floor(kk[Qk] + mk[Qk] * hk))))),
                Hk = [0, 1, 2].map((kk => Math.sign(mk[kk]))),
                Jk = [0, 1, 2].map((Gk => {
                  if (0 === Hk[Gk]) return 1 / 0;
                  return ((Hk[Gk] > 0 ? xk[Gk] + 1 : xk[Gk]) - kk[Gk]) / mk[Gk]
                })),
                dk = [0, 1, 2].map((kk => 0 === Hk[kk] ? 1 / 0 : Math.abs(1 / mk[kk])));
              let Zk = null;
              for (;;) {
                const kk = Qk(xk[0], xk[1], xk[2]);
                if (kk >= 1) return xk;
                kk > 0 && (Zk = [xk[0], xk[1], xk[2]]);
                const mk = Jk[0] < Jk[1] ? Jk[0] < Jk[2] ? 0 : 2 : Jk[1] < Jk[2] ? 1 : 2;
                if (Jk[mk] > ck) return Zk;
                if (xk[mk] += Hk[mk], Jk[mk] += dk[mk], xk[mk] < 0 || xk[mk] >= Gk[mk]) return Zk
              }
            }(bm.position, mm(bm), am, ((mk, Qk, hk) => (0, qk.C)(kk(mk, Qk, hk), Gk, ak)));
          return null === Qk ? null : {
            x: Qk[0] + Sm[0],
            y: Qk[1] + Sm[1],
            z: Qk[2] + Sm[2],
            value: kk(Qk[0], Qk[1], Qk[2])
          }
        }), [om, mk, Sm, bm, am, Gk, ak]),
        {
          keyHandlers: Nm
        } = (0, Ck.c)({
          isEnabled: om,
          claimedKeyCodes: uk,
          OE: kk => {
            Tm((mk => function(kk, mk) {
              const Gk = [Math.sin(kk.heading), 0, Math.cos(kk.heading)],
                Qk = Hm(Hm(Jm(Gk, mk.forward), Jm(Gm(kk.heading), mk.right)), [0, mk.up, 0]);
              return {
                ...kk,
                position: Hm(kk.position, Qk)
              }
            }(null !== mk && void 0 !== mk ? mk : tm.current.fittedView, kk)))
          },
          onZoomChange: Pm
        });
      (0, Qk.useEffect)((() => {
        const kk = Zm.current;
        if (!kk) return;
        let mk;
        try {
          mk = function(kk, mk) {
            const Gk = new hk.c(kk, !0, {
                stencil: !1
              }, !0),
              Qk = new ck.b(Gk),
              [nk, ek, Xk] = qk.T;
            Qk.clearColor = new dk.f(nk / 255, ek / 255, Xk / 255, 1);
            const Uk = new xk.d("Heatmap3DCamera", Zk.d.Zero(), Qk);
            Uk.fov = mk, Uk.minZ = .05;
            const gk = new Hk.d("Heatmap3DLight", new Zk.d(.4, 1, -.6), Qk);
            gk.diffuse = dk.e.White(), gk.groundColor = dk.e.Black(), gk.specular = dk.e.Black();
            const lk = new Jk.c("Heatmap3DCellMaterial", Qk);
            lk.diffuseColor = new dk.e(.4, .4, .4), lk.emissiveColor = new dk.e(.62, .62, .62), lk.specularColor = dk.e.Black();
            const pk = (0, jk.c)("Heatmap3DCells", {
              size: 1
            }, Qk);
            pk.material = lk, pk.lK = !1, pk.iK = !0, pk.isVisible = !1;
            const Ck = (0, jk.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, Qk);
            Ck.material = lk, Ck.hasVertexAlpha = !0, Ck.lK = !1, Ck.iK = !0, Ck.isVisible = !1;
            const Rk = new Jk.c("Heatmap3DSchematicMaterial", Qk);
            Rk.diffuseColor = new dk.e(.6, .6, .6), Rk.emissiveColor = new dk.e(.4, .4, .4), Rk.specularColor = dk.e.Black();
            const Pk = (0, jk.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, Qk);
            Pk.material = Rk, Pk.lK = !1, Pk.iK = !0, Pk.isVisible = !1;
            const Lk = (0, Mk.b)("Heatmap3DTarget", {
              lines: km([-.52, -.52, -.52], [.52, .52, .52])
            }, Qk);
            return Lk.color = new dk.e(.06, .14, .23), Lk.renderingGroupId = 1, Lk.lK = !1, Lk.isVisible = !1, {
              engine: Gk,
              xx: Qk,
              camera: Uk,
              cells: pk,
              translucentCells: Ck,
              translucent: {
                Gw: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Pk,
              targetOutline: Lk,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: mk,
              needsRender: !0
            }
          }(kk, tm.current.fieldOfView)
        } catch (Gk) {
          return console.error("Failed to start the 3D heatmap", Gk), void em(!0)
        }
        return jm.current = mk, mk.engine.runRenderLoop((() => {
          const kk = mk.camera;
          kk.fov !== mk.targetFieldOfView && (kk.fov += (mk.targetFieldOfView - kk.fov) * (kk.fov > mk.targetFieldOfView ? .3 : .2), Math.abs(mk.targetFieldOfView - kk.fov) < 5e-4 && (kk.fov = mk.targetFieldOfView), mk.needsRender = !0), mk.needsRender && (mk.xx.render(), mk.needsRender = !mk.xx.isReady() || !mk.engine.areAllEffectsReady())
        })), () => {
          jm.current = null, mk.engine.dispose()
        }
      }), []), (0, Qk.useEffect)((() => {
        const kk = Zm.current;
        if (!kk) return;
        const mk = () => {
            pm.current = !1, Um(document.pointerLockElement === kk)
          },
          Gk = () => {
            pm.current && (pm.current = !1, lm(!1))
          },
          Qk = mk => {
            const Gk = !tm.current.canLock && document.activeElement === kk && 0 !== (1 & mk.buttons);
            if (document.pointerLockElement !== kk && !Gk) return;
            const Qk = tm.current.mouseSensitivity * Pk.d;
            Tm((kk => function(kk, mk, Gk) {
              const Qk = 2 * Math.PI;
              return {
                ...kk,
                heading: ((kk.heading + mk) % Qk + Qk) % Qk,
                pitch: Math.max(-Ok, Math.min(Ok, kk.pitch + Gk))
              }
            }(null !== kk && void 0 !== kk ? kk : tm.current.fittedView, mk.movementX * Qk, mk.movementY * Qk)))
          };
        return document.addEventListener("pointerlockchange", mk), document.addEventListener("pointerlockerror", Gk), document.addEventListener("pointermove", Qk), () => {
          document.removeEventListener("pointerlockchange", mk), document.removeEventListener("pointerlockerror", Gk), document.removeEventListener("pointermove", Qk), document.pointerLockElement === kk && (0, Rk.e)()
        }
      }), []), (0, Qk.useEffect)((() => {
        const kk = jm.current;
        null !== kk && 0 !== Mm.width && 0 !== Mm.height && (kk.engine.resize(), kk.needsRender = !0)
      }), [Mm.width, Mm.height]), (0, Qk.useEffect)((() => {
        const kk = jm.current;
        null !== kk && (kk.targetFieldOfView = Em * (Rm ? Ik : 1))
      }), [Em, Rm]), (0, Qk.useEffect)((() => {
        const kk = jm.current;
        null !== kk && function(kk, mk, Gk, Qk) {
          const hk = [],
            ck = [],
            xk = [],
            Hk = [];
          for (let Jk = 0; Jk < mk.count; Jk++) {
            const kk = mk.values[Jk],
              dk = (0, qk.C)(kk, Gk, Qk);
            if (dk <= 0) continue;
            const [Zk, jk, Mk] = (0, qk.w)((0, qk.O)(kk, Gk)), nk = dk >= 1;
            (nk ? hk : xk).push(mk.positions[3 * Jk] + .5, mk.positions[3 * Jk + 1] + .5, mk.positions[3 * Jk + 2] + .5), (nk ? ck : Hk).push(Zk / 255, jk / 255, Mk / 255, dk)
          }
          rk(kk.cells, Float32Array.from(hk), Float32Array.from(ck), ck.length / 4), kk.translucent = {
            Gw: Float32Array.from(xk),
            colours: Float32Array.from(Hk),
            count: Hk.length / 4
          }, kk.translucentSortedFrom = null, sk(kk), kk.needsRender = !0
        }(kk, wm, Gk, ak)
      }), [wm, Gk, ak]), (0, Qk.useEffect)((() => {
        const kk = jm.current;
        null !== kk && function(kk, mk) {
          kk.chunkGridOrigin = mk, kk.chunkGridCentre = null, fk(kk)
        }(kk, Kk.min)
      }), [Kk]), (0, Qk.useEffect)((() => {
        const kk = jm.current;
        null !== kk && function(kk, mk, Gk) {
          const Qk = [],
            hk = [];
          if (null !== mk) {
            const {
              positions: kk,
              colours: ck,
              count: xk
            } = mk.surface;
            for (let mk = 0; mk < xk; mk++) {
              const xk = [kk[3 * mk], kk[3 * mk + 1], kk[3 * mk + 2]];
              [0, 1, 2].every((kk => xk[kk] >= Gk.min[kk] - Dk && xk[kk] <= Gk.max[kk] + Dk)) && (Qk.push(xk[0] - Gk.min[0] + .5, xk[1] - Gk.min[1] + .5, xk[2] - Gk.min[2] + .5), hk.push(ck[3 * mk] / 255, ck[3 * mk + 1] / 255, ck[3 * mk + 2] / 255, 1))
            }
          }
          rk(kk.schematicBlocks, Float32Array.from(Qk), Float32Array.from(hk), hk.length / 4), kk.needsRender = !0
        }(kk, tk, Kk)
      }), [tk, Kk]), (0, Qk.useEffect)((() => {
        const kk = jm.current;
        null !== kk && null !== kk.chunkGrid && (kk.chunkGrid.isVisible = Lm, kk.needsRender = !0)
      }), [Lm, Kk]), (0, Qk.useEffect)((() => {
        const kk = jm.current;
        null !== kk && function(kk, mk, Gk) {
          const {
            camera: Qk
          } = kk;
          Qk.position.set(mk.position[0], mk.position[1], mk.position[2]), Qk.rotation.set(mk.pitch, mk.heading, 0);
          const hk = (wk + 1) * ek.f.Nj * Math.sqrt(3);
          Qk.maxZ = Math.max(hk, Math.hypot(...Hm(mk.position, Jm(cm({
            min: [0, 0, 0],
            max: Gk
          }), -1))) + 2 * Math.hypot(...Gk)), fk(kk), sk(kk), kk.needsRender = !0
        }(kk, bm, am)
      }), [bm, am]), (0, Qk.useEffect)((() => {
        const kk = jm.current;
        null !== kk && (kk.targetOutline.isVisible = null !== Bm, null !== Bm && kk.targetOutline.position.set(Bm.x - Sm[0] + .5, Bm.y - Sm[1] + .5, Bm.z - Sm[2] + .5), kk.needsRender = !0)
      }), [Bm, Sm]);
      return (0, Lk.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: dm,
        children: [(0, Lk.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Zm,
          style: {
            width: `${Mm.width}px`,
            height: `${Mm.height}px`
          },
          tabIndex: 0,
          "aria-label": yk("3D heatmap"),
          onClick: () => {
            const kk = Zm.current;
            if (null === kk) return;
            if (kk.focus({
                preventScroll: !0
              }), Xm || !gm) return;
            const mk = kk.requestPointerLock();
            mk instanceof Promise ? mk.catch((kk => {
              kk instanceof DOMException && ("WrongDocumentError" === kk.name || "NotSupportedError" === kk.name) && lm(!1)
            })) : pm.current = !0
          },
          ...Nm,
          onKeyDown: kk => {
            if (om && Tk.has(kk.code)) return kk.preventDefault(), void(() => {
              const kk = Zm.current;
              null !== kk && document.pointerLockElement === kk ? (0, Rk.e)() : null === kk || void 0 === kk || kk.blur()
            })();
            const mk = vk[kk.code];
            return om && void 0 !== mk ? (kk.preventDefault(), void Nk(mk)) : om && (0, Ck.b)("replayPlayPause", kk.code) && !(0, Ck.b)("Zoom", kk.code) ? (kk.preventDefault(), void(kk.repeat || Vk())) : om && kk.code === Sk ? (kk.preventDefault(), void Wk()) : om && kk.code === Yk ? (kk.preventDefault(), void Tm(null)) : om && kk.code === Ek ? (kk.preventDefault(), void im((kk => !kk))) : void Nm.onKeyDown(kk)
          },
          onFocus: () => {
            Cm(!0)
          },
          onBlur: () => {
            Cm(!1), Nm.onBlur()
          }
        }), nm && (0, Lk.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: yk("3D view isn't available in this browser.")
        }), om && (0, Lk.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Lk.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: bm.position.map(((kk, mk) => (kk + Sm[mk]).toFixed(2))).join(" ")
        }), Lm && (0, Lk.jsx)(Fk, {
          heading: bm.heading,
          pitch: bm.pitch,
          onViewFrom: kk => {
            const mk = Jm(kk, -1),
              Gk = 0 === mk[1] ? {
                heading: Math.atan2(mk[0], mk[2]),
                pitch: 0
              } : {
                heading: bm.heading,
                pitch: mk[1] < 0 ? Ok : -Ok
              };
            Tm(Qm(Om, Ym, Em, Gk))
          },
          onTurn: (kk, mk) => {
            Tm((Gk => function(kk, mk, Gk, Qk) {
              return hm(kk, mk, {
                heading: kk.heading + Gk * zk,
                pitch: Math.max(-Ok, Math.min(Ok, kk.pitch + Qk * zk))
              })
            }(null !== Gk && void 0 !== Gk ? Gk : tm.current.fittedView, cm(Om), kk, mk)))
          },
          onFlip: () => {
            Tm((kk => function(kk, mk) {
              return hm(kk, mk, {
                heading: kk.heading + Math.PI,
                pitch: -kk.pitch
              })
            }(null !== kk && void 0 !== kk ? kk : tm.current.fittedView, cm(Om))))
          }
        }), null !== Bm && (0, Lk.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Ak ? yk("studio:heatmapBlockReadout", {
            x: Bm.x,
            y: Bm.y,
            z: Bm.z,
            count: (0, nk.x)(Bm.value)
          }) : Ak(Bm.x, Bm.y, Bm.z, Bm.value)
        }), (0, Lk.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Bk, (0, Lk.jsx)(lk.ab, {
            active: null === Im,
            onClick: () => {
              Tm(null)
            },
            children: (0, Lk.jsx)(pk.c, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Fk(kk) {
      let {
        heading: mk,
        pitch: Gk,
        onViewFrom: hk,
        onTurn: ck,
        onFlip: xk
      } = kk;
      const {
        t: Hk
      } = (0, Xk.F)(), Jk = (0, Qk.useRef)(null), dk = mm({
        heading: mk,
        pitch: Gk
      }), Zk = Gm(mk), jk = Zm(dk, Zk), Mk = Nk + Wk + 2, nk = Bk.flatMap((kk => [1, -1].map((mk => {
        const Gk = Jm(kk.direction, mk);
        return {
          ...kk,
          sign: mk,
          direction: Gk,
          endX: Mk + dm(Gk, Zk) * Nk,
          endY: Mk - dm(Gk, jk) * Nk,
          depth: dm(Gk, dk)
        }
      })))).sort(((kk, mk) => mk.depth - kk.depth));
      return (0, Lk.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * Mk,
        height: 2 * Mk,
        "aria-hidden": !0,
        onPointerDown: kk => {
          var mk, Gk;
          kk.currentTarget.setPointerCapture(kk.pointerId);
          const Qk = kk.target,
            hk = Qk.getAttribute("data-end");
          Jk.current = {
            pointerId: kk.pointerId,
            x: kk.clientX,
            y: kk.clientY,
            travel: 0,
            side: null === hk ? null : null !== (mk = null === (Gk = nk[Number(hk)]) || void 0 === Gk ? void 0 : Gk.direction) && void 0 !== mk ? mk : null,
            isOnMiddle: Qk.hasAttribute("data-middle")
          }
        },
        onPointerMove: kk => {
          const mk = Jk.current;
          if (null === mk || mk.pointerId !== kk.pointerId) return;
          const Gk = kk.clientX - mk.x,
            Qk = kk.clientY - mk.y;
          mk.x = kk.clientX, mk.y = kk.clientY, mk.travel += Math.abs(Gk) + Math.abs(Qk), mk.travel >= Ak && ck(Gk, Qk)
        },
        onPointerUp: kk => {
          const mk = Jk.current;
          Jk.current = null, null === mk || mk.pointerId !== kk.pointerId || mk.travel >= Ak || (null !== mk.side ? hk(mk.side) : mk.isOnMiddle && xk())
        },
        onPointerCancel: () => {
          Jk.current = null
        },
        children: [nk.map(((kk, mk) => {
          const Gk = kk.sign > 0;
          return (0, Lk.jsxs)("g", {
            children: [(0, Lk.jsx)("line", {
              x1: Mk,
              y1: Mk,
              x2: kk.endX,
              y2: kk.endY,
              stroke: kk.colour,
              strokeOpacity: Gk ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Lk.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": mk,
              cx: kk.endX,
              cy: kk.endY,
              r: Gk ? Wk : Wk - 1,
              fill: kk.colour,
              fillOpacity: Gk ? 1 : .3,
              stroke: kk.colour,
              strokeWidth: Gk ? 0 : 1.5,
              children: (0, Lk.jsx)("title", {
                children: `${Hk("View from")} ${Gk?"+":"\u2212"}${kk.name}`
              })
            }), Gk && (0, Lk.jsx)("text", {
              pointerEvents: "none",
              x: kk.endX,
              y: kk.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: kk.name
            })]
          }, `${Gk?"+":"-"}${kk.name}`)
        })), (0, Lk.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: Mk,
          cy: Mk,
          r: Vk,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Lk.jsx)("title", {
            children: Hk("View from the opposite side")
          })
        })]
      })
    }

    function fk(kk) {
      var mk, Gk, Qk;
      const {
        chunkGridOrigin: hk,
        camera: ck
      } = kk;
      if (null === hk) return;
      const xk = [ck.position.x, ck.position.y, ck.position.z],
        Hk = [0, 2].map((kk => Math.floor((xk[kk] + hk[kk]) / ek.f.Nj))),
        Jk = kk.chunkGridCentre;
      if (null !== Jk && Jk.every(((kk, mk) => kk === Hk[mk]))) return;
      const jk = null === (mk = null === (Gk = kk.chunkGrid) || void 0 === Gk ? void 0 : Gk.isVisible) || void 0 === mk || mk;
      null === (Qk = kk.chunkGrid) || void 0 === Qk || Qk.dispose();
      const [nk, Xk] = [0, 2].map(((kk, mk) => {
        const Gk = [];
        for (let Qk = Hk[mk] - wk; Qk <= Hk[mk] + wk + 1; Qk++) Gk.push(Qk * ek.f.Nj - hk[kk]);
        return Gk
      })), Uk = -hk[1], gk = [];
      for (const dk of Xk) gk.push([new Zk.d(nk[0], Uk, dk), new Zk.d(nk[nk.length - 1], Uk, dk)]);
      for (const dk of nk) gk.push([new Zk.d(dk, Uk, Xk[0]), new Zk.d(dk, Uk, Xk[Xk.length - 1])]);
      const lk = (0, Mk.b)("Heatmap3DChunkGrid", {
        lines: gk
      }, kk.xx);
      lk.color = new dk.e(.45, .6, .78), lk.lK = !1, lk.isVisible = jk, kk.chunkGrid = lk, kk.chunkGridCentre = Hk, kk.needsRender = !0
    }

    function rk(kk, mk, Gk, Qk) {
      kk.aK("matrix", function(kk, mk) {
        const Gk = new Float32Array(16 * mk);
        for (let Qk = 0; Qk < mk; Qk++) {
          const mk = 16 * Qk;
          Gk[mk] = 1, Gk[mk + 5] = 1, Gk[mk + 10] = 1, Gk[mk + 12] = kk[3 * Qk], Gk[mk + 13] = kk[3 * Qk + 1], Gk[mk + 14] = kk[3 * Qk + 2], Gk[mk + 15] = 1
        }
        return Gk
      }(mk, Qk), 16, !0), kk.aK("color", Gk, 4, !0), kk.isVisible = Qk > 0
    }

    function sk(kk) {
      const {
        camera: mk,
        translucent: Gk
      } = kk, Qk = [mk.position.x, mk.position.y, mk.position.z], hk = kk.translucentSortedFrom;
      if (null !== hk && Math.hypot(Qk[0] - hk[0], Qk[1] - hk[1], Qk[2] - hk[2]) < ak) return;
      kk.translucentSortedFrom = Qk;
      const ck = new Float64Array(Gk.count),
        xk = new Uint32Array(Gk.count);
      for (let dk = 0; dk < Gk.count; dk++) {
        const kk = Gk.Gw[3 * dk] - Qk[0],
          mk = Gk.Gw[3 * dk + 1] - Qk[1],
          hk = Gk.Gw[3 * dk + 2] - Qk[2];
        ck[dk] = kk * kk + mk * mk + hk * hk, xk[dk] = dk
      }
      xk.sort(((kk, mk) => ck[mk] - ck[kk]));
      const Hk = new Float32Array(3 * Gk.count),
        Jk = new Float32Array(4 * Gk.count);
      xk.forEach(((kk, mk) => {
        Hk.set(Gk.Gw.subarray(3 * kk, 3 * kk + 3), 3 * mk), Jk.set(Gk.colours.subarray(4 * kk, 4 * kk + 4), 4 * mk)
      })), rk(kk.translucentCells, Hk, Jk, Gk.count), kk.needsRender = !0
    }

    function km(kk, mk) {
      const Gk = (Gk, Qk, hk) => new Zk.d(0 === Gk ? kk[0] : mk[0], 0 === Qk ? kk[1] : mk[1], 0 === hk ? kk[2] : mk[2]),
        Qk = [];
      for (const hk of [0, 1])
        for (const kk of [0, 1]) Qk.push([Gk(0, hk, kk), Gk(1, hk, kk)], [Gk(hk, 0, kk), Gk(hk, 1, kk)], [Gk(hk, kk, 0), Gk(hk, kk, 1)]);
      return Qk
    }

    function mm(kk) {
      return [Math.sin(kk.heading) * Math.cos(kk.pitch), -Math.sin(kk.pitch), Math.cos(kk.heading) * Math.cos(kk.pitch)]
    }

    function Gm(kk) {
      return [Math.cos(kk), 0, -Math.sin(kk)]
    }

    function Qm(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: Kk,
        pitch: bk
      };
      const hk = [kk.max[0] - kk.min[0], kk.max[1] - kk.min[1], kk.max[2] - kk.min[2]],
        ck = mm(Qk),
        xk = Gm(Qk.heading),
        Hk = Zm(ck, xk),
        Jk = Math.tan(Gk / 2),
        dk = Jk * mk;
      let Zk = 1;
      for (const jk of [-hk[0] / 2, hk[0] / 2])
        for (const kk of [-hk[1] / 2, hk[1] / 2])
          for (const mk of [-hk[2] / 2, hk[2] / 2]) {
            const Gk = [jk, kk, mk],
              Qk = dm(Gk, ck);
            Zk = Math.max(Zk, Math.abs(dm(Gk, xk)) / dk - Qk, Math.abs(dm(Gk, Hk)) / Jk - Qk)
          }
      return {
        position: Hm([kk.min[0] + hk[0] / 2, kk.min[1] + hk[1] / 2, kk.min[2] + hk[2] / 2], Jm(ck, -Zk * tk)),
        heading: Qk.heading,
        pitch: Qk.pitch
      }
    }

    function hm(kk, mk, Gk) {
      const Qk = xm(kk),
        hk = xm(Gk),
        ck = Hm(kk.position, Jm(mk, -1)),
        xk = [0, 1, 2].reduce(((kk, mk) => Hm(kk, Jm(hk[mk], dm(ck, Qk[mk])))), [0, 0, 0]);
      return {
        position: Hm(mk, xk),
        heading: Gk.heading,
        pitch: Gk.pitch
      }
    }

    function cm(kk) {
      return Jm(Hm(kk.min, kk.max), .5)
    }

    function xm(kk) {
      const mk = mm(kk),
        Gk = Gm(kk.heading);
      return [mk, Gk, Zm(mk, Gk)]
    }

    function Hm(kk, mk) {
      return [kk[0] + mk[0], kk[1] + mk[1], kk[2] + mk[2]]
    }

    function Jm(kk, mk) {
      return [kk[0] * mk, kk[1] * mk, kk[2] * mk]
    }

    function dm(kk, mk) {
      return kk[0] * mk[0] + kk[1] * mk[1] + kk[2] * mk[2]
    }

    function Zm(kk, mk) {
      return [kk[1] * mk[2] - kk[2] * mk[1], kk[2] * mk[0] - kk[0] * mk[2], kk[0] * mk[1] - kk[1] * mk[0]]
    }
  },
  42382: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Zk,
      c: () => Qk,
      d: () => hk,
      e: () => Mk,
      i: () => jk,
      l: () => Hk,
      m: () => ek,
      q: () => Xk,
      u: () => dk,
      y: () => Jk
    });
    const Qk = Math.PI / 2 - .001,
      hk = .0066 * Math.PI / 180,
      ck = 2 * Math.PI,
      xk = 1e-9;

    function Hk(kk, mk) {
      mk.heading = kk.heading, mk.pitch = kk.pitch
    }

    function Jk(kk, mk) {
      const Gk = mk - kk;
      return Gk - ck * Math.floor((Gk + Math.PI) / ck)
    }

    function dk(kk) {
      if (!Number.isFinite(kk)) return kk;
      const mk = kk - ck * Math.floor(kk / ck);
      return mk < ck ? mk : 0
    }

    function Zk(kk, mk) {
      return kk + Jk(kk, mk)
    }

    function jk(kk) {
      return Math.max(-Qk, Math.min(Qk, kk))
    }

    function Mk(kk, mk, Gk) {
      const Qk = Math.cos(mk);
      return Gk[0] = Qk * Math.sin(kk), Gk[1] = -Math.sin(mk), Gk[2] = Qk * Math.cos(kk), Gk
    }

    function nk(kk, mk, Gk, Qk) {
      const hk = Math.sqrt(kk * kk + Gk * Gk);
      return hk < xk && Math.abs(mk) < xk || (hk >= xk && (Qk.heading = Math.atan2(kk, Gk)), Qk.pitch = jk(Math.atan2(-mk, hk) + 0)), Qk
    }

    function ek(kk, mk) {
      return nk(kk[0], kk[1], kk[2], mk)
    }

    function Xk(kk, mk, Gk) {
      return nk(mk[0] - kk[0], mk[1] - kk[1], mk[2] - kk[2], Gk)
    }
  },
  43876: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk
    });
    var Qk = Gk(4210),
      hk = Gk(4216);

    function ck() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function xk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ck;
      (0, hk.l)(Qk.j.PointerLock, Qk.m.Releasing, 0, 0, 0), kk()
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
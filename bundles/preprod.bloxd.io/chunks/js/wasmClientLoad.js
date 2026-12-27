export const id = 83;
export const ids = [83];
export const modules = {
  39567: (ZZ, fZ, QZ) => {
    async function aZ(ZZ) {
      const fZ = await fetch(ZZ, {
        priority: "low"
      });
      if (!fZ.ok) throw new Error(`Fetching ${ZZ} failed: HTTP ${fZ.status}`);
      const QZ = fZ.body.getReader();
      for (; !(await QZ.read()).done;);
    }
    QZ.d(fZ, {
      b: () => aZ
    })
  },
  44548: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      prefetchWasmClient: () => eZ,
      probeWebgl2AheadOfJoin: () => uZ.R,
      startJoinLoad: () => AZ,
      startLoadAheadOfJoin: () => SZ
    });
    var aZ = QZ(3416),
      sZ = QZ(44596),
      GZ = QZ(1493),
      pZ = QZ(44573),
      yZ = QZ(44553),
      rZ = QZ(1621),
      NZ = QZ(42254),
      gZ = (QZ(42411), QZ(44566)),
      IZ = QZ(42766),
      CZ = QZ(39567),
      KZ = QZ(3180),
      vZ = QZ(3079),
      uZ = QZ(42249),
      qZ = QZ(44594),
      zZ = QZ(42213);
    const hZ = "[bloxd-wasm-client]";
    let oZ = null,
      nZ = null,
      JZ = null,
      cZ = null,
      bZ = null;

    function AZ() {
      return cZ ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ZZ = await (0, uZ.P)();
        if (null === ZZ) return;
        if ((0, NZ.D)(ZZ)) return (0, uZ.T)("none"), void WZ("none");
        (0, uZ.T)(ZZ.backend);
        const fZ = await ZZ.load();
        WZ(fZ.name);
        const QZ = "unloaded" === (0, aZ.v)();
        if (QZ && (0, uZ.n)(), !await (0, qZ.c)(fZ)) return void console.warn(`${hZ} the join's early wasm load failed: the boot loads the client itself`);
        if (!QZ) return;
        const GZ = (0, sZ.o)(fZ.name);
        void 0 !== GZ ? (0, rZ.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(GZ.ms)
        }, {
          path: GZ.path,
          build: fZ.name
        }) : console.warn(`${hZ} the join's wasm load left no record of how it compiled ${fZ.name}`)
      })().catch((ZZ => {
        console.warn(`${hZ} the join's early wasm load did not start: the boot loads the client itself`, ZZ)
      })), cZ
    }

    function WZ(ZZ) {
      null !== bZ && (0, rZ.logClientMeasurement)("wasm_compile_ahead", {
        hit: bZ.name === ZZ ? 1 : 0
      }, {
        guessed: bZ.name,
        loaded: ZZ,
        basis: bZ.first ? "first" : "recorded"
      })
    }

    function SZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === JZ) {
        var fZ;
        const QZ = performance.now();
        (0, IZ.d)({
          step: "start"
        });
        const aZ = null !== (fZ = ZZ.joinStarted) && void 0 !== fZ ? fZ : () => !1;
        let pZ, yZ;
        if ((0, GZ.d)()) {
          let fZ = () => {};
          const QZ = new Promise((ZZ => {
            fZ = ZZ
          }));
          pZ = LZ(aZ, "high", fZ), yZ = Promise.race([QZ, pZ]).then((() => eZ(ZZ)))
        } else pZ = LZ(aZ, "low"), yZ = eZ(ZZ);
        JZ = Promise.all([yZ, pZ]).then((ZZ => {
          let [fZ, aZ] = ZZ;
          (0, IZ.d)({
            step: "finish",
            compile: aZ,
            files: fZ,
            ahead: (0, sZ.l)(),
            tookMs: performance.now() - QZ
          })
        }))
      }
      return JZ
    }

    function LZ(ZZ, fZ, QZ) {
      return nZ ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, KZ.l)()) return "ios_low_memory";
        const GZ = !(0, uZ.g)(),
          pZ = await (0, uZ.j)();
        return null === pZ ? "no_build" : ZZ() ? "join_first" : "unloaded" !== (0, aZ.v)() ? "load_started" : (bZ = {
          name: pZ.name,
          first: GZ
        }, await (0, sZ.g)([pZ, yZ.f], fZ, QZ), pZ.name)
      })().catch((ZZ => (console.warn(`${hZ} the compile ahead of the join did not start: the join loads the client itself`, ZZ), "failed"))), nZ
    }

    function eZ() {
      let {
        joinStarted: ZZ = () => !1,
        language: fZ = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return oZ ??= async function(ZZ, fZ) {
        const QZ = await async function(ZZ) {
          if (ZZ()) return "join_first";
          let fZ;
          try {
            var QZ;
            const ZZ = await fetch((0, vZ.c)("static/js/vulf6.wasmJoinFiles.json"), {
              ...vZ.b,
              priority: "low"
            });
            if (ZZ.ok && /\bno-store\b/.test(null !== (QZ = ZZ.headers.get("Cache-Control")) && void 0 !== QZ ? QZ : "")) return "no_store";
            fZ = await (0, vZ.d)(ZZ)
          } catch (sZ) {
            return console.warn(`${hZ} the join's chunk list did not load: the join downloads its chunks itself`, sZ), ZZ() ? "join_first" : "list_failed"
          }
          if (ZZ()) return "join_first";
          const aZ = document.createElement("link").relList.supports("prefetch");
          for (const GZ of fZ) {
            const ZZ = (0, vZ.c)(GZ);
            aZ ? MZ(ZZ) : (0, CZ.b)(ZZ).catch((fZ => {
              console.warn(`${hZ} prefetching ${ZZ} failed`, fZ)
            }))
          }
          return "done"
        }(ZZ);
        if ("done" !== QZ && "list_failed" !== QZ) return QZ;
        const aZ = [(0, CZ.b)((0, zZ.g)())];
        (0, zZ.c)(fZ) && aZ.push((0, CZ.b)((0, zZ.h)()));
        "undefined" !== typeof WebAssembly && ((0, gZ.e)(), aZ.push((0, pZ.h)(yZ.b)));
        return await Promise.all(aZ), QZ
      }(ZZ, fZ).catch((ZZ => (console.warn(`${hZ} the prefetch failed: the join downloads the client itself`, ZZ), "failed"))), oZ
    }

    function MZ(ZZ) {
      const fZ = document.createElement("link");
      fZ.rel = "prefetch", fZ.href = ZZ, ZZ.endsWith(".js") && (fZ.crossOrigin = "anonymous"), document.head.appendChild(fZ)
    }
  },
  42766: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(1621);

    function sZ(ZZ) {
      const fZ = Math.round(performance.now());
      if ("finish" === ZZ.step) {
        const {
          tookMs: QZ,
          ...sZ
        } = ZZ;
        (0, aZ.logClientMeasurement)("wasm_load_ahead", {
          ms: fZ,
          took: Math.round(QZ)
        }, sZ)
      } else(0, aZ.logClientMeasurement)("wasm_load_ahead", {
        ms: fZ
      }, ZZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
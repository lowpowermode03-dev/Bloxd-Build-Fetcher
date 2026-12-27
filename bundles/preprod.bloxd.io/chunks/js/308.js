export const id = 308;
export const ids = [308];
export const modules = {
  44747: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return "string" === typeof ZZ ? ZZ : ZZ.key
    }
    QZ.d(fZ, {
      b: () => sZ,
      d: () => aZ
    });
    class sZ {
      constructor(ZZ, fZ) {
        this.layout = fZ, this.layers = new Map;
        const QZ = ZZ.split("\n"),
          aZ = fZ.imagesPerAtlas.reduce(((ZZ, fZ) => ZZ + fZ), 0);
        QZ.length === aZ && fZ.blockAtlasUrls.length === fZ.imagesPerAtlas.length ? QZ.forEach(((ZZ, fZ) => {
          this.layers.set(ZZ, fZ)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${QZ.length} texture names for the built atlas's ${aZ} layers`)
      }
      cell(ZZ, fZ) {
        const QZ = this.layers.get(ZZ);
        if (void 0 === QZ) return null;
        const {
          blockAtlasUrls: aZ,
          imagesPerAtlas: sZ,
          blockAtlasWidth: GZ
        } = this.layout;
        let pZ = 0,
          yZ = QZ;
        for (; yZ >= sZ[pZ];) yZ -= sZ[pZ], pZ++;
        return {
          key: `atlas:${QZ}`,
          sheetUrl: aZ[pZ],
          top: yZ * GZ,
          size: GZ,
          fileUrl: fZ
        }
      }
    }
  },
  44752: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => vZ,
      d: () => KZ,
      g: () => gZ,
      j: () => IZ,
      k: () => rZ,
      n: () => NZ,
      r: () => yZ
    });
    var aZ = QZ(2275),
      sZ = QZ(23);
    const GZ = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function pZ() {
      return (0, aZ.l)("frame")
    }

    function yZ(ZZ, fZ) {
      if (!pZ()) return fZ();
      const QZ = performance.now();
      try {
        return fZ()
      } finally {
        const fZ = performance.now() - QZ;
        GZ[ZZ] += fZ, GZ.maxMs = Math.max(GZ.maxMs, fZ)
      }
    }

    function rZ(ZZ) {
      pZ() && (ZZ ? GZ.modelPageDraws++ : GZ.pageDraws++)
    }

    function NZ() {
      pZ() && GZ.workerDraws++
    }

    function gZ() {
      pZ() && GZ.workerAskedMs < 0 && (GZ.workerAskedMs = performance.now())
    }

    function IZ() {
      pZ() && GZ.workerStartedMs < 0 && (GZ.workerStartedMs = performance.now())
    }
    let CZ = null;

    function KZ() {
      return CZ
    }

    function vZ() {
      return {
        ...GZ
      }
    }
    sZ.l.subscribe("gameJoined", (() => {
      pZ() && (GZ.maxMs = 0, CZ = {
        atJoin: vZ(),
        joinedMs: performance.now()
      })
    }))
  },
  44742: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => DZ,
      g: () => YZ,
      h: () => MZ,
      j: () => VZ,
      l: () => SZ,
      n: () => LZ,
      o: () => XZ
    });
    var aZ = QZ(806),
      sZ = QZ(116);
    const GZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(2), QZ.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var pZ = QZ(1149),
      yZ = QZ(3071),
      rZ = QZ(44747),
      NZ = QZ(44752);
    const gZ = 1e4,
      IZ = 3e4,
      CZ = 2e3,
      KZ = 1e4;
    let vZ = null,
      uZ = null,
      qZ = null,
      zZ = 0,
      hZ = !1,
      oZ = 0;
    const nZ = new Map;
    let JZ = null;
    const cZ = new Map,
      bZ = new Map,
      AZ = new Map,
      WZ = new Map;

    function SZ(ZZ) {
      const fZ = new Promise(((fZ, QZ) => {
        const aZ = new Image;
        aZ.crossOrigin = "anonymous", aZ.fetchPriority = "high", aZ.onload = () => {
          fZ(aZ)
        }, aZ.onerror = () => {
          QZ(new Error(`A block icon's texture did not load: ${ZZ.slice(0,100)}`))
        }, aZ.src = ZZ
      }));
      return (0, yZ.f)(fZ)
    }

    function LZ(ZZ) {
      let fZ = WZ.get(ZZ);
      if (void 0 === fZ) {
        fZ = (0, pZ.i)(SZ(ZZ), KZ, "the block atlas sheet timed out"), WZ.set(ZZ, fZ);
        const QZ = () => {
          WZ.delete(ZZ)
        };
        fZ.then(QZ, QZ)
      }
      return fZ
    }

    function eZ(ZZ) {
      var fZ, QZ;
      hZ || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ZZ}`), hZ = !0, null === (fZ = vZ) || void 0 === fZ || fZ.terminate(), vZ = null, uZ = null, cZ.clear(), AZ.clear(), bZ.clear();
      for (const aZ of nZ.values()) aZ(null);
      nZ.clear(), null === (QZ = JZ) || void 0 === QZ || QZ()
    }

    function MZ() {
      return null !== uZ
    }

    function XZ() {
      return (0, NZ.g)(), qZ ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === aZ.c.ios_icon_worker_v1 && (0, sZ.isWebKit)()) return;
        try {
          vZ = await async function() {
            return await GZ.ready(), GZ.start()
          }()
        } catch (yZ) {
          return void eZ(`did not start (${String(yZ)})`)
        }
        let ZZ = () => {};
        const fZ = new Promise((fZ => {
          ZZ = fZ
        }));
        vZ.onmessage = fZ => {
          let {
            data: QZ
          } = fZ;
          if ("started" === QZ.type) uZ = vZ, (0, NZ.j)(), ZZ();
          else if ("failed" === QZ.type) eZ(`failed a draw (${QZ.message})`);
          else {
            var aZ;
            const ZZ = nZ.get(QZ.id);
            ZZ && ("drawn" === QZ.type && (0, NZ.n)(), ZZ(QZ), nZ.delete(QZ.id)), null === (aZ = JZ) || void 0 === aZ || aZ()
          }
        }, vZ.onerror = fZ => {
          fZ.preventDefault(), eZ(`stopped (${fZ.message||"its script did not load or run"})`), ZZ()
        };
        const QZ = `did not start in ${IZ/1e3} s`;
        await (0, pZ.i)(fZ, IZ, QZ).catch((() => {
          eZ(QZ)
        }))
      }(), qZ
    }

    function dZ() {
      if (null !== JZ || 0 === nZ.size) return;
      const ZZ = new Promise((ZZ => {
          JZ = ZZ
        })),
        fZ = `did not answer in ${gZ/1e3} s`;
      (0, pZ.i)(ZZ, gZ, fZ).then((() => {
        JZ = null, dZ()
      }), (() => {
        JZ = null, eZ(fZ)
      }))
    }

    function EZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ZZ.postMessage(fZ, QZ)
    }

    function tZ(ZZ, fZ, QZ) {
      let aZ = ZZ.get(fZ);
      return void 0 === aZ && (aZ = QZ(), aZ.catch((() => {
        ZZ.get(fZ) === aZ && ZZ.delete(fZ)
      })), ZZ.set(fZ, aZ)), aZ
    }
    async function iZ(ZZ, fZ, QZ) {
      try {
        const aZ = await createImageBitmap(fZ);
        EZ(ZZ, QZ(aZ), [aZ])
      } catch (aZ) {
        eZ(`could not take an image (${String(aZ)})`)
      }
    }

    function HZ(ZZ, fZ) {
      const QZ = (0, rZ.d)(fZ);
      return tZ(cZ, QZ, (async () => {
        if ("string" !== typeof fZ) try {
          return void await
          function(ZZ, fZ) {
            let {
              sheetUrl: QZ,
              key: aZ,
              top: sZ,
              size: GZ
            } = fZ, pZ = AZ.get(QZ);
            if (void 0 === pZ) {
              const fZ = [];
              pZ = {
                cells: fZ,
                sent: PZ(ZZ, QZ, fZ)
              }, AZ.set(QZ, pZ)
            }
            return pZ.cells.push({
              key: aZ,
              top: sZ,
              size: GZ
            }), pZ.sent
          }(ZZ, fZ)
        } catch {}
        const aZ = await SZ("string" === typeof fZ ? fZ : fZ.fileUrl);
        await iZ(ZZ, aZ, (ZZ => ({
          type: "texture",
          key: QZ,
          bitmap: ZZ
        })))
      }))
    }
    async function PZ(ZZ, fZ, QZ) {
      try {
        const aZ = await createImageBitmap(await LZ(fZ));
        EZ(ZZ, {
          type: "sheet",
          bitmap: aZ,
          cells: QZ
        }, [aZ])
      } finally {
        AZ.delete(fZ)
      }
    }
    async function UZ(ZZ, fZ) {
      XZ();
      const QZ = uZ;
      if (null === QZ) return null;
      if (await ZZ(QZ), uZ !== QZ) return null;
      const aZ = await kZ(QZ, fZ);
      return "drawn" === (null === aZ || void 0 === aZ ? void 0 : aZ.type) ? aZ.url : null
    }

    function kZ(ZZ, fZ, QZ) {
      const aZ = ++oZ;
      return new Promise((sZ => {
        nZ.set(aZ, sZ), EZ(ZZ, fZ(aZ), QZ), dZ()
      }))
    }
    async function VZ(ZZ, fZ, QZ) {
      const aZ = XZ();
      if (hZ) return "no_worker";
      if (zZ > 0) return "late";
      let sZ = !1;
      const GZ = (async () => {
        var GZ;
        if (null === uZ && await aZ, null === uZ || sZ) return "no_worker";
        const pZ = ZZ.slice(),
          yZ = await kZ(uZ, (ZZ => ({
            type: "levels",
            id: ZZ,
            png: pZ,
            flipY: fZ,
            bleed: QZ
          })), [pZ.buffer]);
        return "levels" !== (null === yZ || void 0 === yZ ? void 0 : yZ.type) ? "no_worker" : null !== (GZ = yZ.image) && void 0 !== GZ ? GZ : "unread"
      })();
      try {
        return await (0, pZ.i)(GZ, CZ, `no levels in ${CZ/1e3} s`)
      } catch (yZ) {
        if (!(yZ instanceof pZ.f)) throw yZ;
        sZ = !0, zZ++;
        const ZZ = () => {
          zZ--
        };
        return GZ.then(ZZ, ZZ), "late"
      }
    }

    function DZ(ZZ, fZ, QZ) {
      return UZ((fZ => Promise.all([ZZ.top, ZZ.left, ZZ.right].map((ZZ => HZ(fZ, ZZ))))), (aZ => {
        const {
          top: sZ,
          left: GZ,
          right: pZ,
          itemType: yZ
        } = ZZ;
        return {
          type: "draw",
          id: aZ,
          top: (0, rZ.d)(sZ),
          left: (0, rZ.d)(GZ),
          right: (0, rZ.d)(pZ),
          itemType: yZ,
          size: fZ,
          outlineWidth: QZ
        }
      }))
    }

    function YZ(ZZ, fZ, QZ, aZ) {
      return UZ((QZ => function(ZZ, fZ, QZ) {
        return tZ(bZ, fZ, (async () => {
          const {
            texture: aZ,
            ...sZ
          } = await QZ();
          await iZ(ZZ, await SZ(aZ), (ZZ => ({
            type: "model",
            name: fZ,
            bitmap: ZZ,
            geometry: sZ
          })))
        }))
      }(QZ, ZZ, fZ)), (fZ => ({
        type: "drawModel",
        id: fZ,
        name: ZZ,
        size: QZ,
        outlineWidth: aZ
      })))
    }
  },
  42108: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    const aZ = {
      wait: function(ZZ) {
        return new Promise((fZ => {
          setTimeout(fZ, ZZ)
        }))
      },
      stallMs: 2e4
    };
    class sZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ;
        this.url = ZZ, this.options = fZ, this.timing = QZ, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ZZ
      }
      ready() {
        if (null === this.fetched) {
          const ZZ = new AbortController;
          this.fetchAbort = ZZ, this.fetched = this.fetchWithRetries(ZZ.signal).then((fZ => (this.fetchAbort === ZZ && (this.fetchAbort = null), fZ)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(ZZ) {
        for (let fZ = 0;; fZ++) {
          const QZ = new URL(this.url);
          if (fZ > 0 && QZ.searchParams.set("cache-bust", `${Date.now()}-${fZ}`), await this.fetchWhole(QZ, ZZ)) return this.scriptUrl = QZ, !0;
          if (fZ >= 3 || ZZ.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** fZ), ZZ.aborted) return !1
        }
      }
      async fetchWhole(ZZ, fZ) {
        const QZ = new AbortController;
        let aZ;
        const sZ = () => {
            clearTimeout(aZ), aZ = setTimeout((() => {
              QZ.abort()
            }), this.timing.stallMs)
          },
          GZ = () => {
            QZ.abort()
          };
        fZ.addEventListener("abort", GZ, {
          once: !0
        }), sZ();
        try {
          var pZ;
          const fZ = await fetch(ZZ, {
            signal: QZ.signal
          });
          if (!fZ.ok) return !1;
          const aZ = null === (pZ = fZ.body) || void 0 === pZ ? void 0 : pZ.getReader();
          if (!aZ) return !1;
          for (;;) {
            const {
              done: ZZ
            } = await aZ.read();
            if (ZZ) return !0;
            sZ()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(aZ), fZ.removeEventListener("abort", GZ)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
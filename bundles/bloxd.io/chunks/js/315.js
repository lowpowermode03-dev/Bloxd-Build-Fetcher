export const id = 315;
export const ids = [315];
export const modules = {
  44983: (CC, FC, zC) => {
    function IC(CC) {
      return `hidden ${CC.changes} changes, ${Math.round(CC.hiddenMs)} ms`
    }
    zC.d(FC, {
      b: () => wC,
      f: () => IC
    });
    class wC {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(CC) {
        this.changes++, document.hidden ? this.hiddenSinceMs = CC : this.hiddenSinceMs >= 0 && (this.hiddenMs += CC - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(CC) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? CC - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44992: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => NC,
      d: () => MC,
      h: () => vC,
      l: () => pC,
      m: () => kC,
      p: () => GC,
      r: () => yC
    });
    var IC = zC(2370),
      wC = zC(37);
    const cC = {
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

    function gC() {
      return (0, IC.o)("frame")
    }

    function yC(CC, FC) {
      if (!gC()) return FC();
      const zC = performance.now();
      try {
        return FC()
      } finally {
        const FC = performance.now() - zC;
        cC[CC] += FC, cC.maxMs = Math.max(cC.maxMs, FC)
      }
    }

    function kC(CC) {
      gC() && (CC ? cC.modelPageDraws++ : cC.pageDraws++)
    }

    function GC() {
      gC() && cC.workerDraws++
    }

    function vC() {
      gC() && cC.workerAskedMs < 0 && (cC.workerAskedMs = performance.now())
    }

    function pC() {
      gC() && cC.workerStartedMs < 0 && (cC.workerStartedMs = performance.now())
    }
    let nC = null;

    function MC() {
      return nC
    }

    function NC() {
      return {
        ...cC
      }
    }
    wC.k.subscribe("gameJoined", (() => {
      gC() && (cC.maxMs = 0, nC = {
        atJoin: NC(),
        joinedMs: performance.now()
      })
    }))
  },
  44978: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => YC,
      h: () => rC,
      l: () => qC,
      n: () => DC,
      p: () => KC,
      q: () => ZC,
      r: () => EC,
      t: () => uC
    });
    var IC = zC(895),
      wC = zC(119);
    const cC = new(zC(42332).c)(new URL(zC.p + zC.u(2), zC.b), {
      name: "blockIconWorker",
      type: "module"
    });
    async function gC() {
      return await cC.ready(), cC.start()
    }
    var yC = zC(44981),
      kC = zC(1229),
      GC = zC(3234),
      vC = zC(44986),
      pC = zC(44992);
    const nC = 1e4,
      MC = 3e4,
      NC = 2e3,
      iC = 1e4;
    let tC = null,
      JC = null,
      fC = null,
      UC = 0,
      SC = !1,
      PC = 0,
      WC = null,
      VC = -1;
    const aC = new Map;
    let HC = null;
    const RC = new Map,
      OC = new Map,
      bC = new Map,
      xC = new Map;

    function ZC(CC) {
      const FC = new Promise(((FC, zC) => {
        const IC = new Image;
        IC.crossOrigin = "anonymous", IC.fetchPriority = "high", IC.onload = () => {
          FC(IC)
        }, IC.onerror = () => {
          zC(new Error(`A block icon's texture did not load: ${CC.slice(0,100)}`))
        }, IC.src = CC
      }));
      return (0, GC.h)(FC)
    }

    function EC(CC) {
      let FC = xC.get(CC);
      if (void 0 === FC) {
        FC = (0, kC.p)(ZC(CC), iC, "the block atlas sheet timed out"), xC.set(CC, FC);
        const zC = () => {
          xC.delete(CC)
        };
        FC.then(zC, zC)
      }
      return FC
    }

    function QC(CC) {
      var FC, zC;
      SC || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${CC}`), SC = !0, null === (FC = tC) || void 0 === FC || FC.terminate(), tC = null, JC = null, RC.clear(), bC.clear(), OC.clear();
      for (const {
          answer: IC
        }
        of aC.values()) IC(null);
      aC.clear(), null === (zC = HC) || void 0 === zC || zC()
    }

    function DC() {
      return null !== JC
    }

    function uC() {
      return (0, pC.h)(), fC ??= dC(), fC
    }

    function qC() {
      return SC ? {
        worker: "stopped",
        workerStartMs: VC
      } : null !== JC ? {
        worker: "started",
        workerStartMs: VC
      } : null !== WC ? {
        worker: "starting",
        workerStartMs: performance.now() - WC
      } : {
        worker: "none",
        workerStartMs: VC
      }
    }
    async function dC() {
      if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
      if ("page" === IC.d.ios_icon_worker_v1 && (0, wC.isWebKit)()) return;
      const CC = performance.now();
      WC = CC;
      try {
        tC = await gC()
      } catch (GC) {
        return void QC(`did not start (${String(GC)})`)
      }
      let FC = () => {};
      const zC = new Promise((CC => {
        FC = CC
      }));
      tC.onmessage = zC => {
        let {
          data: IC
        } = zC;
        if ("started" === IC.type) JC = tC, VC = performance.now() - CC, (0, pC.l)(), FC();
        else if ("failed" === IC.type) QC(`failed a draw (${IC.message})`);
        else {
          var wC;
          const CC = aC.get(IC.id);
          CC && (CC.icon && ((0, yC.g)(IC.id), (0, pC.p)()), CC.answer(IC), aC.delete(IC.id)), null === (wC = HC) || void 0 === wC || wC()
        }
      }, tC.onerror = CC => {
        CC.preventDefault(), QC(`stopped (${CC.message||"its script did not load or run"})`), FC()
      };
      const cC = `did not start in ${MC/1e3} s`;
      await (0, kC.p)(zC, MC, cC).catch((() => {
        QC(cC)
      }))
    }

    function hC() {
      if (null !== HC || 0 === aC.size) return;
      const CC = new Promise((CC => {
          HC = CC
        })),
        FC = `did not answer in ${nC/1e3} s`;
      (0, kC.p)(CC, nC, FC).then((() => {
        HC = null, hC()
      }), (() => {
        HC = null, QC(FC)
      }))
    }

    function TC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      CC.postMessage(FC, zC)
    }

    function BC(CC, FC, zC) {
      let IC = CC.get(FC);
      return void 0 === IC && (IC = zC(), IC.catch((() => {
        CC.get(FC) === IC && CC.delete(FC)
      })), CC.set(FC, IC)), IC
    }
    async function XC(CC, FC, zC) {
      try {
        const IC = await createImageBitmap(FC);
        TC(CC, zC(IC), [IC])
      } catch (IC) {
        QC(`could not take an image (${String(IC)})`)
      }
    }

    function mC(CC, FC) {
      const zC = (0, vC.c)(FC);
      return BC(RC, zC, (async () => {
        if ("string" !== typeof FC) try {
          return void await LC(CC, FC)
        } catch {}
        const IC = await ZC("string" === typeof FC ? FC : FC.fileUrl);
        await XC(CC, IC, (CC => ({
          type: "texture",
          key: zC,
          bitmap: CC
        })))
      }))
    }

    function LC(CC, FC) {
      let {
        sheetUrl: zC,
        key: IC,
        top: wC,
        size: cC
      } = FC, gC = bC.get(zC);
      if (void 0 === gC) {
        const FC = [];
        gC = {
          cells: FC,
          sent: lC(CC, zC, FC)
        }, bC.set(zC, gC)
      }
      return gC.cells.push({
        key: IC,
        top: wC,
        size: cC
      }), gC.sent
    }
    async function lC(CC, FC, zC) {
      try {
        const IC = await createImageBitmap(await EC(FC));
        TC(CC, {
          type: "sheet",
          bitmap: IC,
          cells: zC
        }, [IC])
      } finally {
        bC.delete(FC)
      }
    }

    function eC(CC, FC, zC) {
      return BC(OC, FC, (async () => {
        const {
          texture: IC,
          ...wC
        } = await zC();
        await XC(CC, await ZC(IC), (CC => ({
          type: "model",
          name: FC,
          bitmap: CC,
          geometry: wC
        })))
      }))
    }
    async function sC(CC, FC) {
      uC();
      const zC = JC;
      if (null === zC) return null;
      if (await CC(zC), JC !== zC) return null;
      const IC = await jC(zC, FC);
      return "drawn" === (null === IC || void 0 === IC ? void 0 : IC.type) ? IC.url : null
    }

    function jC(CC, FC, zC) {
      const IC = ++PC;
      return new Promise((wC => {
        const cC = FC(IC);
        aC.set(IC, {
          icon: "draw" === cC.type || "drawModel" === cC.type,
          answer: wC
        }), TC(CC, cC, zC), hC()
      }))
    }
    async function KC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const wC = uC();
      if (SC) return "no_worker";
      if (UC > 0) return "late";
      let cC = !1;
      const gC = (async () => {
        var gC;
        if (null === JC && await wC, null === JC || cC) return "no_worker";
        const kC = CC.slice();
        if ((0, yC.j)(), null !== IC) {
          const CC = [...aC.values()].filter((CC => {
            let {
              icon: FC
            } = CC;
            return FC
          })).length;
          IC.markSent(PC, CC, aC.size - CC)
        }
        const GC = await jC(JC, (CC => ({
          type: "levels",
          id: CC,
          png: kC,
          flipY: FC,
          bleed: zC
        })), [kC.buffer]);
        return "levels" !== (null === GC || void 0 === GC ? void 0 : GC.type) ? "no_worker" : null !== (gC = GC.image) && void 0 !== gC ? gC : "unread"
      })();
      try {
        return await (0, kC.p)(gC, NC, `no levels in ${NC/1e3} s`)
      } catch (GC) {
        if (!(GC instanceof kC.i)) throw null === IC || void 0 === IC || IC.markUnsent(), GC;
        cC = !0, UC++;
        const CC = () => {
          UC--
        };
        return gC.then(CC, CC), "late"
      }
    }

    function YC(CC, FC, zC) {
      return sC((FC => Promise.all([CC.top, CC.left, CC.right].map((CC => mC(FC, CC))))), (IC => {
        const {
          top: wC,
          left: cC,
          right: gC,
          itemType: yC
        } = CC;
        return {
          type: "draw",
          id: IC,
          top: (0, vC.c)(wC),
          left: (0, vC.c)(cC),
          right: (0, vC.c)(gC),
          itemType: yC,
          size: FC,
          outlineWidth: zC
        }
      }))
    }

    function rC(CC, FC, zC, IC) {
      return sC((zC => eC(zC, CC, FC)), (FC => ({
        type: "drawModel",
        id: FC,
        name: CC,
        size: zC,
        outlineWidth: IC
      })))
    }
  },
  44981: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => MC,
      g: () => vC,
      j: () => pC
    });
    var IC = zC(1765),
      wC = zC(44983);
    const cC = -1,
      gC = new Set;
    let yC = null;

    function kC(CC) {
      let {
        startTime: FC,
        duration: zC
      } = CC;
      for (const IC of gC) IC.addLongTask(FC, FC + zC)
    }

    function GC() {
      for (const CC of gC) CC.noteVisibility()
    }

    function vC(CC) {
      for (const FC of gC) FC.addIconAnswered(CC)
    }

    function pC() {
      for (const CC of gC) CC.addPictureSent()
    }

    function nC() {
      var CC;
      gC.clear(), document.removeEventListener("visibilitychange", GC), null === (CC = yC) || void 0 === CC || CC.disconnect(), yC = null
    }
    class MC {
      constructor() {
        this.hidden = new wC.b, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === gC.size && (document.addEventListener("visibilitychange", GC), yC = (0, IC.i)("longtask", kC)), gC.add(this)
      }
      markSent(CC, FC, zC) {
        this.sent = {
          atMs: performance.now(),
          lastId: CC,
          iconsAhead: FC,
          iconsAheadLeft: FC,
          iconsAheadMs: cC,
          iconsDrawn: 0,
          otherPictures: zC
        }
      }
      markUnsent() {
        this.sent = null
      }
      noteVisibility() {
        this.hidden.changed(performance.now())
      }
      addPictureSent() {
        null !== this.sent && this.sent.otherPictures++
      }
      addIconAnswered(CC) {
        null !== this.sent && (this.sent.iconsDrawn++, CC <= this.sent.lastId && (this.sent.iconsAheadLeft--, this.sent.iconsAheadMs = performance.now() - this.sent.atMs))
      }
      addLongTask(CC, FC) {
        this.stallMs += Math.max(FC - Math.max(CC, this.askedMs), 0)
      }
      report(CC) {
        var FC;
        let {
          worker: zC,
          workerStartMs: IC
        } = CC;
        null === (FC = yC) || void 0 === FC || FC.takeRecords().forEach(kC);
        const wC = performance.now(),
          gC = {
            waitedMs: wC - this.askedMs,
            hiddenMs: this.hidden.totals(wC).hiddenMs,
            workerStartMs: IC,
            ...this.sentNumbers(wC),
            stallMs: null === yC ? cC : this.stallMs
          };
        nC();
        const GC = {
          worker: zC
        };
        for (const [cC, yC] of Object.entries(gC)) GC[cC] = String(Math.round(yC));
        return GC
      }
      sentNumbers(CC) {
        if (null === this.sent) return {
          sentAfterMs: cC,
          iconsAhead: cC,
          iconsAheadMs: cC,
          iconsDrawn: cC,
          otherPictures: cC
        };
        const {
          atMs: FC,
          iconsAhead: zC,
          iconsAheadLeft: IC,
          iconsAheadMs: wC,
          iconsDrawn: gC,
          otherPictures: yC
        } = this.sent;
        return {
          sentAfterMs: FC - this.askedMs,
          iconsAhead: zC,
          iconsAheadMs: IC > 0 ? CC - FC : wC,
          iconsDrawn: gC,
          otherPictures: yC
        }
      }
      end() {
        gC.delete(this), 0 === gC.size && nC()
      }
    }
  },
  42332: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    const IC = {
      wait: function(CC) {
        return new Promise((FC => {
          setTimeout(FC, CC)
        }))
      },
      stallMs: 2e4
    };
    class wC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IC;
        this.url = CC, this.options = FC, this.timing = zC, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = CC
      }
      ready() {
        if (null === this.fetched) {
          const CC = new AbortController;
          this.fetchAbort = CC, this.fetched = this.fetchWithRetries(CC.signal).then((FC => (this.fetchAbort === CC && (this.fetchAbort = null), FC)))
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
      async fetchWithRetries(CC) {
        for (let FC = 0;; FC++) {
          const zC = new URL(this.url);
          if (FC > 0 && zC.searchParams.set("cache-bust", `${Date.now()}-${FC}`), await this.fetchWhole(zC, CC)) return this.scriptUrl = zC, !0;
          if (FC >= 3 || CC.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** FC), CC.aborted) return !1
        }
      }
      async fetchWhole(CC, FC) {
        const zC = new AbortController;
        let IC;
        const wC = () => {
            clearTimeout(IC), IC = setTimeout((() => {
              zC.abort()
            }), this.timing.stallMs)
          },
          cC = () => {
            zC.abort()
          };
        FC.addEventListener("abort", cC, {
          once: !0
        }), wC();
        try {
          var gC;
          const FC = await fetch(CC, {
            signal: zC.signal
          });
          if (!FC.ok) return !1;
          const IC = null === (gC = FC.body) || void 0 === gC ? void 0 : gC.getReader();
          if (!IC) return !1;
          for (;;) {
            const {
              done: CC
            } = await IC.read();
            if (CC) return !0;
            wC()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(IC), FC.removeEventListener("abort", cC)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
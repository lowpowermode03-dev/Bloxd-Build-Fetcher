export const id = 315;
export const ids = [315];
export const modules = {
  45232: (UU, pU, aU) => {
    function EU(UU) {
      return `hidden ${UU.changes} changes, ${Math.round(UU.hiddenMs)} ms`
    }
    aU.d(pU, {
      c: () => cU,
      f: () => EU
    });
    class cU {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(UU) {
        this.changes++, document.hidden ? this.hiddenSinceMs = UU : this.hiddenSinceMs >= 0 && (this.hiddenMs += UU - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(UU) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? UU - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  45239: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => MU,
      g: () => nU,
      h: () => DU,
      k: () => vU,
      m: () => sU,
      p: () => hU,
      q: () => HU
    });
    var EU = aU(2387),
      cU = aU(31);
    const XU = {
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

    function dU() {
      return (0, EU.m)("frame")
    }

    function HU(UU, pU) {
      if (!dU()) return pU();
      const aU = performance.now();
      try {
        return pU()
      } finally {
        const pU = performance.now() - aU;
        XU[UU] += pU, XU.maxMs = Math.max(XU.maxMs, pU)
      }
    }

    function sU(UU) {
      dU() && (UU ? XU.modelPageDraws++ : XU.pageDraws++)
    }

    function hU() {
      dU() && XU.workerDraws++
    }

    function DU() {
      dU() && XU.workerAskedMs < 0 && (XU.workerAskedMs = performance.now())
    }

    function vU() {
      dU() && XU.workerStartedMs < 0 && (XU.workerStartedMs = performance.now())
    }
    let AU = null;

    function nU() {
      return AU
    }

    function MU() {
      return {
        ...XU
      }
    }
    cU.n.subscribe("gameJoined", (() => {
      dU() && (XU.maxMs = 0, AU = {
        atJoin: MU(),
        joinedMs: performance.now()
      })
    }))
  },
  45215: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => gU,
      d: () => mU,
      g: () => NU,
      k: () => uU,
      o: () => oU,
      q: () => xU,
      s: () => zU,
      w: () => YU
    });
    var EU = aU(851),
      cU = aU(106);
    const XU = new(aU(42577).b)(new URL(aU.p + aU.u(2), aU.b), {
      name: "blockIconWorker",
      type: "module"
    });
    async function dU() {
      return await XU.ready(), XU.start()
    }
    var HU = aU(45223),
      sU = aU(1182),
      hU = aU(3244),
      DU = aU(45237),
      vU = aU(45239);
    const AU = 1e4,
      nU = 3e4,
      MU = 2e3,
      KU = 1e4;
    let VU = null,
      bU = null,
      CU = null,
      rU = 0,
      TU = !1,
      fU = 0,
      WU = null,
      qU = -1;
    const lU = new Map;
    let RU = null;
    const FU = new Map,
      PU = new Map,
      IU = new Map,
      ZU = new Map;

    function xU(UU) {
      const pU = new Promise(((pU, aU) => {
        const EU = new Image;
        EU.crossOrigin = "anonymous", EU.fetchPriority = "high", EU.onload = () => {
          pU(EU)
        }, EU.onerror = () => {
          aU(new Error(`A block icon's texture did not load: ${UU.slice(0,100)}`))
        }, EU.src = UU
      }));
      return (0, hU.e)(pU)
    }

    function zU(UU) {
      let pU = ZU.get(UU);
      if (void 0 === pU) {
        pU = (0, sU.l)(xU(UU), KU, "the block atlas sheet timed out"), ZU.set(UU, pU);
        const aU = () => {
          ZU.delete(UU)
        };
        pU.then(aU, aU)
      }
      return pU
    }

    function BU(UU) {
      var pU, aU;
      TU || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${UU}`), TU = !0, null === (pU = VU) || void 0 === pU || pU.terminate(), VU = null, bU = null, FU.clear(), IU.clear(), PU.clear();
      for (const {
          answer: EU
        }
        of lU.values()) EU(null);
      lU.clear(), null === (aU = RU) || void 0 === aU || aU()
    }

    function uU() {
      return null !== bU
    }

    function YU() {
      return (0, vU.h)(), CU ??= LU(), CU
    }

    function NU() {
      return TU ? {
        worker: "stopped",
        workerStartMs: qU
      } : null !== bU ? {
        worker: "started",
        workerStartMs: qU
      } : null !== WU ? {
        worker: "starting",
        workerStartMs: performance.now() - WU
      } : {
        worker: "none",
        workerStartMs: qU
      }
    }
    async function LU() {
      if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
      if ("page" === EU.b.ios_icon_worker_v1 && (0, cU.isWebKit)()) return;
      const UU = performance.now();
      WU = UU;
      try {
        VU = await dU()
      } catch (hU) {
        return void BU(`did not start (${String(hU)})`)
      }
      let pU = () => {};
      const aU = new Promise((UU => {
        pU = UU
      }));
      VU.onmessage = aU => {
        let {
          data: EU
        } = aU;
        if ("started" === EU.type) bU = VU, qU = performance.now() - UU, (0, vU.k)(), pU();
        else if ("failed" === EU.type) BU(`failed a draw (${EU.message})`);
        else {
          var cU;
          const UU = lU.get(EU.id);
          UU && (UU.icon && ((0, HU.c)(EU.id), (0, vU.p)()), UU.answer(EU), lU.delete(EU.id)), null === (cU = RU) || void 0 === cU || cU()
        }
      }, VU.onerror = UU => {
        UU.preventDefault(), BU(`stopped (${UU.message||"its script did not load or run"})`), pU()
      };
      const XU = `did not start in ${nU/1e3} s`;
      await (0, sU.l)(aU, nU, XU).catch((() => {
        BU(XU)
      }))
    }

    function GU() {
      if (null !== RU || 0 === lU.size) return;
      const UU = new Promise((UU => {
          RU = UU
        })),
        pU = `did not answer in ${AU/1e3} s`;
      (0, sU.l)(UU, AU, pU).then((() => {
        RU = null, GU()
      }), (() => {
        RU = null, BU(pU)
      }))
    }

    function SU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      UU.postMessage(pU, aU)
    }

    function iU(UU, pU, aU) {
      let EU = UU.get(pU);
      return void 0 === EU && (EU = aU(), EU.catch((() => {
        UU.get(pU) === EU && UU.delete(pU)
      })), UU.set(pU, EU)), EU
    }
    async function jU(UU, pU, aU) {
      try {
        const EU = await createImageBitmap(pU);
        SU(UU, aU(EU), [EU])
      } catch (EU) {
        BU(`could not take an image (${String(EU)})`)
      }
    }

    function eU(UU, pU) {
      const aU = (0, DU.e)(pU);
      return iU(FU, aU, (async () => {
        if ("string" !== typeof pU) try {
          return void await QU(UU, pU)
        } catch {}
        const EU = await xU("string" === typeof pU ? pU : pU.fileUrl);
        await jU(UU, EU, (UU => ({
          type: "texture",
          key: aU,
          bitmap: UU
        })))
      }))
    }

    function QU(UU, pU) {
      let {
        sheetUrl: aU,
        key: EU,
        top: cU,
        size: XU
      } = pU, dU = IU.get(aU);
      if (void 0 === dU) {
        const pU = [];
        dU = {
          cells: pU,
          sent: tU(UU, aU, pU)
        }, IU.set(aU, dU)
      }
      return dU.cells.push({
        key: EU,
        top: cU,
        size: XU
      }), dU.sent
    }
    async function tU(UU, pU, aU) {
      try {
        const EU = await createImageBitmap(await zU(pU));
        SU(UU, {
          type: "sheet",
          bitmap: EU,
          cells: aU
        }, [EU])
      } finally {
        IU.delete(pU)
      }
    }

    function JU(UU, pU, aU) {
      return iU(PU, pU, (async () => {
        const {
          texture: EU,
          ...cU
        } = await aU();
        await jU(UU, await xU(EU), (UU => ({
          type: "model",
          name: pU,
          bitmap: UU,
          geometry: cU
        })))
      }))
    }
    async function yU(UU, pU) {
      YU();
      const aU = bU;
      if (null === aU) return null;
      if (await UU(aU), bU !== aU) return null;
      const EU = await kU(aU, pU);
      return "drawn" === (null === EU || void 0 === EU ? void 0 : EU.type) ? EU.url : null
    }

    function kU(UU, pU, aU) {
      const EU = ++fU;
      return new Promise((cU => {
        const XU = pU(EU);
        lU.set(EU, {
          icon: "draw" === XU.type || "drawModel" === XU.type,
          answer: cU
        }), SU(UU, XU, aU), GU()
      }))
    }
    async function oU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const cU = YU();
      if (TU) return "no_worker";
      if (rU > 0) return "late";
      let XU = !1;
      const dU = (async () => {
        var dU;
        if (null === bU && await cU, null === bU || XU) return "no_worker";
        const sU = UU.slice();
        if ((0, HU.e)(), null !== EU) {
          const UU = [...lU.values()].filter((UU => {
            let {
              icon: pU
            } = UU;
            return pU
          })).length;
          EU.markSent(fU, UU, lU.size - UU)
        }
        const hU = await kU(bU, (UU => ({
          type: "levels",
          id: UU,
          png: sU,
          flipY: pU,
          bleed: aU
        })), [sU.buffer]);
        return "levels" !== (null === hU || void 0 === hU ? void 0 : hU.type) ? "no_worker" : null !== (dU = hU.image) && void 0 !== dU ? dU : "unread"
      })();
      try {
        return await (0, sU.l)(dU, MU, `no levels in ${MU/1e3} s`)
      } catch (hU) {
        if (!(hU instanceof sU.f)) throw null === EU || void 0 === EU || EU.markUnsent(), hU;
        XU = !0, rU++;
        const UU = () => {
          rU--
        };
        return dU.then(UU, UU), "late"
      }
    }

    function gU(UU, pU, aU) {
      return yU((pU => Promise.all([UU.top, UU.left, UU.right].map((UU => eU(pU, UU))))), (EU => {
        const {
          top: cU,
          left: XU,
          right: dU,
          itemType: HU
        } = UU;
        return {
          type: "draw",
          id: EU,
          top: (0, DU.e)(cU),
          left: (0, DU.e)(XU),
          right: (0, DU.e)(dU),
          itemType: HU,
          size: pU,
          outlineWidth: aU
        }
      }))
    }

    function mU(UU, pU, aU, EU) {
      return yU((aU => JU(aU, UU, pU)), (pU => ({
        type: "drawModel",
        id: pU,
        name: UU,
        size: aU,
        outlineWidth: EU
      })))
    }
  },
  45223: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => nU,
      c: () => DU,
      e: () => vU
    });
    var EU = aU(1790),
      cU = aU(45232);
    const XU = -1,
      dU = new Set;
    let HU = null;

    function sU(UU) {
      let {
        startTime: pU,
        duration: aU
      } = UU;
      for (const EU of dU) EU.addLongTask(pU, pU + aU)
    }

    function hU() {
      for (const UU of dU) UU.noteVisibility()
    }

    function DU(UU) {
      for (const pU of dU) pU.addIconAnswered(UU)
    }

    function vU() {
      for (const UU of dU) UU.addPictureSent()
    }

    function AU() {
      var UU;
      dU.clear(), document.removeEventListener("visibilitychange", hU), null === (UU = HU) || void 0 === UU || UU.disconnect(), HU = null
    }
    class nU {
      constructor() {
        this.hidden = new cU.c, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === dU.size && (document.addEventListener("visibilitychange", hU), HU = (0, EU.g)("longtask", sU)), dU.add(this)
      }
      markSent(UU, pU, aU) {
        this.sent = {
          atMs: performance.now(),
          lastId: UU,
          iconsAhead: pU,
          iconsAheadLeft: pU,
          iconsAheadMs: XU,
          iconsDrawn: 0,
          otherPictures: aU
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
      addIconAnswered(UU) {
        null !== this.sent && (this.sent.iconsDrawn++, UU <= this.sent.lastId && (this.sent.iconsAheadLeft--, this.sent.iconsAheadMs = performance.now() - this.sent.atMs))
      }
      addLongTask(UU, pU) {
        this.stallMs += Math.max(pU - Math.max(UU, this.askedMs), 0)
      }
      report(UU) {
        var pU;
        let {
          worker: aU,
          workerStartMs: EU
        } = UU;
        null === (pU = HU) || void 0 === pU || pU.takeRecords().forEach(sU);
        const cU = performance.now(),
          dU = {
            waitedMs: cU - this.askedMs,
            hiddenMs: this.hidden.totals(cU).hiddenMs,
            workerStartMs: EU,
            ...this.sentNumbers(cU),
            stallMs: null === HU ? XU : this.stallMs
          };
        AU();
        const hU = {
          worker: aU
        };
        for (const [XU, HU] of Object.entries(dU)) hU[XU] = String(Math.round(HU));
        return hU
      }
      sentNumbers(UU) {
        if (null === this.sent) return {
          sentAfterMs: XU,
          iconsAhead: XU,
          iconsAheadMs: XU,
          iconsDrawn: XU,
          otherPictures: XU
        };
        const {
          atMs: pU,
          iconsAhead: aU,
          iconsAheadLeft: EU,
          iconsAheadMs: cU,
          iconsDrawn: dU,
          otherPictures: HU
        } = this.sent;
        return {
          sentAfterMs: pU - this.askedMs,
          iconsAhead: aU,
          iconsAheadMs: EU > 0 ? UU - pU : cU,
          iconsDrawn: dU,
          otherPictures: HU
        }
      }
      end() {
        dU.delete(this), 0 === dU.size && AU()
      }
    }
  },
  42577: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    const EU = {
      wait: function(UU) {
        return new Promise((pU => {
          setTimeout(pU, UU)
        }))
      },
      stallMs: 2e4
    };
    class cU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EU;
        this.url = UU, this.options = pU, this.timing = aU, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = UU
      }
      ready() {
        if (null === this.fetched) {
          const UU = new AbortController;
          this.fetchAbort = UU, this.fetched = this.fetchWithRetries(UU.signal).then((pU => (this.fetchAbort === UU && (this.fetchAbort = null), pU)))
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
      async fetchWithRetries(UU) {
        for (let pU = 0;; pU++) {
          const aU = new URL(this.url);
          if (pU > 0 && aU.searchParams.set("cache-bust", `${Date.now()}-${pU}`), await this.fetchWhole(aU, UU)) return this.scriptUrl = aU, !0;
          if (pU >= 3 || UU.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** pU), UU.aborted) return !1
        }
      }
      async fetchWhole(UU, pU) {
        const aU = new AbortController;
        let EU;
        const cU = () => {
            clearTimeout(EU), EU = setTimeout((() => {
              aU.abort()
            }), this.timing.stallMs)
          },
          XU = () => {
            aU.abort()
          };
        pU.addEventListener("abort", XU, {
          once: !0
        }), cU();
        try {
          var dU;
          const pU = await fetch(UU, {
            signal: aU.signal
          });
          if (!pU.ok) return !1;
          const EU = null === (dU = pU.body) || void 0 === dU ? void 0 : dU.getReader();
          if (!EU) return !1;
          for (;;) {
            const {
              done: UU
            } = await EU.read();
            if (UU) return !0;
            cU()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(EU), pU.removeEventListener("abort", XU)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
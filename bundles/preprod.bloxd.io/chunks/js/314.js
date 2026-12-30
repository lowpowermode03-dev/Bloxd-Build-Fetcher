export const id = 314;
export const ids = [314];
export const modules = {
  44652: (mm, xm, Qm) => {
    function am(mm) {
      return `hidden ${mm.changes} changes, ${Math.round(mm.hiddenMs)} ms`
    }
    Qm.d(xm, {
      e: () => Xm,
      g: () => am
    });
    class Xm {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(mm) {
        this.changes++, document.hidden ? this.hiddenSinceMs = mm : this.hiddenSinceMs >= 0 && (this.hiddenMs += mm - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(mm) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? mm - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44661: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => bm,
      e: () => Fm,
      i: () => Km,
      l: () => ym,
      m: () => Ym,
      q: () => cm,
      s: () => gm
    });
    var am = Qm(2338),
      Xm = Qm(23);
    const Om = {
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

    function nm() {
      return (0, am.o)("frame")
    }

    function gm(mm, xm) {
      if (!nm()) return xm();
      const Qm = performance.now();
      try {
        return xm()
      } finally {
        const xm = performance.now() - Qm;
        Om[mm] += xm, Om.maxMs = Math.max(Om.maxMs, xm)
      }
    }

    function Ym(mm) {
      nm() && (mm ? Om.modelPageDraws++ : Om.pageDraws++)
    }

    function cm() {
      nm() && Om.workerDraws++
    }

    function Km() {
      nm() && Om.workerAskedMs < 0 && (Om.workerAskedMs = performance.now())
    }

    function ym() {
      nm() && Om.workerStartedMs < 0 && (Om.workerStartedMs = performance.now())
    }
    let em = null;

    function Fm() {
      return em
    }

    function bm() {
      return {
        ...Om
      }
    }
    Xm.k.subscribe("gameJoined", (() => {
      nm() && (Om.maxMs = 0, em = {
        atJoin: bm(),
        joinedMs: performance.now()
      })
    }))
  },
  44642: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => jm,
      i: () => qm,
      l: () => Nm,
      n: () => hm,
      q: () => Wm,
      u: () => sm,
      w: () => Gm,
      A: () => Um
    });
    var am = Qm(798),
      Xm = Qm(89);
    const Om = new(Qm(41985).b)(new URL(Qm.p + Qm.u(2), Qm.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var nm = Qm(44644),
      gm = Qm(1123),
      Ym = Qm(3139),
      cm = Qm(44659),
      Km = Qm(44661);
    const ym = 1e4,
      em = 3e4,
      Fm = 2e3,
      bm = 1e4;
    let Vm = null,
      Dm = null,
      um = null,
      Pm = 0,
      tm = !1,
      Jm = 0,
      Am = null,
      Zm = -1;
    const km = new Map;
    let om = null;
    const Sm = new Map,
      Tm = new Map,
      rm = new Map,
      dm = new Map;

    function sm(mm) {
      const xm = new Promise(((xm, Qm) => {
        const am = new Image;
        am.crossOrigin = "anonymous", am.fetchPriority = "high", am.onload = () => {
          xm(am)
        }, am.onerror = () => {
          Qm(new Error(`A block icon's texture did not load: ${mm.slice(0,100)}`))
        }, am.src = mm
      }));
      return (0, Ym.f)(xm)
    }

    function Gm(mm) {
      let xm = dm.get(mm);
      if (void 0 === xm) {
        xm = (0, gm.m)(sm(mm), bm, "the block atlas sheet timed out"), dm.set(mm, xm);
        const Qm = () => {
          dm.delete(mm)
        };
        xm.then(Qm, Qm)
      }
      return xm
    }

    function fm(mm) {
      var xm, Qm;
      tm || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${mm}`), tm = !0, null === (xm = Vm) || void 0 === xm || xm.terminate(), Vm = null, Dm = null, Sm.clear(), rm.clear(), Tm.clear();
      for (const {
          answer: am
        }
        of km.values()) am(null);
      km.clear(), null === (Qm = om) || void 0 === Qm || Qm()
    }

    function hm() {
      return null !== Dm
    }

    function Um() {
      return (0, Km.i)(), um ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === am.e.ios_icon_worker_v1 && (0, Xm.isWebKit)()) return;
        const mm = performance.now();
        Am = mm;
        try {
          Vm = await async function() {
            return await Om.ready(), Om.start()
          }()
        } catch (cm) {
          return void fm(`did not start (${String(cm)})`)
        }
        let xm = () => {};
        const Qm = new Promise((mm => {
          xm = mm
        }));
        Vm.onmessage = Qm => {
          let {
            data: am
          } = Qm;
          if ("started" === am.type) Dm = Vm, Zm = performance.now() - mm, (0, Km.l)(), xm();
          else if ("failed" === am.type) fm(`failed a draw (${am.message})`);
          else {
            var Xm;
            const mm = km.get(am.id);
            mm && (mm.icon && ((0, nm.h)(am.id), (0, Km.q)()), mm.answer(am), km.delete(am.id)), null === (Xm = om) || void 0 === Xm || Xm()
          }
        }, Vm.onerror = mm => {
          mm.preventDefault(), fm(`stopped (${mm.message||"its script did not load or run"})`), xm()
        };
        const Ym = `did not start in ${em/1e3} s`;
        await (0, gm.m)(Qm, em, Ym).catch((() => {
          fm(Ym)
        }))
      }(), um
    }

    function Nm() {
      return tm ? {
        worker: "stopped",
        workerStartMs: Zm
      } : null !== Dm ? {
        worker: "started",
        workerStartMs: Zm
      } : null !== Am ? {
        worker: "starting",
        workerStartMs: performance.now() - Am
      } : {
        worker: "none",
        workerStartMs: Zm
      }
    }

    function wm() {
      if (null !== om || 0 === km.size) return;
      const mm = new Promise((mm => {
          om = mm
        })),
        xm = `did not answer in ${ym/1e3} s`;
      (0, gm.m)(mm, ym, xm).then((() => {
        om = null, wm()
      }), (() => {
        om = null, fm(xm)
      }))
    }

    function Im(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      mm.postMessage(xm, Qm)
    }

    function Em(mm, xm, Qm) {
      let am = mm.get(xm);
      return void 0 === am && (am = Qm(), am.catch((() => {
        mm.get(xm) === am && mm.delete(xm)
      })), mm.set(xm, am)), am
    }
    async function Bm(mm, xm, Qm) {
      try {
        const am = await createImageBitmap(xm);
        Im(mm, Qm(am), [am])
      } catch (am) {
        fm(`could not take an image (${String(am)})`)
      }
    }

    function pm(mm, xm) {
      const Qm = (0, cm.e)(xm);
      return Em(Sm, Qm, (async () => {
        if ("string" !== typeof xm) try {
          return void await
          function(mm, xm) {
            let {
              sheetUrl: Qm,
              key: am,
              top: Xm,
              size: Om
            } = xm, nm = rm.get(Qm);
            if (void 0 === nm) {
              const xm = [];
              nm = {
                cells: xm,
                sent: lm(mm, Qm, xm)
              }, rm.set(Qm, nm)
            }
            return nm.cells.push({
              key: am,
              top: Xm,
              size: Om
            }), nm.sent
          }(mm, xm)
        } catch {}
        const am = await sm("string" === typeof xm ? xm : xm.fileUrl);
        await Bm(mm, am, (mm => ({
          type: "texture",
          key: Qm,
          bitmap: mm
        })))
      }))
    }
    async function lm(mm, xm, Qm) {
      try {
        const am = await createImageBitmap(await Gm(xm));
        Im(mm, {
          type: "sheet",
          bitmap: am,
          cells: Qm
        }, [am])
      } finally {
        rm.delete(xm)
      }
    }
    async function Mm(mm, xm) {
      Um();
      const Qm = Dm;
      if (null === Qm) return null;
      if (await mm(Qm), Dm !== Qm) return null;
      const am = await im(Qm, xm);
      return "drawn" === (null === am || void 0 === am ? void 0 : am.type) ? am.url : null
    }

    function im(mm, xm, Qm) {
      const am = ++Jm;
      return new Promise((Xm => {
        const Om = xm(am);
        km.set(am, {
          icon: "draw" === Om.type || "drawModel" === Om.type,
          answer: Xm
        }), Im(mm, Om, Qm), wm()
      }))
    }
    async function Wm(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Xm = Um();
      if (tm) return "no_worker";
      if (Pm > 0) return "late";
      let Om = !1;
      const Ym = (async () => {
        var gm;
        if (null === Dm && await Xm, null === Dm || Om) return "no_worker";
        const Ym = mm.slice();
        if ((0, nm.i)(), null !== am) {
          const mm = [...km.values()].filter((mm => {
            let {
              icon: xm
            } = mm;
            return xm
          })).length;
          am.markSent(Jm, mm, km.size - mm)
        }
        const cm = await im(Dm, (mm => ({
          type: "levels",
          id: mm,
          png: Ym,
          flipY: xm,
          bleed: Qm
        })), [Ym.buffer]);
        return "levels" !== (null === cm || void 0 === cm ? void 0 : cm.type) ? "no_worker" : null !== (gm = cm.image) && void 0 !== gm ? gm : "unread"
      })();
      try {
        return await (0, gm.m)(Ym, Fm, `no levels in ${Fm/1e3} s`)
      } catch (cm) {
        if (!(cm instanceof gm.i)) throw null === am || void 0 === am || am.markUnsent(), cm;
        Om = !0, Pm++;
        const mm = () => {
          Pm--
        };
        return Ym.then(mm, mm), "late"
      }
    }

    function jm(mm, xm, Qm) {
      return Mm((xm => Promise.all([mm.top, mm.left, mm.right].map((mm => pm(xm, mm))))), (am => {
        const {
          top: Xm,
          left: Om,
          right: nm,
          itemType: gm
        } = mm;
        return {
          type: "draw",
          id: am,
          top: (0, cm.e)(Xm),
          left: (0, cm.e)(Om),
          right: (0, cm.e)(nm),
          itemType: gm,
          size: xm,
          outlineWidth: Qm
        }
      }))
    }

    function qm(mm, xm, Qm, am) {
      return Mm((Qm => function(mm, xm, Qm) {
        return Em(Tm, xm, (async () => {
          const {
            texture: am,
            ...Xm
          } = await Qm();
          await Bm(mm, await sm(am), (mm => ({
            type: "model",
            name: xm,
            bitmap: mm,
            geometry: Xm
          })))
        }))
      }(Qm, mm, xm)), (xm => ({
        type: "drawModel",
        id: xm,
        name: mm,
        size: Qm,
        outlineWidth: am
      })))
    }
  },
  44644: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Fm,
      h: () => Km,
      i: () => ym
    });
    var am = Qm(1680),
      Xm = Qm(44652);
    const Om = -1,
      nm = new Set;
    let gm = null;

    function Ym(mm) {
      let {
        startTime: xm,
        duration: Qm
      } = mm;
      for (const am of nm) am.addLongTask(xm, xm + Qm)
    }

    function cm() {
      for (const mm of nm) mm.noteVisibility()
    }

    function Km(mm) {
      for (const xm of nm) xm.addIconAnswered(mm)
    }

    function ym() {
      for (const mm of nm) mm.addPictureSent()
    }

    function em() {
      var mm;
      nm.clear(), document.removeEventListener("visibilitychange", cm), null === (mm = gm) || void 0 === mm || mm.disconnect(), gm = null
    }
    class Fm {
      constructor() {
        this.hidden = new Xm.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === nm.size && (document.addEventListener("visibilitychange", cm), gm = (0, am.f)("longtask", Ym)), nm.add(this)
      }
      markSent(mm, xm, Qm) {
        this.sent = {
          atMs: performance.now(),
          lastId: mm,
          iconsAhead: xm,
          iconsAheadLeft: xm,
          iconsAheadMs: Om,
          iconsDrawn: 0,
          otherPictures: Qm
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
      addIconAnswered(mm) {
        null !== this.sent && (this.sent.iconsDrawn++, mm <= this.sent.lastId && (this.sent.iconsAheadLeft--, this.sent.iconsAheadMs = performance.now() - this.sent.atMs))
      }
      addLongTask(mm, xm) {
        this.stallMs += Math.max(xm - Math.max(mm, this.askedMs), 0)
      }
      report(mm) {
        var xm;
        let {
          worker: Qm,
          workerStartMs: am
        } = mm;
        null === (xm = gm) || void 0 === xm || xm.takeRecords().forEach(Ym);
        const Xm = performance.now(),
          nm = {
            waitedMs: Xm - this.askedMs,
            hiddenMs: this.hidden.totals(Xm).hiddenMs,
            workerStartMs: am,
            ...this.sentNumbers(Xm),
            stallMs: null === gm ? Om : this.stallMs
          };
        em();
        const cm = {
          worker: Qm
        };
        for (const [Om, gm] of Object.entries(nm)) cm[Om] = String(Math.round(gm));
        return cm
      }
      sentNumbers(mm) {
        if (null === this.sent) return {
          sentAfterMs: Om,
          iconsAhead: Om,
          iconsAheadMs: Om,
          iconsDrawn: Om,
          otherPictures: Om
        };
        const {
          atMs: xm,
          iconsAhead: Qm,
          iconsAheadLeft: am,
          iconsAheadMs: Xm,
          iconsDrawn: nm,
          otherPictures: gm
        } = this.sent;
        return {
          sentAfterMs: xm - this.askedMs,
          iconsAhead: Qm,
          iconsAheadMs: am > 0 ? mm - xm : Xm,
          iconsDrawn: nm,
          otherPictures: gm
        }
      }
      end() {
        nm.delete(this), 0 === nm.size && em()
      }
    }
  },
  41985: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    const am = {
      wait: function(mm) {
        return new Promise((xm => {
          setTimeout(xm, mm)
        }))
      },
      stallMs: 2e4
    };
    class Xm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am;
        this.url = mm, this.options = xm, this.timing = Qm, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = mm
      }
      ready() {
        if (null === this.fetched) {
          const mm = new AbortController;
          this.fetchAbort = mm, this.fetched = this.fetchWithRetries(mm.signal).then((xm => (this.fetchAbort === mm && (this.fetchAbort = null), xm)))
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
      async fetchWithRetries(mm) {
        for (let xm = 0;; xm++) {
          const Qm = new URL(this.url);
          if (xm > 0 && Qm.searchParams.set("cache-bust", `${Date.now()}-${xm}`), await this.fetchWhole(Qm, mm)) return this.scriptUrl = Qm, !0;
          if (xm >= 3 || mm.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** xm), mm.aborted) return !1
        }
      }
      async fetchWhole(mm, xm) {
        const Qm = new AbortController;
        let am;
        const Xm = () => {
            clearTimeout(am), am = setTimeout((() => {
              Qm.abort()
            }), this.timing.stallMs)
          },
          Om = () => {
            Qm.abort()
          };
        xm.addEventListener("abort", Om, {
          once: !0
        }), Xm();
        try {
          var nm;
          const xm = await fetch(mm, {
            signal: Qm.signal
          });
          if (!xm.ok) return !1;
          const am = null === (nm = xm.body) || void 0 === nm ? void 0 : nm.getReader();
          if (!am) return !1;
          for (;;) {
            const {
              done: mm
            } = await am.read();
            if (mm) return !0;
            Xm()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(am), xm.removeEventListener("abort", Om)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
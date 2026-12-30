export const id = 312;
export const ids = [312];
export const modules = {
  45031: (mm, Hm, Um) => {
    function dm(mm) {
      return `hidden ${mm.changes} changes, ${Math.round(mm.hiddenMs)} ms`
    }
    Um.d(Hm, {
      e: () => xm,
      f: () => dm
    });
    class xm {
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
  45036: (mm, Hm, Um) => {
    function dm(mm) {
      return "string" === typeof mm ? mm : mm.key
    }
    Um.d(Hm, {
      c: () => xm,
      e: () => dm
    });
    class xm {
      constructor(mm, Hm) {
        this.layout = Hm, this.layers = new Map;
        const Um = mm.split("\n"),
          dm = Hm.imagesPerAtlas.reduce(((mm, Hm) => mm + Hm), 0);
        Um.length === dm && Hm.blockAtlasUrls.length === Hm.imagesPerAtlas.length ? Um.forEach(((mm, Hm) => {
          this.layers.set(mm, Hm)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${Um.length} texture names for the built atlas's ${dm} layers`)
      }
      cell(mm, Hm) {
        const Um = this.layers.get(mm);
        if (void 0 === Um) return null;
        const {
          blockAtlasUrls: dm,
          imagesPerAtlas: xm,
          blockAtlasWidth: Am
        } = this.layout;
        let Dm = 0,
          Bm = Um;
        for (; Bm >= xm[Dm];) Bm -= xm[Dm], Dm++;
        return {
          key: `atlas:${Um}`,
          sheetUrl: dm[Dm],
          top: Bm * Am,
          size: Am,
          fileUrl: Hm
        }
      }
    }
  },
  45042: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => km,
      c: () => am,
      d: () => Fm,
      h: () => hm,
      l: () => Pm,
      m: () => Lm,
      n: () => Bm
    });
    var dm = Um(2342),
      xm = Um(17);
    const Am = {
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

    function Dm() {
      return (0, dm.q)("frame")
    }

    function Bm(mm, Hm) {
      if (!Dm()) return Hm();
      const Um = performance.now();
      try {
        return Hm()
      } finally {
        const Hm = performance.now() - Um;
        Am[mm] += Hm, Am.maxMs = Math.max(Am.maxMs, Hm)
      }
    }

    function Pm(mm) {
      Dm() && (mm ? Am.modelPageDraws++ : Am.pageDraws++)
    }

    function Lm() {
      Dm() && Am.workerDraws++
    }

    function Fm() {
      Dm() && Am.workerAskedMs < 0 && (Am.workerAskedMs = performance.now())
    }

    function hm() {
      Dm() && Am.workerStartedMs < 0 && (Am.workerStartedMs = performance.now())
    }
    let bm = null;

    function am() {
      return bm
    }

    function km() {
      return {
        ...Am
      }
    }
    xm.l.subscribe("gameJoined", (() => {
      Dm() && (Am.maxMs = 0, bm = {
        atJoin: km(),
        joinedMs: performance.now()
      })
    }))
  },
  45022: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Wm,
      e: () => Om,
      g: () => Jm,
      i: () => om,
      m: () => Vm,
      p: () => Zm,
      r: () => Cm,
      t: () => zm
    });
    var dm = Um(825),
      xm = Um(92);
    const Am = new(Um(42378).d)(new URL(Um.p + Um.u(2), Um.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Dm = Um(45029),
      Bm = Um(1120),
      Pm = Um(3171),
      Lm = Um(45036),
      Fm = Um(45042);
    const hm = 1e4,
      bm = 3e4,
      am = 2e3,
      km = 1e4;
    let Rm = null,
      lm = null,
      Im = null,
      Nm = 0,
      sm = !1,
      pm = 0,
      Mm = null,
      Km = -1;
    const Qm = new Map;
    let qm = null;
    const cm = new Map,
      Xm = new Map,
      tm = new Map,
      jm = new Map;

    function Zm(mm) {
      const Hm = new Promise(((Hm, Um) => {
        const dm = new Image;
        dm.crossOrigin = "anonymous", dm.fetchPriority = "high", dm.onload = () => {
          Hm(dm)
        }, dm.onerror = () => {
          Um(new Error(`A block icon's texture did not load: ${mm.slice(0,100)}`))
        }, dm.src = mm
      }));
      return (0, Pm.d)(Hm)
    }

    function Cm(mm) {
      let Hm = jm.get(mm);
      if (void 0 === Hm) {
        Hm = (0, Bm.i)(Zm(mm), km, "the block atlas sheet timed out"), jm.set(mm, Hm);
        const Um = () => {
          jm.delete(mm)
        };
        Hm.then(Um, Um)
      }
      return Hm
    }

    function nm(mm) {
      var Hm, Um;
      sm || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${mm}`), sm = !0, null === (Hm = Rm) || void 0 === Hm || Hm.terminate(), Rm = null, lm = null, cm.clear(), tm.clear(), Xm.clear();
      for (const {
          answer: dm
        }
        of Qm.values()) dm(null);
      Qm.clear(), null === (Um = qm) || void 0 === Um || Um()
    }

    function om() {
      return null !== lm
    }

    function zm() {
      return (0, Fm.d)(), Im ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === dm.d.ios_icon_worker_v1 && (0, xm.isWebKit)()) return;
        const mm = performance.now();
        Mm = mm;
        try {
          Rm = await async function() {
            return await Am.ready(), Am.start()
          }()
        } catch (Lm) {
          return void nm(`did not start (${String(Lm)})`)
        }
        let Hm = () => {};
        const Um = new Promise((mm => {
          Hm = mm
        }));
        Rm.onmessage = Um => {
          let {
            data: dm
          } = Um;
          if ("started" === dm.type) lm = Rm, Km = performance.now() - mm, (0, Fm.h)(), Hm();
          else if ("failed" === dm.type) nm(`failed a draw (${dm.message})`);
          else {
            var xm;
            const mm = Qm.get(dm.id);
            mm && (mm.icon && ((0, Dm.f)(dm.id), (0, Fm.m)()), mm.answer(dm), Qm.delete(dm.id)), null === (xm = qm) || void 0 === xm || xm()
          }
        }, Rm.onerror = mm => {
          mm.preventDefault(), nm(`stopped (${mm.message||"its script did not load or run"})`), Hm()
        };
        const Pm = `did not start in ${bm/1e3} s`;
        await (0, Bm.i)(Um, bm, Pm).catch((() => {
          nm(Pm)
        }))
      }(), Im
    }

    function Jm() {
      return sm ? {
        worker: "stopped",
        workerStartMs: Km
      } : null !== lm ? {
        worker: "started",
        workerStartMs: Km
      } : null !== Mm ? {
        worker: "starting",
        workerStartMs: performance.now() - Mm
      } : {
        worker: "none",
        workerStartMs: Km
      }
    }

    function um() {
      if (null !== qm || 0 === Qm.size) return;
      const mm = new Promise((mm => {
          qm = mm
        })),
        Hm = `did not answer in ${hm/1e3} s`;
      (0, Bm.i)(mm, hm, Hm).then((() => {
        qm = null, um()
      }), (() => {
        qm = null, nm(Hm)
      }))
    }

    function Tm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      mm.postMessage(Hm, Um)
    }

    function em(mm, Hm, Um) {
      let dm = mm.get(Hm);
      return void 0 === dm && (dm = Um(), dm.catch((() => {
        mm.get(Hm) === dm && mm.delete(Hm)
      })), mm.set(Hm, dm)), dm
    }
    async function Sm(mm, Hm, Um) {
      try {
        const dm = await createImageBitmap(Hm);
        Tm(mm, Um(dm), [dm])
      } catch (dm) {
        nm(`could not take an image (${String(dm)})`)
      }
    }

    function rm(mm, Hm) {
      const Um = (0, Lm.e)(Hm);
      return em(cm, Um, (async () => {
        if ("string" !== typeof Hm) try {
          return void await
          function(mm, Hm) {
            let {
              sheetUrl: Um,
              key: dm,
              top: xm,
              size: Am
            } = Hm, Dm = tm.get(Um);
            if (void 0 === Dm) {
              const Hm = [];
              Dm = {
                cells: Hm,
                sent: gm(mm, Um, Hm)
              }, tm.set(Um, Dm)
            }
            return Dm.cells.push({
              key: dm,
              top: xm,
              size: Am
            }), Dm.sent
          }(mm, Hm)
        } catch {}
        const dm = await Zm("string" === typeof Hm ? Hm : Hm.fileUrl);
        await Sm(mm, dm, (mm => ({
          type: "texture",
          key: Um,
          bitmap: mm
        })))
      }))
    }
    async function gm(mm, Hm, Um) {
      try {
        const dm = await createImageBitmap(await Cm(Hm));
        Tm(mm, {
          type: "sheet",
          bitmap: dm,
          cells: Um
        }, [dm])
      } finally {
        tm.delete(Hm)
      }
    }
    async function ym(mm, Hm) {
      zm();
      const Um = lm;
      if (null === Um) return null;
      if (await mm(Um), lm !== Um) return null;
      const dm = await Em(Um, Hm);
      return "drawn" === (null === dm || void 0 === dm ? void 0 : dm.type) ? dm.url : null
    }

    function Em(mm, Hm, Um) {
      const dm = ++pm;
      return new Promise((xm => {
        const Am = Hm(dm);
        Qm.set(dm, {
          icon: "draw" === Am.type || "drawModel" === Am.type,
          answer: xm
        }), Tm(mm, Am, Um), um()
      }))
    }
    async function Vm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const xm = zm();
      if (sm) return "no_worker";
      if (Nm > 0) return "late";
      let Am = !1;
      const Pm = (async () => {
        var Bm;
        if (null === lm && await xm, null === lm || Am) return "no_worker";
        const Pm = mm.slice();
        if ((0, Dm.g)(), null !== dm) {
          const mm = [...Qm.values()].filter((mm => {
            let {
              icon: Hm
            } = mm;
            return Hm
          })).length;
          dm.markSent(pm, mm, Qm.size - mm)
        }
        const Lm = await Em(lm, (mm => ({
          type: "levels",
          id: mm,
          png: Pm,
          flipY: Hm,
          bleed: Um
        })), [Pm.buffer]);
        return "levels" !== (null === Lm || void 0 === Lm ? void 0 : Lm.type) ? "no_worker" : null !== (Bm = Lm.image) && void 0 !== Bm ? Bm : "unread"
      })();
      try {
        return await (0, Bm.i)(Pm, am, `no levels in ${am/1e3} s`)
      } catch (Lm) {
        if (!(Lm instanceof Bm.g)) throw null === dm || void 0 === dm || dm.markUnsent(), Lm;
        Am = !0, Nm++;
        const mm = () => {
          Nm--
        };
        return Pm.then(mm, mm), "late"
      }
    }

    function Wm(mm, Hm, Um) {
      return ym((Hm => Promise.all([mm.top, mm.left, mm.right].map((mm => rm(Hm, mm))))), (dm => {
        const {
          top: xm,
          left: Am,
          right: Dm,
          itemType: Bm
        } = mm;
        return {
          type: "draw",
          id: dm,
          top: (0, Lm.e)(xm),
          left: (0, Lm.e)(Am),
          right: (0, Lm.e)(Dm),
          itemType: Bm,
          size: Hm,
          outlineWidth: Um
        }
      }))
    }

    function Om(mm, Hm, Um, dm) {
      return ym((Um => function(mm, Hm, Um) {
        return em(Xm, Hm, (async () => {
          const {
            texture: dm,
            ...xm
          } = await Um();
          await Sm(mm, await Zm(dm), (mm => ({
            type: "model",
            name: Hm,
            bitmap: mm,
            geometry: xm
          })))
        }))
      }(Um, mm, Hm)), (Hm => ({
        type: "drawModel",
        id: Hm,
        name: mm,
        size: Um,
        outlineWidth: dm
      })))
    }
  },
  45029: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => am,
      f: () => Fm,
      g: () => hm
    });
    var dm = Um(1673),
      xm = Um(45031);
    const Am = -1,
      Dm = new Set;
    let Bm = null;

    function Pm(mm) {
      let {
        startTime: Hm,
        duration: Um
      } = mm;
      for (const dm of Dm) dm.addLongTask(Hm, Hm + Um)
    }

    function Lm() {
      for (const mm of Dm) mm.noteVisibility()
    }

    function Fm(mm) {
      for (const Hm of Dm) Hm.addIconAnswered(mm)
    }

    function hm() {
      for (const mm of Dm) mm.addPictureSent()
    }

    function bm() {
      var mm;
      Dm.clear(), document.removeEventListener("visibilitychange", Lm), null === (mm = Bm) || void 0 === mm || mm.disconnect(), Bm = null
    }
    class am {
      constructor() {
        this.hidden = new xm.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === Dm.size && (document.addEventListener("visibilitychange", Lm), Bm = (0, dm.i)("longtask", Pm)), Dm.add(this)
      }
      markSent(mm, Hm, Um) {
        this.sent = {
          atMs: performance.now(),
          lastId: mm,
          iconsAhead: Hm,
          iconsAheadLeft: Hm,
          iconsAheadMs: Am,
          iconsDrawn: 0,
          otherPictures: Um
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
      addLongTask(mm, Hm) {
        this.stallMs += Math.max(Hm - Math.max(mm, this.askedMs), 0)
      }
      report(mm) {
        var Hm;
        let {
          worker: Um,
          workerStartMs: dm
        } = mm;
        null === (Hm = Bm) || void 0 === Hm || Hm.takeRecords().forEach(Pm);
        const xm = performance.now(),
          Dm = {
            waitedMs: xm - this.askedMs,
            hiddenMs: this.hidden.totals(xm).hiddenMs,
            workerStartMs: dm,
            ...this.sentNumbers(xm),
            stallMs: null === Bm ? Am : this.stallMs
          };
        bm();
        const Lm = {
          worker: Um
        };
        for (const [Am, Bm] of Object.entries(Dm)) Lm[Am] = String(Math.round(Bm));
        return Lm
      }
      sentNumbers(mm) {
        if (null === this.sent) return {
          sentAfterMs: Am,
          iconsAhead: Am,
          iconsAheadMs: Am,
          iconsDrawn: Am,
          otherPictures: Am
        };
        const {
          atMs: Hm,
          iconsAhead: Um,
          iconsAheadLeft: dm,
          iconsAheadMs: xm,
          iconsDrawn: Dm,
          otherPictures: Bm
        } = this.sent;
        return {
          sentAfterMs: Hm - this.askedMs,
          iconsAhead: Um,
          iconsAheadMs: dm > 0 ? mm - Hm : xm,
          iconsDrawn: Dm,
          otherPictures: Bm
        }
      }
      end() {
        Dm.delete(this), 0 === Dm.size && bm()
      }
    }
  },
  42378: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    const dm = {
      wait: function(mm) {
        return new Promise((Hm => {
          setTimeout(Hm, mm)
        }))
      },
      stallMs: 2e4
    };
    class xm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dm;
        this.url = mm, this.options = Hm, this.timing = Um, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = mm
      }
      ready() {
        if (null === this.fetched) {
          const mm = new AbortController;
          this.fetchAbort = mm, this.fetched = this.fetchWithRetries(mm.signal).then((Hm => (this.fetchAbort === mm && (this.fetchAbort = null), Hm)))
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
        for (let Hm = 0;; Hm++) {
          const Um = new URL(this.url);
          if (Hm > 0 && Um.searchParams.set("cache-bust", `${Date.now()}-${Hm}`), await this.fetchWhole(Um, mm)) return this.scriptUrl = Um, !0;
          if (Hm >= 3 || mm.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Hm), mm.aborted) return !1
        }
      }
      async fetchWhole(mm, Hm) {
        const Um = new AbortController;
        let dm;
        const xm = () => {
            clearTimeout(dm), dm = setTimeout((() => {
              Um.abort()
            }), this.timing.stallMs)
          },
          Am = () => {
            Um.abort()
          };
        Hm.addEventListener("abort", Am, {
          once: !0
        }), xm();
        try {
          var Dm;
          const Hm = await fetch(mm, {
            signal: Um.signal
          });
          if (!Hm.ok) return !1;
          const dm = null === (Dm = Hm.body) || void 0 === Dm ? void 0 : Dm.getReader();
          if (!dm) return !1;
          for (;;) {
            const {
              done: mm
            } = await dm.read();
            if (mm) return !0;
            xm()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(dm), Hm.removeEventListener("abort", Am)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
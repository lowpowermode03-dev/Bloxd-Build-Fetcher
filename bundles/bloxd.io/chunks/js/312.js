export const id = 312;
export const ids = [312];
export const modules = {
  44696: (hh, bh, Bh) => {
    function xh(hh) {
      return `hidden ${hh.changes} changes, ${Math.round(hh.hiddenMs)} ms`
    }
    Bh.d(bh, {
      e: () => Vh,
      i: () => xh
    });
    class Vh {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(hh) {
        this.changes++, document.hidden ? this.hiddenSinceMs = hh : this.hiddenSinceMs >= 0 && (this.hiddenMs += hh - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(hh) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? hh - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44698: (hh, bh, Bh) => {
    function xh(hh) {
      return "string" === typeof hh ? hh : hh.key
    }
    Bh.d(bh, {
      c: () => Vh,
      g: () => xh
    });
    class Vh {
      constructor(hh, bh) {
        this.layout = bh, this.layers = new Map;
        const Bh = hh.split("\n"),
          xh = bh.imagesPerAtlas.reduce(((hh, bh) => hh + bh), 0);
        Bh.length === xh && bh.blockAtlasUrls.length === bh.imagesPerAtlas.length ? Bh.forEach(((hh, bh) => {
          this.layers.set(hh, bh)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${Bh.length} texture names for the built atlas's ${xh} layers`)
      }
      cell(hh, bh) {
        const Bh = this.layers.get(hh);
        if (void 0 === Bh) return null;
        const {
          blockAtlasUrls: xh,
          imagesPerAtlas: Vh,
          blockAtlasWidth: kh
        } = this.layout;
        let Oh = 0,
          vh = Bh;
        for (; vh >= Vh[Oh];) vh -= Vh[Oh], Oh++;
        return {
          key: `atlas:${Bh}`,
          sheetUrl: xh[Oh],
          top: vh * kh,
          size: kh,
          fileUrl: bh
        }
      }
    }
  },
  44703: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Hh,
      c: () => Th,
      g: () => nh,
      i: () => oh,
      k: () => Zh,
      o: () => Rh,
      r: () => vh
    });
    var xh = Bh(2275),
      Vh = Bh(23);
    const kh = {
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

    function Oh() {
      return (0, xh.m)("frame")
    }

    function vh(hh, bh) {
      if (!Oh()) return bh();
      const Bh = performance.now();
      try {
        return bh()
      } finally {
        const bh = performance.now() - Bh;
        kh[hh] += bh, kh.maxMs = Math.max(kh.maxMs, bh)
      }
    }

    function Zh(hh) {
      Oh() && (hh ? kh.modelPageDraws++ : kh.pageDraws++)
    }

    function Rh() {
      Oh() && kh.workerDraws++
    }

    function nh() {
      Oh() && kh.workerAskedMs < 0 && (kh.workerAskedMs = performance.now())
    }

    function oh() {
      Oh() && kh.workerStartedMs < 0 && (kh.workerStartedMs = performance.now())
    }
    let Wh = null;

    function Th() {
      return Wh
    }

    function Hh() {
      return {
        ...kh
      }
    }
    Vh.i.subscribe("gameJoined", (() => {
      Oh() && (kh.maxMs = 0, Wh = {
        atJoin: Hh(),
        joinedMs: performance.now()
      })
    }))
  },
  44691: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => yh,
      g: () => Ph,
      j: () => gh,
      k: () => ah,
      m: () => Gh,
      p: () => Ih,
      t: () => Jh,
      w: () => Nh
    });
    var xh = Bh(790),
      Vh = Bh(87);
    const kh = new(Bh(42054).b)(new URL(Bh.p + Bh.u(2), Bh.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Oh = Bh(44694),
      vh = Bh(1093),
      Zh = Bh(3058),
      Rh = Bh(44698),
      nh = Bh(44703);
    const oh = 1e4,
      Wh = 3e4,
      Th = 2e3,
      Hh = 1e4;
    let th = null,
      fh = null,
      Xh = null,
      Kh = 0,
      mh = !1,
      wh = 0,
      lh = null,
      Ch = -1;
    const ih = new Map;
    let Yh = null;
    const Qh = new Map,
      Lh = new Map,
      ph = new Map,
      dh = new Map;

    function Ih(hh) {
      const bh = new Promise(((bh, Bh) => {
        const xh = new Image;
        xh.crossOrigin = "anonymous", xh.fetchPriority = "high", xh.onload = () => {
          bh(xh)
        }, xh.onerror = () => {
          Bh(new Error(`A block icon's texture did not load: ${hh.slice(0,100)}`))
        }, xh.src = hh
      }));
      return (0, Zh.d)(bh)
    }

    function Jh(hh) {
      let bh = dh.get(hh);
      if (void 0 === bh) {
        bh = (0, vh.k)(Ih(hh), Hh, "the block atlas sheet timed out"), dh.set(hh, bh);
        const Bh = () => {
          dh.delete(hh)
        };
        bh.then(Bh, Bh)
      }
      return bh
    }

    function Sh(hh) {
      var bh, Bh;
      mh || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${hh}`), mh = !0, null === (bh = th) || void 0 === bh || bh.terminate(), th = null, fh = null, Qh.clear(), ph.clear(), Lh.clear();
      for (const {
          answer: xh
        }
        of ih.values()) xh(null);
      ih.clear(), null === (Bh = Yh) || void 0 === Bh || Bh()
    }

    function ah() {
      return null !== fh
    }

    function Nh() {
      return (0, nh.g)(), Xh ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === xh.d.ios_icon_worker_v1 && (0, Vh.isWebKit)()) return;
        const hh = performance.now();
        lh = hh;
        try {
          th = await async function() {
            return await kh.ready(), kh.start()
          }()
        } catch (Rh) {
          return void Sh(`did not start (${String(Rh)})`)
        }
        let bh = () => {};
        const Bh = new Promise((hh => {
          bh = hh
        }));
        th.onmessage = Bh => {
          let {
            data: xh
          } = Bh;
          if ("started" === xh.type) fh = th, Ch = performance.now() - hh, (0, nh.i)(), bh();
          else if ("failed" === xh.type) Sh(`failed a draw (${xh.message})`);
          else {
            var Vh;
            const hh = ih.get(xh.id);
            hh && (hh.icon && ((0, Oh.g)(xh.id), (0, nh.o)()), hh.answer(xh), ih.delete(xh.id)), null === (Vh = Yh) || void 0 === Vh || Vh()
          }
        }, th.onerror = hh => {
          hh.preventDefault(), Sh(`stopped (${hh.message||"its script did not load or run"})`), bh()
        };
        const Zh = `did not start in ${Wh/1e3} s`;
        await (0, vh.k)(Bh, Wh, Zh).catch((() => {
          Sh(Zh)
        }))
      }(), Xh
    }

    function gh() {
      return mh ? {
        worker: "stopped",
        workerStartMs: Ch
      } : null !== fh ? {
        worker: "started",
        workerStartMs: Ch
      } : null !== lh ? {
        worker: "starting",
        workerStartMs: performance.now() - lh
      } : {
        worker: "none",
        workerStartMs: Ch
      }
    }

    function Fh() {
      if (null !== Yh || 0 === ih.size) return;
      const hh = new Promise((hh => {
          Yh = hh
        })),
        bh = `did not answer in ${oh/1e3} s`;
      (0, vh.k)(hh, oh, bh).then((() => {
        Yh = null, Fh()
      }), (() => {
        Yh = null, Sh(bh)
      }))
    }

    function sh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      hh.postMessage(bh, Bh)
    }

    function qh(hh, bh, Bh) {
      let xh = hh.get(bh);
      return void 0 === xh && (xh = Bh(), xh.catch((() => {
        hh.get(bh) === xh && hh.delete(bh)
      })), hh.set(bh, xh)), xh
    }
    async function zh(hh, bh, Bh) {
      try {
        const xh = await createImageBitmap(bh);
        sh(hh, Bh(xh), [xh])
      } catch (xh) {
        Sh(`could not take an image (${String(xh)})`)
      }
    }

    function ch(hh, bh) {
      const Bh = (0, Rh.g)(bh);
      return qh(Qh, Bh, (async () => {
        if ("string" !== typeof bh) try {
          return void await
          function(hh, bh) {
            let {
              sheetUrl: Bh,
              key: xh,
              top: Vh,
              size: kh
            } = bh, Oh = ph.get(Bh);
            if (void 0 === Oh) {
              const bh = [];
              Oh = {
                cells: bh,
                sent: Dh(hh, Bh, bh)
              }, ph.set(Bh, Oh)
            }
            return Oh.cells.push({
              key: xh,
              top: Vh,
              size: kh
            }), Oh.sent
          }(hh, bh)
        } catch {}
        const xh = await Ih("string" === typeof bh ? bh : bh.fileUrl);
        await zh(hh, xh, (hh => ({
          type: "texture",
          key: Bh,
          bitmap: hh
        })))
      }))
    }
    async function Dh(hh, bh, Bh) {
      try {
        const xh = await createImageBitmap(await Jh(bh));
        sh(hh, {
          type: "sheet",
          bitmap: xh,
          cells: Bh
        }, [xh])
      } finally {
        ph.delete(bh)
      }
    }
    async function jh(hh, bh) {
      Nh();
      const Bh = fh;
      if (null === Bh) return null;
      if (await hh(Bh), fh !== Bh) return null;
      const xh = await eh(Bh, bh);
      return "drawn" === (null === xh || void 0 === xh ? void 0 : xh.type) ? xh.url : null
    }

    function eh(hh, bh, Bh) {
      const xh = ++wh;
      return new Promise((Vh => {
        const kh = bh(xh);
        ih.set(xh, {
          icon: "draw" === kh.type || "drawModel" === kh.type,
          answer: Vh
        }), sh(hh, kh, Bh), Fh()
      }))
    }
    async function Gh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Vh = Nh();
      if (mh) return "no_worker";
      if (Kh > 0) return "late";
      let kh = !1;
      const Zh = (async () => {
        var vh;
        if (null === fh && await Vh, null === fh || kh) return "no_worker";
        const Zh = hh.slice();
        if ((0, Oh.h)(), null !== xh) {
          const hh = [...ih.values()].filter((hh => {
            let {
              icon: bh
            } = hh;
            return bh
          })).length;
          xh.markSent(wh, hh, ih.size - hh)
        }
        const Rh = await eh(fh, (hh => ({
          type: "levels",
          id: hh,
          png: Zh,
          flipY: bh,
          bleed: Bh
        })), [Zh.buffer]);
        return "levels" !== (null === Rh || void 0 === Rh ? void 0 : Rh.type) ? "no_worker" : null !== (vh = Rh.image) && void 0 !== vh ? vh : "unread"
      })();
      try {
        return await (0, vh.k)(Zh, Th, `no levels in ${Th/1e3} s`)
      } catch (Rh) {
        if (!(Rh instanceof vh.f)) throw null === xh || void 0 === xh || xh.markUnsent(), Rh;
        kh = !0, Kh++;
        const hh = () => {
          Kh--
        };
        return Zh.then(hh, hh), "late"
      }
    }

    function yh(hh, bh, Bh) {
      return jh((bh => Promise.all([hh.top, hh.left, hh.right].map((hh => ch(bh, hh))))), (xh => {
        const {
          top: Vh,
          left: kh,
          right: Oh,
          itemType: vh
        } = hh;
        return {
          type: "draw",
          id: xh,
          top: (0, Rh.g)(Vh),
          left: (0, Rh.g)(kh),
          right: (0, Rh.g)(Oh),
          itemType: vh,
          size: bh,
          outlineWidth: Bh
        }
      }))
    }

    function Ph(hh, bh, Bh, xh) {
      return jh((Bh => function(hh, bh, Bh) {
        return qh(Lh, bh, (async () => {
          const {
            texture: xh,
            ...Vh
          } = await Bh();
          await zh(hh, await Ih(xh), (hh => ({
            type: "model",
            name: bh,
            bitmap: hh,
            geometry: Vh
          })))
        }))
      }(Bh, hh, bh)), (bh => ({
        type: "drawModel",
        id: bh,
        name: hh,
        size: Bh,
        outlineWidth: xh
      })))
    }
  },
  44694: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Th,
      g: () => nh,
      h: () => oh
    });
    var xh = Bh(1681),
      Vh = Bh(44696);
    const kh = -1,
      Oh = new Set;
    let vh = null;

    function Zh(hh) {
      let {
        startTime: bh,
        duration: Bh
      } = hh;
      for (const xh of Oh) xh.addLongTask(bh, bh + Bh)
    }

    function Rh() {
      for (const hh of Oh) hh.noteVisibility()
    }

    function nh(hh) {
      for (const bh of Oh) bh.addIconAnswered(hh)
    }

    function oh() {
      for (const hh of Oh) hh.addPictureSent()
    }

    function Wh() {
      var hh;
      Oh.clear(), document.removeEventListener("visibilitychange", Rh), null === (hh = vh) || void 0 === hh || hh.disconnect(), vh = null
    }
    class Th {
      constructor() {
        this.hidden = new Vh.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === Oh.size && (document.addEventListener("visibilitychange", Rh), vh = (0, xh.e)("longtask", Zh)), Oh.add(this)
      }
      markSent(hh, bh, Bh) {
        this.sent = {
          atMs: performance.now(),
          lastId: hh,
          iconsAhead: bh,
          iconsAheadLeft: bh,
          iconsAheadMs: kh,
          iconsDrawn: 0,
          otherPictures: Bh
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
      addIconAnswered(hh) {
        null !== this.sent && (this.sent.iconsDrawn++, hh <= this.sent.lastId && (this.sent.iconsAheadLeft--, this.sent.iconsAheadMs = performance.now() - this.sent.atMs))
      }
      addLongTask(hh, bh) {
        this.stallMs += Math.max(bh - Math.max(hh, this.askedMs), 0)
      }
      report(hh) {
        var bh;
        let {
          worker: Bh,
          workerStartMs: xh
        } = hh;
        null === (bh = vh) || void 0 === bh || bh.takeRecords().forEach(Zh);
        const Vh = performance.now(),
          Oh = {
            waitedMs: Vh - this.askedMs,
            hiddenMs: this.hidden.totals(Vh).hiddenMs,
            workerStartMs: xh,
            ...this.sentNumbers(Vh),
            stallMs: null === vh ? kh : this.stallMs
          };
        Wh();
        const Rh = {
          worker: Bh
        };
        for (const [kh, vh] of Object.entries(Oh)) Rh[kh] = String(Math.round(vh));
        return Rh
      }
      sentNumbers(hh) {
        if (null === this.sent) return {
          sentAfterMs: kh,
          iconsAhead: kh,
          iconsAheadMs: kh,
          iconsDrawn: kh,
          otherPictures: kh
        };
        const {
          atMs: bh,
          iconsAhead: Bh,
          iconsAheadLeft: xh,
          iconsAheadMs: Vh,
          iconsDrawn: Oh,
          otherPictures: vh
        } = this.sent;
        return {
          sentAfterMs: bh - this.askedMs,
          iconsAhead: Bh,
          iconsAheadMs: xh > 0 ? hh - bh : Vh,
          iconsDrawn: Oh,
          otherPictures: vh
        }
      }
      end() {
        Oh.delete(this), 0 === Oh.size && Wh()
      }
    }
  },
  42054: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    const xh = {
      wait: function(hh) {
        return new Promise((bh => {
          setTimeout(bh, hh)
        }))
      },
      stallMs: 2e4
    };
    class Vh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh;
        this.url = hh, this.options = bh, this.timing = Bh, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = hh
      }
      ready() {
        if (null === this.fetched) {
          const hh = new AbortController;
          this.fetchAbort = hh, this.fetched = this.fetchWithRetries(hh.signal).then((bh => (this.fetchAbort === hh && (this.fetchAbort = null), bh)))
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
      async fetchWithRetries(hh) {
        for (let bh = 0;; bh++) {
          const Bh = new URL(this.url);
          if (bh > 0 && Bh.searchParams.set("cache-bust", `${Date.now()}-${bh}`), await this.fetchWhole(Bh, hh)) return this.scriptUrl = Bh, !0;
          if (bh >= 3 || hh.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** bh), hh.aborted) return !1
        }
      }
      async fetchWhole(hh, bh) {
        const Bh = new AbortController;
        let xh;
        const Vh = () => {
            clearTimeout(xh), xh = setTimeout((() => {
              Bh.abort()
            }), this.timing.stallMs)
          },
          kh = () => {
            Bh.abort()
          };
        bh.addEventListener("abort", kh, {
          once: !0
        }), Vh();
        try {
          var Oh;
          const bh = await fetch(hh, {
            signal: Bh.signal
          });
          if (!bh.ok) return !1;
          const xh = null === (Oh = bh.body) || void 0 === Oh ? void 0 : Oh.getReader();
          if (!xh) return !1;
          for (;;) {
            const {
              done: hh
            } = await xh.read();
            if (hh) return !0;
            Vh()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(xh), bh.removeEventListener("abort", kh)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
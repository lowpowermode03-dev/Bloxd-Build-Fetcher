export const id = 312;
export const ids = [312];
export const modules = {
  44746: (ww, dw, xw) => {
    function sw(ww) {
      return `hidden ${ww.changes} changes, ${Math.round(ww.hiddenMs)} ms`
    }
    xw.d(dw, {
      d: () => Kw,
      e: () => sw
    });
    class Kw {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ww) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ww : this.hiddenSinceMs >= 0 && (this.hiddenMs += ww - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ww) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ww - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44749: (ww, dw, xw) => {
    function sw(ww) {
      return "string" === typeof ww ? ww : ww.key
    }
    xw.d(dw, {
      e: () => Kw,
      g: () => sw
    });
    class Kw {
      constructor(ww, dw) {
        this.layout = dw, this.layers = new Map;
        const xw = ww.split("\n"),
          sw = dw.imagesPerAtlas.reduce(((ww, dw) => ww + dw), 0);
        xw.length === sw && dw.blockAtlasUrls.length === dw.imagesPerAtlas.length ? xw.forEach(((ww, dw) => {
          this.layers.set(ww, dw)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${xw.length} texture names for the built atlas's ${sw} layers`)
      }
      cell(ww, dw) {
        const xw = this.layers.get(ww);
        if (void 0 === xw) return null;
        const {
          blockAtlasUrls: sw,
          imagesPerAtlas: Kw,
          blockAtlasWidth: ow
        } = this.layout;
        let vw = 0,
          Ow = xw;
        for (; Ow >= Kw[vw];) Ow -= Kw[vw], vw++;
        return {
          key: `atlas:${xw}`,
          sheetUrl: sw[vw],
          top: Ow * ow,
          size: ow,
          fileUrl: dw
        }
      }
    }
  },
  44752: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Dw,
      g: () => mw,
      k: () => Cw,
      m: () => Hw,
      q: () => Ww,
      s: () => Sw,
      t: () => Ow
    });
    var sw = xw(2482),
      Kw = xw(17);
    const ow = {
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

    function vw() {
      return (0, sw.m)("frame")
    }

    function Ow(ww, dw) {
      if (!vw()) return dw();
      const xw = performance.now();
      try {
        return dw()
      } finally {
        const dw = performance.now() - xw;
        ow[ww] += dw, ow.maxMs = Math.max(ow.maxMs, dw)
      }
    }

    function Ww(ww) {
      vw() && (ww ? ow.modelPageDraws++ : ow.pageDraws++)
    }

    function Sw() {
      vw() && ow.workerDraws++
    }

    function Cw() {
      vw() && ow.workerAskedMs < 0 && (ow.workerAskedMs = performance.now())
    }

    function Hw() {
      vw() && ow.workerStartedMs < 0 && (ow.workerStartedMs = performance.now())
    }
    let bw = null;

    function mw() {
      return bw
    }

    function Dw() {
      return {
        ...ow
      }
    }
    Kw.m.subscribe("gameJoined", (() => {
      vw() && (ow.maxMs = 0, bw = {
        atJoin: Dw(),
        joinedMs: performance.now()
      })
    }))
  },
  44728: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Gw,
      d: () => Fw,
      e: () => hw,
      f: () => Aw,
      g: () => ew,
      j: () => Uw,
      l: () => iw,
      n: () => jw
    });
    var sw = xw(858),
      Kw = xw(106);
    const ow = new(xw(42138).d)(new URL(xw.p + xw.u(2), xw.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var vw = xw(44737),
      Ow = xw(1173),
      Ww = xw(3240),
      Sw = xw(44749),
      Cw = xw(44752);
    const Hw = 1e4,
      bw = 3e4,
      mw = 2e3,
      Dw = 1e4;
    let Yw = null,
      tw = null,
      Mw = null,
      nw = 0,
      Vw = !1,
      Iw = 0,
      Nw = null,
      Pw = -1;
    const yw = new Map;
    let Ew = null;
    const fw = new Map,
      Jw = new Map,
      pw = new Map,
      Tw = new Map;

    function Uw(ww) {
      const dw = new Promise(((dw, xw) => {
        const sw = new Image;
        sw.crossOrigin = "anonymous", sw.fetchPriority = "high", sw.onload = () => {
          dw(sw)
        }, sw.onerror = () => {
          xw(new Error(`A block icon's texture did not load: ${ww.slice(0,100)}`))
        }, sw.src = ww
      }));
      return (0, Ww.g)(dw)
    }

    function iw(ww) {
      let dw = Tw.get(ww);
      if (void 0 === dw) {
        dw = (0, Ow.m)(Uw(ww), Dw, "the block atlas sheet timed out"), Tw.set(ww, dw);
        const xw = () => {
          Tw.delete(ww)
        };
        dw.then(xw, xw)
      }
      return dw
    }

    function aw(ww) {
      var dw, xw;
      Vw || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ww}`), Vw = !0, null === (dw = Yw) || void 0 === dw || dw.terminate(), Yw = null, tw = null, fw.clear(), pw.clear(), Jw.clear();
      for (const {
          answer: sw
        }
        of yw.values()) sw(null);
      yw.clear(), null === (xw = Ew) || void 0 === xw || xw()
    }

    function Aw() {
      return null !== tw
    }

    function jw() {
      return (0, Cw.k)(), Mw ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === sw.c.ios_icon_worker_v1 && (0, Kw.isWebKit)()) return;
        const ww = performance.now();
        Nw = ww;
        try {
          Yw = await async function() {
            return await ow.ready(), ow.start()
          }()
        } catch (Sw) {
          return void aw(`did not start (${String(Sw)})`)
        }
        let dw = () => {};
        const xw = new Promise((ww => {
          dw = ww
        }));
        Yw.onmessage = xw => {
          let {
            data: sw
          } = xw;
          if ("started" === sw.type) tw = Yw, Pw = performance.now() - ww, (0, Cw.m)(), dw();
          else if ("failed" === sw.type) aw(`failed a draw (${sw.message})`);
          else {
            var Kw;
            const ww = yw.get(sw.id);
            ww && (ww.icon && ((0, vw.e)(sw.id), (0, Cw.s)()), ww.answer(sw), yw.delete(sw.id)), null === (Kw = Ew) || void 0 === Kw || Kw()
          }
        }, Yw.onerror = ww => {
          ww.preventDefault(), aw(`stopped (${ww.message||"its script did not load or run"})`), dw()
        };
        const Ww = `did not start in ${bw/1e3} s`;
        await (0, Ow.m)(xw, bw, Ww).catch((() => {
          aw(Ww)
        }))
      }(), Mw
    }

    function hw() {
      return Vw ? {
        worker: "stopped",
        workerStartMs: Pw
      } : null !== tw ? {
        worker: "started",
        workerStartMs: Pw
      } : null !== Nw ? {
        worker: "starting",
        workerStartMs: performance.now() - Nw
      } : {
        worker: "none",
        workerStartMs: Pw
      }
    }

    function qw() {
      if (null !== Ew || 0 === yw.size) return;
      const ww = new Promise((ww => {
          Ew = ww
        })),
        dw = `did not answer in ${Hw/1e3} s`;
      (0, Ow.m)(ww, Hw, dw).then((() => {
        Ew = null, qw()
      }), (() => {
        Ew = null, aw(dw)
      }))
    }

    function uw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ww.postMessage(dw, xw)
    }

    function rw(ww, dw, xw) {
      let sw = ww.get(dw);
      return void 0 === sw && (sw = xw(), sw.catch((() => {
        ww.get(dw) === sw && ww.delete(dw)
      })), ww.set(dw, sw)), sw
    }
    async function lw(ww, dw, xw) {
      try {
        const sw = await createImageBitmap(dw);
        uw(ww, xw(sw), [sw])
      } catch (sw) {
        aw(`could not take an image (${String(sw)})`)
      }
    }

    function kw(ww, dw) {
      const xw = (0, Sw.g)(dw);
      return rw(fw, xw, (async () => {
        if ("string" !== typeof dw) try {
          return void await
          function(ww, dw) {
            let {
              sheetUrl: xw,
              key: sw,
              top: Kw,
              size: ow
            } = dw, vw = pw.get(xw);
            if (void 0 === vw) {
              const dw = [];
              vw = {
                cells: dw,
                sent: Qw(ww, xw, dw)
              }, pw.set(xw, vw)
            }
            return vw.cells.push({
              key: sw,
              top: Kw,
              size: ow
            }), vw.sent
          }(ww, dw)
        } catch {}
        const sw = await Uw("string" === typeof dw ? dw : dw.fileUrl);
        await lw(ww, sw, (ww => ({
          type: "texture",
          key: xw,
          bitmap: ww
        })))
      }))
    }
    async function Qw(ww, dw, xw) {
      try {
        const sw = await createImageBitmap(await iw(dw));
        uw(ww, {
          type: "sheet",
          bitmap: sw,
          cells: xw
        }, [sw])
      } finally {
        pw.delete(dw)
      }
    }
    async function Rw(ww, dw) {
      jw();
      const xw = tw;
      if (null === xw) return null;
      if (await ww(xw), tw !== xw) return null;
      const sw = await zw(xw, dw);
      return "drawn" === (null === sw || void 0 === sw ? void 0 : sw.type) ? sw.url : null
    }

    function zw(ww, dw, xw) {
      const sw = ++Iw;
      return new Promise((Kw => {
        const ow = dw(sw);
        yw.set(sw, {
          icon: "draw" === ow.type || "drawModel" === ow.type,
          answer: Kw
        }), uw(ww, ow, xw), qw()
      }))
    }
    async function ew(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Kw = jw();
      if (Vw) return "no_worker";
      if (nw > 0) return "late";
      let ow = !1;
      const Ww = (async () => {
        var Ow;
        if (null === tw && await Kw, null === tw || ow) return "no_worker";
        const Ww = ww.slice();
        if ((0, vw.i)(), null !== sw) {
          const ww = [...yw.values()].filter((ww => {
            let {
              icon: dw
            } = ww;
            return dw
          })).length;
          sw.markSent(Iw, ww, yw.size - ww)
        }
        const Sw = await zw(tw, (ww => ({
          type: "levels",
          id: ww,
          png: Ww,
          flipY: dw,
          bleed: xw
        })), [Ww.buffer]);
        return "levels" !== (null === Sw || void 0 === Sw ? void 0 : Sw.type) ? "no_worker" : null !== (Ow = Sw.image) && void 0 !== Ow ? Ow : "unread"
      })();
      try {
        return await (0, Ow.m)(Ww, mw, `no levels in ${mw/1e3} s`)
      } catch (Sw) {
        if (!(Sw instanceof Ow.h)) throw null === sw || void 0 === sw || sw.markUnsent(), Sw;
        ow = !0, nw++;
        const ww = () => {
          nw--
        };
        return Ww.then(ww, ww), "late"
      }
    }

    function Gw(ww, dw, xw) {
      return Rw((dw => Promise.all([ww.top, ww.left, ww.right].map((ww => kw(dw, ww))))), (sw => {
        const {
          top: Kw,
          left: ow,
          right: vw,
          itemType: Ow
        } = ww;
        return {
          type: "draw",
          id: sw,
          top: (0, Sw.g)(Kw),
          left: (0, Sw.g)(ow),
          right: (0, Sw.g)(vw),
          itemType: Ow,
          size: dw,
          outlineWidth: xw
        }
      }))
    }

    function Fw(ww, dw, xw, sw) {
      return Rw((xw => function(ww, dw, xw) {
        return rw(Jw, dw, (async () => {
          const {
            texture: sw,
            ...Kw
          } = await xw();
          await lw(ww, await Uw(sw), (ww => ({
            type: "model",
            name: dw,
            bitmap: ww,
            geometry: Kw
          })))
        }))
      }(xw, ww, dw)), (dw => ({
        type: "drawModel",
        id: dw,
        name: ww,
        size: xw,
        outlineWidth: sw
      })))
    }
  },
  44737: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => mw,
      e: () => Cw,
      i: () => Hw
    });
    var sw = xw(1767),
      Kw = xw(44746);
    const ow = -1,
      vw = new Set;
    let Ow = null;

    function Ww(ww) {
      let {
        startTime: dw,
        duration: xw
      } = ww;
      for (const sw of vw) sw.addLongTask(dw, dw + xw)
    }

    function Sw() {
      for (const ww of vw) ww.noteVisibility()
    }

    function Cw(ww) {
      for (const dw of vw) dw.addIconAnswered(ww)
    }

    function Hw() {
      for (const ww of vw) ww.addPictureSent()
    }

    function bw() {
      var ww;
      vw.clear(), document.removeEventListener("visibilitychange", Sw), null === (ww = Ow) || void 0 === ww || ww.disconnect(), Ow = null
    }
    class mw {
      constructor() {
        this.hidden = new Kw.d, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === vw.size && (document.addEventListener("visibilitychange", Sw), Ow = (0, sw.f)("longtask", Ww)), vw.add(this)
      }
      markSent(ww, dw, xw) {
        this.sent = {
          atMs: performance.now(),
          lastId: ww,
          iconsAhead: dw,
          iconsAheadLeft: dw,
          iconsAheadMs: ow,
          iconsDrawn: 0,
          otherPictures: xw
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
      addIconAnswered(ww) {
        null !== this.sent && (this.sent.iconsDrawn++, ww <= this.sent.lastId && (this.sent.iconsAheadLeft--, this.sent.iconsAheadMs = performance.now() - this.sent.atMs))
      }
      addLongTask(ww, dw) {
        this.stallMs += Math.max(dw - Math.max(ww, this.askedMs), 0)
      }
      report(ww) {
        var dw;
        let {
          worker: xw,
          workerStartMs: sw
        } = ww;
        null === (dw = Ow) || void 0 === dw || dw.takeRecords().forEach(Ww);
        const Kw = performance.now(),
          vw = {
            waitedMs: Kw - this.askedMs,
            hiddenMs: this.hidden.totals(Kw).hiddenMs,
            workerStartMs: sw,
            ...this.sentNumbers(Kw),
            stallMs: null === Ow ? ow : this.stallMs
          };
        bw();
        const Sw = {
          worker: xw
        };
        for (const [ow, Ow] of Object.entries(vw)) Sw[ow] = String(Math.round(Ow));
        return Sw
      }
      sentNumbers(ww) {
        if (null === this.sent) return {
          sentAfterMs: ow,
          iconsAhead: ow,
          iconsAheadMs: ow,
          iconsDrawn: ow,
          otherPictures: ow
        };
        const {
          atMs: dw,
          iconsAhead: xw,
          iconsAheadLeft: sw,
          iconsAheadMs: Kw,
          iconsDrawn: vw,
          otherPictures: Ow
        } = this.sent;
        return {
          sentAfterMs: dw - this.askedMs,
          iconsAhead: xw,
          iconsAheadMs: sw > 0 ? ww - dw : Kw,
          iconsDrawn: vw,
          otherPictures: Ow
        }
      }
      end() {
        vw.delete(this), 0 === vw.size && bw()
      }
    }
  },
  42138: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    const sw = {
      wait: function(ww) {
        return new Promise((dw => {
          setTimeout(dw, ww)
        }))
      },
      stallMs: 2e4
    };
    class Kw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sw;
        this.url = ww, this.options = dw, this.timing = xw, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ww
      }
      ready() {
        if (null === this.fetched) {
          const ww = new AbortController;
          this.fetchAbort = ww, this.fetched = this.fetchWithRetries(ww.signal).then((dw => (this.fetchAbort === ww && (this.fetchAbort = null), dw)))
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
      async fetchWithRetries(ww) {
        for (let dw = 0;; dw++) {
          const xw = new URL(this.url);
          if (dw > 0 && xw.searchParams.set("cache-bust", `${Date.now()}-${dw}`), await this.fetchWhole(xw, ww)) return this.scriptUrl = xw, !0;
          if (dw >= 3 || ww.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** dw), ww.aborted) return !1
        }
      }
      async fetchWhole(ww, dw) {
        const xw = new AbortController;
        let sw;
        const Kw = () => {
            clearTimeout(sw), sw = setTimeout((() => {
              xw.abort()
            }), this.timing.stallMs)
          },
          ow = () => {
            xw.abort()
          };
        dw.addEventListener("abort", ow, {
          once: !0
        }), Kw();
        try {
          var vw;
          const dw = await fetch(ww, {
            signal: xw.signal
          });
          if (!dw.ok) return !1;
          const sw = null === (vw = dw.body) || void 0 === vw ? void 0 : vw.getReader();
          if (!sw) return !1;
          for (;;) {
            const {
              done: ww
            } = await sw.read();
            if (ww) return !0;
            Kw()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(sw), dw.removeEventListener("abort", ow)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
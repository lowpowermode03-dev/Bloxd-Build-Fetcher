export const id = 307;
export const ids = [307];
export const modules = {
  44268: (tt, rt, Bt) => {
    function kt(tt) {
      return "string" === typeof tt ? tt : tt.key
    }
    Bt.d(rt, {
      b: () => St,
      f: () => kt
    });
    class St {
      constructor(tt, rt) {
        this.layout = rt, this.layers = new Map;
        const Bt = tt.split("\n"),
          kt = rt.imagesPerAtlas.reduce(((tt, rt) => tt + rt), 0);
        Bt.length === kt && rt.blockAtlasUrls.length === rt.imagesPerAtlas.length ? Bt.forEach(((tt, rt) => {
          this.layers.set(tt, rt)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${Bt.length} texture names for the built atlas's ${kt} layers`)
      }
      cell(tt, rt) {
        const Bt = this.layers.get(tt);
        if (void 0 === Bt) return null;
        const {
          blockAtlasUrls: kt,
          imagesPerAtlas: St,
          blockAtlasWidth: Nt
        } = this.layout;
        let gt = 0,
          Lt = Bt;
        for (; Lt >= St[gt];) Lt -= St[gt], gt++;
        return {
          key: `atlas:${Bt}`,
          sheetUrl: kt[gt],
          top: Lt * Nt,
          size: Nt,
          fileUrl: rt
        }
      }
    }
  },
  44270: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Mt,
      e: () => Ut,
      f: () => dt,
      j: () => xt,
      k: () => Yt,
      l: () => Dt,
      m: () => Lt
    });
    var kt = Bt(1652),
      St = Bt(19);
    const Nt = {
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

    function gt() {
      return (0, kt.p)("frame")
    }

    function Lt(tt, rt) {
      if (!gt()) return rt();
      const Bt = performance.now();
      try {
        return rt()
      } finally {
        const rt = performance.now() - Bt;
        Nt[tt] += rt, Nt.maxMs = Math.max(Nt.maxMs, rt)
      }
    }

    function Yt(tt) {
      gt() && (tt ? Nt.modelPageDraws++ : Nt.pageDraws++)
    }

    function Dt() {
      gt() && Nt.workerDraws++
    }

    function dt() {
      gt() && Nt.workerAskedMs < 0 && (Nt.workerAskedMs = performance.now())
    }

    function xt() {
      gt() && Nt.workerStartedMs < 0 && (Nt.workerStartedMs = performance.now())
    }
    let nt = null;

    function Ut() {
      return nt
    }

    function Mt() {
      return {
        ...Nt
      }
    }
    St.g.subscribe("gameJoined", (() => {
      gt() && (Nt.maxMs = 0, nt = {
        atJoin: Mt(),
        joinedMs: performance.now()
      })
    }))
  },
  44262: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => qt,
      i: () => zt,
      j: () => mt,
      n: () => At,
      o: () => Pt,
      s: () => ct,
      w: () => yt
    });
    var kt = Bt(831),
      St = Bt(112);
    const Nt = new(Bt(41667).e)(new URL(Bt.p + Bt.u(2), Bt.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var gt = Bt(1110),
      Lt = Bt(3001),
      Yt = Bt(44268),
      Dt = Bt(44270);
    const dt = 1e4,
      xt = 3e4,
      nt = 2e3,
      Ut = 1e4;
    let Mt = null,
      it = null,
      Wt = null,
      ft = 0,
      Kt = !1,
      Zt = 0;
    const Xt = new Map;
    let Qt = null;
    const wt = new Map,
      ht = new Map,
      Ot = new Map,
      jt = new Map;

    function Pt(tt) {
      const rt = new Promise(((rt, Bt) => {
        const kt = new Image;
        kt.crossOrigin = "anonymous", kt.fetchPriority = "high", kt.onload = () => {
          rt(kt)
        }, kt.onerror = () => {
          Bt(new Error(`A block icon's texture did not load: ${tt.slice(0,100)}`))
        }, kt.src = tt
      }));
      return (0, Lt.g)(rt)
    }

    function ct(tt) {
      let rt = jt.get(tt);
      if (void 0 === rt) {
        rt = (0, gt.i)(Pt(tt), Ut, "the block atlas sheet timed out"), jt.set(tt, rt);
        const Bt = () => {
          jt.delete(tt)
        };
        rt.then(Bt, Bt)
      }
      return rt
    }

    function bt(tt) {
      var rt, Bt;
      Kt || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${tt}`), Kt = !0, null === (rt = Mt) || void 0 === rt || rt.terminate(), Mt = null, it = null, wt.clear(), Ot.clear(), ht.clear();
      for (const kt of Xt.values()) kt(null);
      Xt.clear(), null === (Bt = Qt) || void 0 === Bt || Bt()
    }

    function mt() {
      return null !== it
    }

    function yt() {
      return (0, Dt.f)(), Wt ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === kt.d.ios_icon_worker_v1 && (0, St.isWebKit)()) return;
        try {
          Mt = await async function() {
            return await Nt.ready(), Nt.start()
          }()
        } catch (Lt) {
          return void bt(`did not start (${String(Lt)})`)
        }
        let tt = () => {};
        const rt = new Promise((rt => {
          tt = rt
        }));
        Mt.onmessage = rt => {
          let {
            data: Bt
          } = rt;
          if ("started" === Bt.type) it = Mt, (0, Dt.j)(), tt();
          else if ("failed" === Bt.type) bt(`failed a draw (${Bt.message})`);
          else {
            var kt;
            const tt = Xt.get(Bt.id);
            tt && ("drawn" === Bt.type && (0, Dt.l)(), tt(Bt), Xt.delete(Bt.id)), null === (kt = Qt) || void 0 === kt || kt()
          }
        }, Mt.onerror = rt => {
          rt.preventDefault(), bt(`stopped (${rt.message||"its script did not load or run"})`), tt()
        };
        const Bt = `did not start in ${xt/1e3} s`;
        await (0, gt.i)(rt, xt, Bt).catch((() => {
          bt(Bt)
        }))
      }(), Wt
    }

    function Ft() {
      if (null !== Qt || 0 === Xt.size) return;
      const tt = new Promise((tt => {
          Qt = tt
        })),
        rt = `did not answer in ${dt/1e3} s`;
      (0, gt.i)(tt, dt, rt).then((() => {
        Qt = null, Ft()
      }), (() => {
        Qt = null, bt(rt)
      }))
    }

    function pt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      tt.postMessage(rt, Bt)
    }

    function st(tt, rt, Bt) {
      let kt = tt.get(rt);
      return void 0 === kt && (kt = Bt(), kt.catch((() => {
        tt.get(rt) === kt && tt.delete(rt)
      })), tt.set(rt, kt)), kt
    }
    async function Ct(tt, rt, Bt) {
      try {
        const kt = await createImageBitmap(rt);
        pt(tt, Bt(kt), [kt])
      } catch (kt) {
        bt(`could not take an image (${String(kt)})`)
      }
    }

    function Vt(tt, rt) {
      const Bt = (0, Yt.f)(rt);
      return st(wt, Bt, (async () => {
        if ("string" !== typeof rt) try {
          return void await
          function(tt, rt) {
            let {
              sheetUrl: Bt,
              key: kt,
              top: St,
              size: Nt
            } = rt, gt = Ot.get(Bt);
            if (void 0 === gt) {
              const rt = [];
              gt = {
                cells: rt,
                sent: Tt(tt, Bt, rt)
              }, Ot.set(Bt, gt)
            }
            return gt.cells.push({
              key: kt,
              top: St,
              size: Nt
            }), gt.sent
          }(tt, rt)
        } catch {}
        const kt = await Pt("string" === typeof rt ? rt : rt.fileUrl);
        await Ct(tt, kt, (tt => ({
          type: "texture",
          key: Bt,
          bitmap: tt
        })))
      }))
    }
    async function Tt(tt, rt, Bt) {
      try {
        const kt = await createImageBitmap(await ct(rt));
        pt(tt, {
          type: "sheet",
          bitmap: kt,
          cells: Bt
        }, [kt])
      } finally {
        Ot.delete(rt)
      }
    }
    async function ut(tt, rt) {
      yt();
      const Bt = it;
      if (null === Bt) return null;
      if (await tt(Bt), it !== Bt) return null;
      const kt = await Jt(Bt, rt);
      return "drawn" === (null === kt || void 0 === kt ? void 0 : kt.type) ? kt.url : null
    }

    function Jt(tt, rt, Bt) {
      const kt = ++Zt;
      return new Promise((St => {
        Xt.set(kt, St), pt(tt, rt(kt), Bt), Ft()
      }))
    }
    async function At(tt, rt, Bt) {
      const kt = yt();
      if (Kt) return "no_worker";
      if (ft > 0) return "late";
      let St = !1;
      const Nt = (async () => {
        var Nt;
        if (null === it && await kt, null === it || St) return "no_worker";
        const gt = tt.slice(),
          Lt = await Jt(it, (tt => ({
            type: "levels",
            id: tt,
            png: gt,
            flipY: rt,
            bleed: Bt
          })), [gt.buffer]);
        return "levels" !== (null === Lt || void 0 === Lt ? void 0 : Lt.type) ? "no_worker" : null !== (Nt = Lt.image) && void 0 !== Nt ? Nt : "unread"
      })();
      try {
        return await (0, gt.i)(Nt, nt, `no levels in ${nt/1e3} s`)
      } catch (Lt) {
        if (!(Lt instanceof gt.f)) throw Lt;
        St = !0, ft++;
        const tt = () => {
          ft--
        };
        return Nt.then(tt, tt), "late"
      }
    }

    function qt(tt, rt, Bt) {
      return ut((rt => Promise.all([tt.top, tt.left, tt.right].map((tt => Vt(rt, tt))))), (kt => {
        const {
          top: St,
          left: Nt,
          right: gt,
          itemType: Lt
        } = tt;
        return {
          type: "draw",
          id: kt,
          top: (0, Yt.f)(St),
          left: (0, Yt.f)(Nt),
          right: (0, Yt.f)(gt),
          itemType: Lt,
          size: rt,
          outlineWidth: Bt
        }
      }))
    }

    function zt(tt, rt, Bt, kt) {
      return ut((Bt => function(tt, rt, Bt) {
        return st(ht, rt, (async () => {
          const {
            texture: kt,
            ...St
          } = await Bt();
          await Ct(tt, await Pt(kt), (tt => ({
            type: "model",
            name: rt,
            bitmap: tt,
            geometry: St
          })))
        }))
      }(Bt, tt, rt)), (rt => ({
        type: "drawModel",
        id: rt,
        name: tt,
        size: Bt,
        outlineWidth: kt
      })))
    }
  },
  41667: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    const kt = {
      wait: function(tt) {
        return new Promise((rt => {
          setTimeout(rt, tt)
        }))
      },
      stallMs: 2e4
    };
    class St {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kt;
        this.url = tt, this.options = rt, this.timing = Bt, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = tt
      }
      ready() {
        if (null === this.fetched) {
          const tt = new AbortController;
          this.fetchAbort = tt, this.fetched = this.fetchWithRetries(tt.signal).then((rt => (this.fetchAbort === tt && (this.fetchAbort = null), rt)))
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
      async fetchWithRetries(tt) {
        for (let rt = 0;; rt++) {
          const Bt = new URL(this.url);
          if (rt > 0 && Bt.searchParams.set("cache-bust", `${Date.now()}-${rt}`), await this.fetchWhole(Bt, tt)) return this.scriptUrl = Bt, !0;
          if (rt >= 3 || tt.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** rt), tt.aborted) return !1
        }
      }
      async fetchWhole(tt, rt) {
        const Bt = new AbortController;
        let kt;
        const St = () => {
            clearTimeout(kt), kt = setTimeout((() => {
              Bt.abort()
            }), this.timing.stallMs)
          },
          Nt = () => {
            Bt.abort()
          };
        rt.addEventListener("abort", Nt, {
          once: !0
        }), St();
        try {
          var gt;
          const rt = await fetch(tt, {
            signal: Bt.signal
          });
          if (!rt.ok) return !1;
          const kt = null === (gt = rt.body) || void 0 === gt ? void 0 : gt.getReader();
          if (!kt) return !1;
          for (;;) {
            const {
              done: tt
            } = await kt.read();
            if (tt) return !0;
            St()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kt), rt.removeEventListener("abort", Nt)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
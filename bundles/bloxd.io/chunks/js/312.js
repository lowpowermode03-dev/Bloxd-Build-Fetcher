export const id = 312;
export const ids = [312];
export const modules = {
  44721: (KK, wK, iK) => {
    function pK(KK) {
      return `hidden ${KK.changes} changes, ${Math.round(KK.hiddenMs)} ms`
    }
    iK.d(wK, {
      e: () => aK,
      f: () => pK
    });
    class aK {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(KK) {
        this.changes++, document.hidden ? this.hiddenSinceMs = KK : this.hiddenSinceMs >= 0 && (this.hiddenMs += KK - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(KK) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? KK - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44729: (KK, wK, iK) => {
    function pK(KK) {
      return "string" === typeof KK ? KK : KK.key
    }
    iK.d(wK, {
      b: () => aK,
      f: () => pK
    });
    class aK {
      constructor(KK, wK) {
        this.layout = wK, this.layers = new Map;
        const iK = KK.split("\n"),
          pK = wK.imagesPerAtlas.reduce(((KK, wK) => KK + wK), 0);
        iK.length === pK && wK.blockAtlasUrls.length === wK.imagesPerAtlas.length ? iK.forEach(((KK, wK) => {
          this.layers.set(KK, wK)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${iK.length} texture names for the built atlas's ${pK} layers`)
      }
      cell(KK, wK) {
        const iK = this.layers.get(KK);
        if (void 0 === iK) return null;
        const {
          blockAtlasUrls: pK,
          imagesPerAtlas: aK,
          blockAtlasWidth: AK
        } = this.layout;
        let XK = 0,
          VK = iK;
        for (; VK >= aK[XK];) VK -= aK[XK], XK++;
        return {
          key: `atlas:${iK}`,
          sheetUrl: pK[XK],
          top: VK * AK,
          size: AK,
          fileUrl: wK
        }
      }
    }
  },
  44734: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => jK,
      h: () => sK,
      j: () => WK,
      k: () => UK,
      l: () => rK,
      p: () => QK,
      q: () => VK
    });
    var pK = iK(2373),
      aK = iK(29);
    const AK = {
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

    function XK() {
      return (0, pK.p)("frame")
    }

    function VK(KK, wK) {
      if (!XK()) return wK();
      const iK = performance.now();
      try {
        return wK()
      } finally {
        const wK = performance.now() - iK;
        AK[KK] += wK, AK.maxMs = Math.max(AK.maxMs, wK)
      }
    }

    function rK(KK) {
      XK() && (KK ? AK.modelPageDraws++ : AK.pageDraws++)
    }

    function QK() {
      XK() && AK.workerDraws++
    }

    function WK() {
      XK() && AK.workerAskedMs < 0 && (AK.workerAskedMs = performance.now())
    }

    function UK() {
      XK() && AK.workerStartedMs < 0 && (AK.workerStartedMs = performance.now())
    }
    let vK = null;

    function sK() {
      return vK
    }

    function jK() {
      return {
        ...AK
      }
    }
    aK.m.subscribe("gameJoined", (() => {
      XK() && (AK.maxMs = 0, vK = {
        atJoin: jK(),
        joinedMs: performance.now()
      })
    }))
  },
  44706: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => mK,
      e: () => TK,
      h: () => dK,
      l: () => MK,
      m: () => SK,
      p: () => CK,
      q: () => DK,
      t: () => OK
    });
    var pK = iK(755),
      aK = iK(96);
    const AK = new(iK(42069).d)(new URL(iK.p + iK.u(2), iK.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var XK = iK(44713),
      VK = iK(1116),
      rK = iK(3185),
      QK = iK(44729),
      WK = iK(44734);
    const UK = 1e4,
      vK = 3e4,
      sK = 2e3,
      jK = 1e4;
    let tK = null,
      RK = null,
      cK = null,
      PK = 0,
      uK = !1,
      YK = 0,
      qK = null,
      gK = -1;
    const IK = new Map;
    let LK = null;
    const HK = new Map,
      hK = new Map,
      NK = new Map,
      bK = new Map;

    function CK(KK) {
      const wK = new Promise(((wK, iK) => {
        const pK = new Image;
        pK.crossOrigin = "anonymous", pK.fetchPriority = "high", pK.onload = () => {
          wK(pK)
        }, pK.onerror = () => {
          iK(new Error(`A block icon's texture did not load: ${KK.slice(0,100)}`))
        }, pK.src = KK
      }));
      return (0, rK.e)(wK)
    }

    function DK(KK) {
      let wK = bK.get(KK);
      if (void 0 === wK) {
        wK = (0, VK.l)(CK(KK), jK, "the block atlas sheet timed out"), bK.set(KK, wK);
        const iK = () => {
          bK.delete(KK)
        };
        wK.then(iK, iK)
      }
      return wK
    }

    function JK(KK) {
      var wK, iK;
      uK || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${KK}`), uK = !0, null === (wK = tK) || void 0 === wK || wK.terminate(), tK = null, RK = null, HK.clear(), NK.clear(), hK.clear();
      for (const {
          answer: pK
        }
        of IK.values()) pK(null);
      IK.clear(), null === (iK = LK) || void 0 === iK || iK()
    }

    function MK() {
      return null !== RK
    }

    function OK() {
      return (0, WK.j)(), cK ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === pK.c.ios_icon_worker_v1 && (0, aK.isWebKit)()) return;
        const KK = performance.now();
        qK = KK;
        try {
          tK = await async function() {
            return await AK.ready(), AK.start()
          }()
        } catch (QK) {
          return void JK(`did not start (${String(QK)})`)
        }
        let wK = () => {};
        const iK = new Promise((KK => {
          wK = KK
        }));
        tK.onmessage = iK => {
          let {
            data: pK
          } = iK;
          if ("started" === pK.type) RK = tK, gK = performance.now() - KK, (0, WK.k)(), wK();
          else if ("failed" === pK.type) JK(`failed a draw (${pK.message})`);
          else {
            var aK;
            const KK = IK.get(pK.id);
            KK && (KK.icon && ((0, XK.h)(pK.id), (0, WK.p)()), KK.answer(pK), IK.delete(pK.id)), null === (aK = LK) || void 0 === aK || aK()
          }
        }, tK.onerror = KK => {
          KK.preventDefault(), JK(`stopped (${KK.message||"its script did not load or run"})`), wK()
        };
        const rK = `did not start in ${vK/1e3} s`;
        await (0, VK.l)(iK, vK, rK).catch((() => {
          JK(rK)
        }))
      }(), cK
    }

    function dK() {
      return uK ? {
        worker: "stopped",
        workerStartMs: gK
      } : null !== RK ? {
        worker: "started",
        workerStartMs: gK
      } : null !== qK ? {
        worker: "starting",
        workerStartMs: performance.now() - qK
      } : {
        worker: "none",
        workerStartMs: gK
      }
    }

    function fK() {
      if (null !== LK || 0 === IK.size) return;
      const KK = new Promise((KK => {
          LK = KK
        })),
        wK = `did not answer in ${UK/1e3} s`;
      (0, VK.l)(KK, UK, wK).then((() => {
        LK = null, fK()
      }), (() => {
        LK = null, JK(wK)
      }))
    }

    function eK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      KK.postMessage(wK, iK)
    }

    function oK(KK, wK, iK) {
      let pK = KK.get(wK);
      return void 0 === pK && (pK = iK(), pK.catch((() => {
        KK.get(wK) === pK && KK.delete(wK)
      })), KK.set(wK, pK)), pK
    }
    async function FK(KK, wK, iK) {
      try {
        const pK = await createImageBitmap(wK);
        eK(KK, iK(pK), [pK])
      } catch (pK) {
        JK(`could not take an image (${String(pK)})`)
      }
    }

    function ZK(KK, wK) {
      const iK = (0, QK.f)(wK);
      return oK(HK, iK, (async () => {
        if ("string" !== typeof wK) try {
          return void await
          function(KK, wK) {
            let {
              sheetUrl: iK,
              key: pK,
              top: aK,
              size: AK
            } = wK, XK = NK.get(iK);
            if (void 0 === XK) {
              const wK = [];
              XK = {
                cells: wK,
                sent: xK(KK, iK, wK)
              }, NK.set(iK, XK)
            }
            return XK.cells.push({
              key: pK,
              top: aK,
              size: AK
            }), XK.sent
          }(KK, wK)
        } catch {}
        const pK = await CK("string" === typeof wK ? wK : wK.fileUrl);
        await FK(KK, pK, (KK => ({
          type: "texture",
          key: iK,
          bitmap: KK
        })))
      }))
    }
    async function xK(KK, wK, iK) {
      try {
        const pK = await createImageBitmap(await DK(wK));
        eK(KK, {
          type: "sheet",
          bitmap: pK,
          cells: iK
        }, [pK])
      } finally {
        NK.delete(wK)
      }
    }
    async function yK(KK, wK) {
      OK();
      const iK = RK;
      if (null === iK) return null;
      if (await KK(iK), RK !== iK) return null;
      const pK = await zK(iK, wK);
      return "drawn" === (null === pK || void 0 === pK ? void 0 : pK.type) ? pK.url : null
    }

    function zK(KK, wK, iK) {
      const pK = ++YK;
      return new Promise((aK => {
        const AK = wK(pK);
        IK.set(pK, {
          icon: "draw" === AK.type || "drawModel" === AK.type,
          answer: aK
        }), eK(KK, AK, iK), fK()
      }))
    }
    async function SK(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const aK = OK();
      if (uK) return "no_worker";
      if (PK > 0) return "late";
      let AK = !1;
      const rK = (async () => {
        var VK;
        if (null === RK && await aK, null === RK || AK) return "no_worker";
        const rK = KK.slice();
        if ((0, XK.l)(), null !== pK) {
          const KK = [...IK.values()].filter((KK => {
            let {
              icon: wK
            } = KK;
            return wK
          })).length;
          pK.markSent(YK, KK, IK.size - KK)
        }
        const QK = await zK(RK, (KK => ({
          type: "levels",
          id: KK,
          png: rK,
          flipY: wK,
          bleed: iK
        })), [rK.buffer]);
        return "levels" !== (null === QK || void 0 === QK ? void 0 : QK.type) ? "no_worker" : null !== (VK = QK.image) && void 0 !== VK ? VK : "unread"
      })();
      try {
        return await (0, VK.l)(rK, sK, `no levels in ${sK/1e3} s`)
      } catch (QK) {
        if (!(QK instanceof VK.g)) throw null === pK || void 0 === pK || pK.markUnsent(), QK;
        AK = !0, PK++;
        const KK = () => {
          PK--
        };
        return rK.then(KK, KK), "late"
      }
    }

    function mK(KK, wK, iK) {
      return yK((wK => Promise.all([KK.top, KK.left, KK.right].map((KK => ZK(wK, KK))))), (pK => {
        const {
          top: aK,
          left: AK,
          right: XK,
          itemType: VK
        } = KK;
        return {
          type: "draw",
          id: pK,
          top: (0, QK.f)(aK),
          left: (0, QK.f)(AK),
          right: (0, QK.f)(XK),
          itemType: VK,
          size: wK,
          outlineWidth: iK
        }
      }))
    }

    function TK(KK, wK, iK, pK) {
      return yK((iK => function(KK, wK, iK) {
        return oK(hK, wK, (async () => {
          const {
            texture: pK,
            ...aK
          } = await iK();
          await FK(KK, await CK(pK), (KK => ({
            type: "model",
            name: wK,
            bitmap: KK,
            geometry: aK
          })))
        }))
      }(iK, KK, wK)), (wK => ({
        type: "drawModel",
        id: wK,
        name: KK,
        size: iK,
        outlineWidth: pK
      })))
    }
  },
  44713: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => sK,
      h: () => WK,
      l: () => UK
    });
    var pK = iK(1711),
      aK = iK(44721);
    const AK = -1,
      XK = new Set;
    let VK = null;

    function rK(KK) {
      let {
        startTime: wK,
        duration: iK
      } = KK;
      for (const pK of XK) pK.addLongTask(wK, wK + iK)
    }

    function QK() {
      for (const KK of XK) KK.noteVisibility()
    }

    function WK(KK) {
      for (const wK of XK) wK.addIconAnswered(KK)
    }

    function UK() {
      for (const KK of XK) KK.addPictureSent()
    }

    function vK() {
      var KK;
      XK.clear(), document.removeEventListener("visibilitychange", QK), null === (KK = VK) || void 0 === KK || KK.disconnect(), VK = null
    }
    class sK {
      constructor() {
        this.hidden = new aK.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === XK.size && (document.addEventListener("visibilitychange", QK), VK = (0, pK.h)("longtask", rK)), XK.add(this)
      }
      markSent(KK, wK, iK) {
        this.sent = {
          atMs: performance.now(),
          lastId: KK,
          iconsAhead: wK,
          iconsAheadLeft: wK,
          iconsAheadMs: AK,
          iconsDrawn: 0,
          otherPictures: iK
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
      addIconAnswered(KK) {
        null !== this.sent && (this.sent.iconsDrawn++, KK <= this.sent.lastId && (this.sent.iconsAheadLeft--, this.sent.iconsAheadMs = performance.now() - this.sent.atMs))
      }
      addLongTask(KK, wK) {
        this.stallMs += Math.max(wK - Math.max(KK, this.askedMs), 0)
      }
      report(KK) {
        var wK;
        let {
          worker: iK,
          workerStartMs: pK
        } = KK;
        null === (wK = VK) || void 0 === wK || wK.takeRecords().forEach(rK);
        const aK = performance.now(),
          XK = {
            waitedMs: aK - this.askedMs,
            hiddenMs: this.hidden.totals(aK).hiddenMs,
            workerStartMs: pK,
            ...this.sentNumbers(aK),
            stallMs: null === VK ? AK : this.stallMs
          };
        vK();
        const QK = {
          worker: iK
        };
        for (const [AK, VK] of Object.entries(XK)) QK[AK] = String(Math.round(VK));
        return QK
      }
      sentNumbers(KK) {
        if (null === this.sent) return {
          sentAfterMs: AK,
          iconsAhead: AK,
          iconsAheadMs: AK,
          iconsDrawn: AK,
          otherPictures: AK
        };
        const {
          atMs: wK,
          iconsAhead: iK,
          iconsAheadLeft: pK,
          iconsAheadMs: aK,
          iconsDrawn: XK,
          otherPictures: VK
        } = this.sent;
        return {
          sentAfterMs: wK - this.askedMs,
          iconsAhead: iK,
          iconsAheadMs: pK > 0 ? KK - wK : aK,
          iconsDrawn: XK,
          otherPictures: VK
        }
      }
      end() {
        XK.delete(this), 0 === XK.size && vK()
      }
    }
  },
  42069: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    const pK = {
      wait: function(KK) {
        return new Promise((wK => {
          setTimeout(wK, KK)
        }))
      },
      stallMs: 2e4
    };
    class aK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pK;
        this.url = KK, this.options = wK, this.timing = iK, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = KK
      }
      ready() {
        if (null === this.fetched) {
          const KK = new AbortController;
          this.fetchAbort = KK, this.fetched = this.fetchWithRetries(KK.signal).then((wK => (this.fetchAbort === KK && (this.fetchAbort = null), wK)))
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
      async fetchWithRetries(KK) {
        for (let wK = 0;; wK++) {
          const iK = new URL(this.url);
          if (wK > 0 && iK.searchParams.set("cache-bust", `${Date.now()}-${wK}`), await this.fetchWhole(iK, KK)) return this.scriptUrl = iK, !0;
          if (wK >= 3 || KK.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** wK), KK.aborted) return !1
        }
      }
      async fetchWhole(KK, wK) {
        const iK = new AbortController;
        let pK;
        const aK = () => {
            clearTimeout(pK), pK = setTimeout((() => {
              iK.abort()
            }), this.timing.stallMs)
          },
          AK = () => {
            iK.abort()
          };
        wK.addEventListener("abort", AK, {
          once: !0
        }), aK();
        try {
          var XK;
          const wK = await fetch(KK, {
            signal: iK.signal
          });
          if (!wK.ok) return !1;
          const pK = null === (XK = wK.body) || void 0 === XK ? void 0 : XK.getReader();
          if (!pK) return !1;
          for (;;) {
            const {
              done: KK
            } = await pK.read();
            if (KK) return !0;
            aK()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(pK), wK.removeEventListener("abort", AK)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
export const id = 314;
export const ids = [314];
export const modules = {
  45086: (DD, ED, aD) => {
    function cD(DD) {
      return `hidden ${DD.changes} changes, ${Math.round(DD.hiddenMs)} ms`
    }
    aD.d(ED, {
      e: () => mD,
      f: () => cD
    });
    class mD {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(DD) {
        this.changes++, document.hidden ? this.hiddenSinceMs = DD : this.hiddenSinceMs >= 0 && (this.hiddenMs += DD - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(DD) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? DD - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  45091: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => CD,
      e: () => SD,
      f: () => ID,
      h: () => uD,
      i: () => nD,
      k: () => sD,
      m: () => vD
    });
    var cD = aD(2381),
      mD = aD(28);
    const kD = {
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

    function TD() {
      return (0, cD.n)("frame")
    }

    function vD(DD, ED) {
      if (!TD()) return ED();
      const aD = performance.now();
      try {
        return ED()
      } finally {
        const ED = performance.now() - aD;
        kD[DD] += ED, kD.maxMs = Math.max(kD.maxMs, ED)
      }
    }

    function nD(DD) {
      TD() && (DD ? kD.modelPageDraws++ : kD.pageDraws++)
    }

    function sD() {
      TD() && kD.workerDraws++
    }

    function ID() {
      TD() && kD.workerAskedMs < 0 && (kD.workerAskedMs = performance.now())
    }

    function uD() {
      TD() && kD.workerStartedMs < 0 && (kD.workerStartedMs = performance.now())
    }
    let yD = null;

    function SD() {
      return yD
    }

    function CD() {
      return {
        ...kD
      }
    }
    mD.l.subscribe("gameJoined", (() => {
      TD() && (kD.maxMs = 0, yD = {
        atJoin: CD(),
        joinedMs: performance.now()
      })
    }))
  },
  45077: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => hD,
      d: () => YD,
      e: () => JD,
      h: () => qD,
      i: () => lD,
      j: () => HD,
      l: () => QD,
      p: () => BD
    });
    var cD = aD(785),
      mD = aD(104);
    const kD = new(aD(42366).b)(new URL(aD.p + aD.u(2), aD.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var TD = aD(45080),
      vD = aD(1144),
      nD = aD(3190),
      sD = aD(45089),
      ID = aD(45091);
    const uD = 1e4,
      yD = 3e4,
      SD = 2e3,
      CD = 1e4;
    let FD = null,
      jD = null,
      VD = null,
      eD = 0,
      bD = !1,
      WD = 0,
      wD = null,
      MD = -1;
    const AD = new Map;
    let PD = null;
    const ND = new Map,
      GD = new Map,
      tD = new Map,
      KD = new Map;

    function HD(DD) {
      const ED = new Promise(((ED, aD) => {
        const cD = new Image;
        cD.crossOrigin = "anonymous", cD.fetchPriority = "high", cD.onload = () => {
          ED(cD)
        }, cD.onerror = () => {
          aD(new Error(`A block icon's texture did not load: ${DD.slice(0,100)}`))
        }, cD.src = DD
      }));
      return (0, nD.e)(ED)
    }

    function QD(DD) {
      let ED = KD.get(DD);
      if (void 0 === ED) {
        ED = (0, vD.l)(HD(DD), CD, "the block atlas sheet timed out"), KD.set(DD, ED);
        const aD = () => {
          KD.delete(DD)
        };
        ED.then(aD, aD)
      }
      return ED
    }

    function rD(DD) {
      var ED, aD;
      bD || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${DD}`), bD = !0, null === (ED = FD) || void 0 === ED || ED.terminate(), FD = null, jD = null, ND.clear(), tD.clear(), GD.clear();
      for (const {
          answer: cD
        }
        of AD.values()) cD(null);
      AD.clear(), null === (aD = PD) || void 0 === aD || aD()
    }

    function qD() {
      return null !== jD
    }

    function BD() {
      return (0, ID.f)(), VD ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === cD.b.ios_icon_worker_v1 && (0, mD.isWebKit)()) return;
        const DD = performance.now();
        wD = DD;
        try {
          FD = await async function() {
            return await kD.ready(), kD.start()
          }()
        } catch (sD) {
          return void rD(`did not start (${String(sD)})`)
        }
        let ED = () => {};
        const aD = new Promise((DD => {
          ED = DD
        }));
        FD.onmessage = aD => {
          let {
            data: cD
          } = aD;
          if ("started" === cD.type) jD = FD, MD = performance.now() - DD, (0, ID.h)(), ED();
          else if ("failed" === cD.type) rD(`failed a draw (${cD.message})`);
          else {
            var mD;
            const DD = AD.get(cD.id);
            DD && (DD.icon && ((0, TD.g)(cD.id), (0, ID.k)()), DD.answer(cD), AD.delete(cD.id)), null === (mD = PD) || void 0 === mD || mD()
          }
        }, FD.onerror = DD => {
          DD.preventDefault(), rD(`stopped (${DD.message||"its script did not load or run"})`), ED()
        };
        const nD = `did not start in ${yD/1e3} s`;
        await (0, vD.l)(aD, yD, nD).catch((() => {
          rD(nD)
        }))
      }(), VD
    }

    function JD() {
      return bD ? {
        worker: "stopped",
        workerStartMs: MD
      } : null !== jD ? {
        worker: "started",
        workerStartMs: MD
      } : null !== wD ? {
        worker: "starting",
        workerStartMs: performance.now() - wD
      } : {
        worker: "none",
        workerStartMs: MD
      }
    }

    function RD() {
      if (null !== PD || 0 === AD.size) return;
      const DD = new Promise((DD => {
          PD = DD
        })),
        ED = `did not answer in ${uD/1e3} s`;
      (0, vD.l)(DD, uD, ED).then((() => {
        PD = null, RD()
      }), (() => {
        PD = null, rD(ED)
      }))
    }

    function XD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      DD.postMessage(ED, aD)
    }

    function oD(DD, ED, aD) {
      let cD = DD.get(ED);
      return void 0 === cD && (cD = aD(), cD.catch((() => {
        DD.get(ED) === cD && DD.delete(ED)
      })), DD.set(ED, cD)), cD
    }
    async function LD(DD, ED, aD) {
      try {
        const cD = await createImageBitmap(ED);
        XD(DD, aD(cD), [cD])
      } catch (cD) {
        rD(`could not take an image (${String(cD)})`)
      }
    }

    function xD(DD, ED) {
      const aD = (0, sD.c)(ED);
      return oD(ND, aD, (async () => {
        if ("string" !== typeof ED) try {
          return void await
          function(DD, ED) {
            let {
              sheetUrl: aD,
              key: cD,
              top: mD,
              size: kD
            } = ED, TD = tD.get(aD);
            if (void 0 === TD) {
              const ED = [];
              TD = {
                cells: ED,
                sent: iD(DD, aD, ED)
              }, tD.set(aD, TD)
            }
            return TD.cells.push({
              key: cD,
              top: mD,
              size: kD
            }), TD.sent
          }(DD, ED)
        } catch {}
        const cD = await HD("string" === typeof ED ? ED : ED.fileUrl);
        await LD(DD, cD, (DD => ({
          type: "texture",
          key: aD,
          bitmap: DD
        })))
      }))
    }
    async function iD(DD, ED, aD) {
      try {
        const cD = await createImageBitmap(await QD(ED));
        XD(DD, {
          type: "sheet",
          bitmap: cD,
          cells: aD
        }, [cD])
      } finally {
        tD.delete(ED)
      }
    }
    async function zD(DD, ED) {
      BD();
      const aD = jD;
      if (null === aD) return null;
      if (await DD(aD), jD !== aD) return null;
      const cD = await fD(aD, ED);
      return "drawn" === (null === cD || void 0 === cD ? void 0 : cD.type) ? cD.url : null
    }

    function fD(DD, ED, aD) {
      const cD = ++WD;
      return new Promise((mD => {
        const kD = ED(cD);
        AD.set(cD, {
          icon: "draw" === kD.type || "drawModel" === kD.type,
          answer: mD
        }), XD(DD, kD, aD), RD()
      }))
    }
    async function lD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const mD = BD();
      if (bD) return "no_worker";
      if (eD > 0) return "late";
      let kD = !1;
      const nD = (async () => {
        var vD;
        if (null === jD && await mD, null === jD || kD) return "no_worker";
        const nD = DD.slice();
        if ((0, TD.h)(), null !== cD) {
          const DD = [...AD.values()].filter((DD => {
            let {
              icon: ED
            } = DD;
            return ED
          })).length;
          cD.markSent(WD, DD, AD.size - DD)
        }
        const sD = await fD(jD, (DD => ({
          type: "levels",
          id: DD,
          png: nD,
          flipY: ED,
          bleed: aD
        })), [nD.buffer]);
        return "levels" !== (null === sD || void 0 === sD ? void 0 : sD.type) ? "no_worker" : null !== (vD = sD.image) && void 0 !== vD ? vD : "unread"
      })();
      try {
        return await (0, vD.l)(nD, SD, `no levels in ${SD/1e3} s`)
      } catch (sD) {
        if (!(sD instanceof vD.f)) throw null === cD || void 0 === cD || cD.markUnsent(), sD;
        kD = !0, eD++;
        const DD = () => {
          eD--
        };
        return nD.then(DD, DD), "late"
      }
    }

    function hD(DD, ED, aD) {
      return zD((ED => Promise.all([DD.top, DD.left, DD.right].map((DD => xD(ED, DD))))), (cD => {
        const {
          top: mD,
          left: kD,
          right: TD,
          itemType: vD
        } = DD;
        return {
          type: "draw",
          id: cD,
          top: (0, sD.c)(mD),
          left: (0, sD.c)(kD),
          right: (0, sD.c)(TD),
          itemType: vD,
          size: ED,
          outlineWidth: aD
        }
      }))
    }

    function YD(DD, ED, aD, cD) {
      return zD((aD => function(DD, ED, aD) {
        return oD(GD, ED, (async () => {
          const {
            texture: cD,
            ...mD
          } = await aD();
          await LD(DD, await HD(cD), (DD => ({
            type: "model",
            name: ED,
            bitmap: DD,
            geometry: mD
          })))
        }))
      }(aD, DD, ED)), (ED => ({
        type: "drawModel",
        id: ED,
        name: DD,
        size: aD,
        outlineWidth: cD
      })))
    }
  },
  45080: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => SD,
      g: () => ID,
      h: () => uD
    });
    var cD = aD(1734),
      mD = aD(45086);
    const kD = -1,
      TD = new Set;
    let vD = null;

    function nD(DD) {
      let {
        startTime: ED,
        duration: aD
      } = DD;
      for (const cD of TD) cD.addLongTask(ED, ED + aD)
    }

    function sD() {
      for (const DD of TD) DD.noteVisibility()
    }

    function ID(DD) {
      for (const ED of TD) ED.addIconAnswered(DD)
    }

    function uD() {
      for (const DD of TD) DD.addPictureSent()
    }

    function yD() {
      var DD;
      TD.clear(), document.removeEventListener("visibilitychange", sD), null === (DD = vD) || void 0 === DD || DD.disconnect(), vD = null
    }
    class SD {
      constructor() {
        this.hidden = new mD.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === TD.size && (document.addEventListener("visibilitychange", sD), vD = (0, cD.g)("longtask", nD)), TD.add(this)
      }
      markSent(DD, ED, aD) {
        this.sent = {
          atMs: performance.now(),
          lastId: DD,
          iconsAhead: ED,
          iconsAheadLeft: ED,
          iconsAheadMs: kD,
          iconsDrawn: 0,
          otherPictures: aD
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
      addIconAnswered(DD) {
        null !== this.sent && (this.sent.iconsDrawn++, DD <= this.sent.lastId && (this.sent.iconsAheadLeft--, this.sent.iconsAheadMs = performance.now() - this.sent.atMs))
      }
      addLongTask(DD, ED) {
        this.stallMs += Math.max(ED - Math.max(DD, this.askedMs), 0)
      }
      report(DD) {
        var ED;
        let {
          worker: aD,
          workerStartMs: cD
        } = DD;
        null === (ED = vD) || void 0 === ED || ED.takeRecords().forEach(nD);
        const mD = performance.now(),
          TD = {
            waitedMs: mD - this.askedMs,
            hiddenMs: this.hidden.totals(mD).hiddenMs,
            workerStartMs: cD,
            ...this.sentNumbers(mD),
            stallMs: null === vD ? kD : this.stallMs
          };
        yD();
        const sD = {
          worker: aD
        };
        for (const [kD, vD] of Object.entries(TD)) sD[kD] = String(Math.round(vD));
        return sD
      }
      sentNumbers(DD) {
        if (null === this.sent) return {
          sentAfterMs: kD,
          iconsAhead: kD,
          iconsAheadMs: kD,
          iconsDrawn: kD,
          otherPictures: kD
        };
        const {
          atMs: ED,
          iconsAhead: aD,
          iconsAheadLeft: cD,
          iconsAheadMs: mD,
          iconsDrawn: TD,
          otherPictures: vD
        } = this.sent;
        return {
          sentAfterMs: ED - this.askedMs,
          iconsAhead: aD,
          iconsAheadMs: cD > 0 ? DD - ED : mD,
          iconsDrawn: TD,
          otherPictures: vD
        }
      }
      end() {
        TD.delete(this), 0 === TD.size && yD()
      }
    }
  },
  42366: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD
    });
    const cD = {
      wait: function(DD) {
        return new Promise((ED => {
          setTimeout(ED, DD)
        }))
      },
      stallMs: 2e4
    };
    class mD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cD;
        this.url = DD, this.options = ED, this.timing = aD, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = DD
      }
      ready() {
        if (null === this.fetched) {
          const DD = new AbortController;
          this.fetchAbort = DD, this.fetched = this.fetchWithRetries(DD.signal).then((ED => (this.fetchAbort === DD && (this.fetchAbort = null), ED)))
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
      async fetchWithRetries(DD) {
        for (let ED = 0;; ED++) {
          const aD = new URL(this.url);
          if (ED > 0 && aD.searchParams.set("cache-bust", `${Date.now()}-${ED}`), await this.fetchWhole(aD, DD)) return this.scriptUrl = aD, !0;
          if (ED >= 3 || DD.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ED), DD.aborted) return !1
        }
      }
      async fetchWhole(DD, ED) {
        const aD = new AbortController;
        let cD;
        const mD = () => {
            clearTimeout(cD), cD = setTimeout((() => {
              aD.abort()
            }), this.timing.stallMs)
          },
          kD = () => {
            aD.abort()
          };
        ED.addEventListener("abort", kD, {
          once: !0
        }), mD();
        try {
          var TD;
          const ED = await fetch(DD, {
            signal: aD.signal
          });
          if (!ED.ok) return !1;
          const cD = null === (TD = ED.body) || void 0 === TD ? void 0 : TD.getReader();
          if (!cD) return !1;
          for (;;) {
            const {
              done: DD
            } = await cD.read();
            if (DD) return !0;
            mD()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(cD), ED.removeEventListener("abort", kD)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var mm = __webpack_require__.u,
        xm = __webpack_require__.e,
        Qm = {},
        am = {};
      __webpack_require__.u = function(xm) {
        return mm(xm) + (Qm.hasOwnProperty(xm) ? "?" + Qm[xm] : "")
      }, __webpack_require__.e = function(Xm) {
        return xm(Xm).catch((function(xm) {
          var Om = am.hasOwnProperty(Xm) ? am[Xm] : 4;
          if (Om < 1) {
            var nm = mm(Xm);
            if (xm.message = "Loading chunk " + Xm + " failed after 4 retries.\n(" + nm + ")", xm.request = nm, Qm[Xm] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete am[Xm]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === xm.code) {
              var gm = __webpack_require__.miniCssF(Xm);
              xm.message = xm.message.replace("Loading chunk", "Loading CSS chunk").replace(nm, gm), xm.request = gm, "function" === typeof reportError ? reportError(xm) : console.error(xm);
              var Ym = [];
              return __webpack_require__.f.j(Xm, Ym), Promise.all(Ym)
            }
            throw xm
          }
          return new Promise((function(mm) {
            var xm = 4 - Om + 1;
            setTimeout((function() {
              var xm = "cache-bust=" + Date.now();
              Qm[Xm] = xm, am[Xm] = Om - 1, mm(__webpack_require__.e(Xm))
            }), function(mm) {
              return 500 * Math.pow(2, mm)
            }(xm))
          }))
        }))
      }
    }
  })();
  const mm = {
      draw(mm, xm, Qm, am) {
        const Xm = new OffscreenCanvas(Qm, am),
          Om = Xm.getContext("2d", {
            willReadFrequently: !0
          });
        return Om ? (Om.drawImage(mm, xm.x, 0, xm.width, mm.height, 0, 0, Qm, am), {
          pixels: Om.getImageData(0, 0, Qm, am).data,
          encode: async () => {
            const mm = await Xm.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((xm, Qm) => {
              const am = new FileReader;
              am.onload = () => {
                xm(am.result)
              }, am.onerror = () => {
                var mm;
                Qm(null !== (mm = am.error) && void 0 !== mm ? mm : new Error("the picture did not encode"))
              }, am.readAsDataURL(mm)
            }))
          }
        }) : null
      }
    },
    xm = globalThis.WorkerGlobalScope;
  void 0 !== xm && globalThis instanceof xm && function(mm, xm) {
    let Qm = Promise.resolve();
    mm.onmessage = am => {
      let {
        data: Xm
      } = am;
      Qm = Qm.then((async () => {
        const {
          id: Qm,
          bitmap: am,
          crop: Om,
          width: nm,
          height: gm
        } = Xm;
        try {
          const Xm = xm.draw(am, Om, nm, gm),
            Ym = null !== Xm && function(mm) {
              for (let xm = 3; xm < mm.length; xm += 4)
                if (0 !== mm[xm]) return !0;
              return !1
            }(Xm.pixels) ? await Xm.encode() : null;
          mm.postMessage({
            type: "pictured",
            id: Qm,
            url: Ym
          })
        } catch (Ym) {
          mm.postMessage({
            type: "failed",
            message: String(Ym)
          })
        } finally {
          am.close()
        }
      }))
    }, mm.postMessage({
      type: "started"
    })
  }(globalThis, mm)
})();
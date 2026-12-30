(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var mm = __webpack_require__.u,
        Hm = __webpack_require__.e,
        Um = {},
        dm = {};
      __webpack_require__.u = function(Hm) {
        return mm(Hm) + (Um.hasOwnProperty(Hm) ? "?" + Um[Hm] : "")
      }, __webpack_require__.e = function(xm) {
        return Hm(xm).catch((function(Hm) {
          var Am = dm.hasOwnProperty(xm) ? dm[xm] : 4;
          if (Am < 1) {
            var Dm = mm(xm);
            if (Hm.message = "Loading chunk " + xm + " failed after 4 retries.\n(" + Dm + ")", Hm.request = Dm, Um[xm] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete dm[xm]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Hm.code) {
              var Bm = __webpack_require__.miniCssF(xm);
              Hm.message = Hm.message.replace("Loading chunk", "Loading CSS chunk").replace(Dm, Bm), Hm.request = Bm, "function" === typeof reportError ? reportError(Hm) : console.error(Hm);
              var Pm = [];
              return __webpack_require__.f.j(xm, Pm), Promise.all(Pm)
            }
            throw Hm
          }
          return new Promise((function(mm) {
            var Hm = 4 - Am + 1;
            setTimeout((function() {
              var Hm = "cache-bust=" + Date.now();
              Um[xm] = Hm, dm[xm] = Am - 1, mm(__webpack_require__.e(xm))
            }), function(mm) {
              return 500 * Math.pow(2, mm)
            }(Hm))
          }))
        }))
      }
    }
  })();
  const mm = {
      draw(mm, Hm, Um, dm) {
        const xm = new OffscreenCanvas(Um, dm),
          Am = xm.getContext("2d", {
            willReadFrequently: !0
          });
        return Am ? (Am.drawImage(mm, Hm.x, 0, Hm.width, mm.height, 0, 0, Um, dm), {
          pixels: Am.getImageData(0, 0, Um, dm).data,
          encode: async () => {
            const mm = await xm.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Hm, Um) => {
              const dm = new FileReader;
              dm.onload = () => {
                Hm(dm.result)
              }, dm.onerror = () => {
                var mm;
                Um(null !== (mm = dm.error) && void 0 !== mm ? mm : new Error("the picture did not encode"))
              }, dm.readAsDataURL(mm)
            }))
          }
        }) : null
      }
    },
    Hm = globalThis.WorkerGlobalScope;
  void 0 !== Hm && globalThis instanceof Hm && function(mm, Hm) {
    let Um = Promise.resolve();
    mm.onmessage = dm => {
      let {
        data: xm
      } = dm;
      Um = Um.then((async () => {
        const {
          id: Um,
          bitmap: dm,
          crop: Am,
          width: Dm,
          height: Bm
        } = xm;
        try {
          const xm = Hm.draw(dm, Am, Dm, Bm),
            Pm = null !== xm && function(mm) {
              for (let Hm = 3; Hm < mm.length; Hm += 4)
                if (0 !== mm[Hm]) return !0;
              return !1
            }(xm.pixels) ? await xm.encode() : null;
          mm.postMessage({
            type: "pictured",
            id: Um,
            url: Pm
          })
        } catch (Pm) {
          mm.postMessage({
            type: "failed",
            message: String(Pm)
          })
        } finally {
          dm.close()
        }
      }))
    }, mm.postMessage({
      type: "started"
    })
  }(globalThis, mm)
})();
(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var hh = __webpack_require__.u,
        bh = __webpack_require__.e,
        Bh = {},
        xh = {};
      __webpack_require__.u = function(bh) {
        return hh(bh) + (Bh.hasOwnProperty(bh) ? "?" + Bh[bh] : "")
      }, __webpack_require__.e = function(Vh) {
        return bh(Vh).catch((function(bh) {
          var kh = xh.hasOwnProperty(Vh) ? xh[Vh] : 4;
          if (kh < 1) {
            var Oh = hh(Vh);
            if (bh.message = "Loading chunk " + Vh + " failed after 4 retries.\n(" + Oh + ")", bh.request = Oh, Bh[Vh] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete xh[Vh]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === bh.code) {
              var vh = __webpack_require__.miniCssF(Vh);
              bh.message = bh.message.replace("Loading chunk", "Loading CSS chunk").replace(Oh, vh), bh.request = vh, "function" === typeof reportError ? reportError(bh) : console.error(bh);
              var Zh = [];
              return __webpack_require__.f.j(Vh, Zh), Promise.all(Zh)
            }
            throw bh
          }
          return new Promise((function(hh) {
            var bh = 4 - kh + 1;
            setTimeout((function() {
              var bh = "cache-bust=" + Date.now();
              Bh[Vh] = bh, xh[Vh] = kh - 1, hh(__webpack_require__.e(Vh))
            }), function(hh) {
              return 500 * Math.pow(2, hh)
            }(bh))
          }))
        }))
      }
    }
  })();
  const hh = {
      draw(hh, bh, Bh, xh) {
        const Vh = new OffscreenCanvas(Bh, xh),
          kh = Vh.getContext("2d", {
            willReadFrequently: !0
          });
        return kh ? (kh.drawImage(hh, bh.x, 0, bh.width, hh.height, 0, 0, Bh, xh), {
          pixels: kh.getImageData(0, 0, Bh, xh).data,
          encode: async () => {
            const hh = await Vh.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((bh, Bh) => {
              const xh = new FileReader;
              xh.onload = () => {
                bh(xh.result)
              }, xh.onerror = () => {
                var hh;
                Bh(null !== (hh = xh.error) && void 0 !== hh ? hh : new Error("the picture did not encode"))
              }, xh.readAsDataURL(hh)
            }))
          }
        }) : null
      }
    },
    bh = globalThis.WorkerGlobalScope;
  void 0 !== bh && globalThis instanceof bh && function(hh, bh) {
    let Bh = Promise.resolve();
    hh.onmessage = xh => {
      let {
        data: Vh
      } = xh;
      Bh = Bh.then((async () => {
        const {
          id: Bh,
          bitmap: xh,
          crop: kh,
          width: Oh,
          height: vh
        } = Vh;
        try {
          const Vh = bh.draw(xh, kh, Oh, vh),
            Zh = null !== Vh && function(hh) {
              for (let bh = 3; bh < hh.length; bh += 4)
                if (0 !== hh[bh]) return !0;
              return !1
            }(Vh.pixels) ? await Vh.encode() : null;
          hh.postMessage({
            type: "pictured",
            id: Bh,
            url: Zh
          })
        } catch (Zh) {
          hh.postMessage({
            type: "failed",
            message: String(Zh)
          })
        } finally {
          xh.close()
        }
      }))
    }, hh.postMessage({
      type: "started"
    })
  }(globalThis, hh)
})();
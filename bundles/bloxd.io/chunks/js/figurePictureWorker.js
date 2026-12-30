(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ww = __webpack_require__.u,
        dw = __webpack_require__.e,
        xw = {},
        sw = {};
      __webpack_require__.u = function(dw) {
        return ww(dw) + (xw.hasOwnProperty(dw) ? "?" + xw[dw] : "")
      }, __webpack_require__.e = function(Kw) {
        return dw(Kw).catch((function(dw) {
          var ow = sw.hasOwnProperty(Kw) ? sw[Kw] : 4;
          if (ow < 1) {
            var vw = ww(Kw);
            if (dw.message = "Loading chunk " + Kw + " failed after 4 retries.\n(" + vw + ")", dw.request = vw, xw[Kw] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete sw[Kw]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === dw.code) {
              var Ow = __webpack_require__.miniCssF(Kw);
              dw.message = dw.message.replace("Loading chunk", "Loading CSS chunk").replace(vw, Ow), dw.request = Ow, "function" === typeof reportError ? reportError(dw) : console.error(dw);
              var Ww = [];
              return __webpack_require__.f.j(Kw, Ww), Promise.all(Ww)
            }
            throw dw
          }
          return new Promise((function(ww) {
            var dw = 4 - ow + 1;
            setTimeout((function() {
              var dw = "cache-bust=" + Date.now();
              xw[Kw] = dw, sw[Kw] = ow - 1, ww(__webpack_require__.e(Kw))
            }), function(ww) {
              return 500 * Math.pow(2, ww)
            }(dw))
          }))
        }))
      }
    }
  })();
  const ww = {
      draw(ww, dw, xw, sw) {
        const Kw = new OffscreenCanvas(xw, sw),
          ow = Kw.getContext("2d", {
            willReadFrequently: !0
          });
        return ow ? (ow.drawImage(ww, dw.x, 0, dw.width, ww.height, 0, 0, xw, sw), {
          pixels: ow.getImageData(0, 0, xw, sw).data,
          encode: async () => {
            const ww = await Kw.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((dw, xw) => {
              const sw = new FileReader;
              sw.onload = () => {
                dw(sw.result)
              }, sw.onerror = () => {
                var ww;
                xw(null !== (ww = sw.error) && void 0 !== ww ? ww : new Error("the picture did not encode"))
              }, sw.readAsDataURL(ww)
            }))
          }
        }) : null
      }
    },
    dw = globalThis.WorkerGlobalScope;
  void 0 !== dw && globalThis instanceof dw && function(ww, dw) {
    let xw = Promise.resolve();
    ww.onmessage = sw => {
      let {
        data: Kw
      } = sw;
      xw = xw.then((async () => {
        const {
          id: xw,
          bitmap: sw,
          crop: ow,
          width: vw,
          height: Ow
        } = Kw;
        try {
          const Kw = dw.draw(sw, ow, vw, Ow),
            Ww = null !== Kw && function(ww) {
              for (let dw = 3; dw < ww.length; dw += 4)
                if (0 !== ww[dw]) return !0;
              return !1
            }(Kw.pixels) ? await Kw.encode() : null;
          ww.postMessage({
            type: "pictured",
            id: xw,
            url: Ww
          })
        } catch (Ww) {
          ww.postMessage({
            type: "failed",
            message: String(Ww)
          })
        } finally {
          sw.close()
        }
      }))
    }, ww.postMessage({
      type: "started"
    })
  }(globalThis, ww)
})();
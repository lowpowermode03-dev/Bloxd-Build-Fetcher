(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var KK = __webpack_require__.u,
        wK = __webpack_require__.e,
        iK = {},
        pK = {};
      __webpack_require__.u = function(wK) {
        return KK(wK) + (iK.hasOwnProperty(wK) ? "?" + iK[wK] : "")
      }, __webpack_require__.e = function(aK) {
        return wK(aK).catch((function(wK) {
          var AK = pK.hasOwnProperty(aK) ? pK[aK] : 4;
          if (AK < 1) {
            var XK = KK(aK);
            if (wK.message = "Loading chunk " + aK + " failed after 4 retries.\n(" + XK + ")", wK.request = XK, iK[aK] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete pK[aK]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === wK.code) {
              var VK = __webpack_require__.miniCssF(aK);
              wK.message = wK.message.replace("Loading chunk", "Loading CSS chunk").replace(XK, VK), wK.request = VK, "function" === typeof reportError ? reportError(wK) : console.error(wK);
              var rK = [];
              return __webpack_require__.f.j(aK, rK), Promise.all(rK)
            }
            throw wK
          }
          return new Promise((function(KK) {
            var wK = 4 - AK + 1;
            setTimeout((function() {
              var wK = "cache-bust=" + Date.now();
              iK[aK] = wK, pK[aK] = AK - 1, KK(__webpack_require__.e(aK))
            }), function(KK) {
              return 500 * Math.pow(2, KK)
            }(wK))
          }))
        }))
      }
    }
  })();
  const KK = {
      draw(KK, wK, iK, pK) {
        const aK = new OffscreenCanvas(iK, pK),
          AK = aK.getContext("2d", {
            willReadFrequently: !0
          });
        return AK ? (AK.drawImage(KK, wK.x, 0, wK.width, KK.height, 0, 0, iK, pK), {
          pixels: AK.getImageData(0, 0, iK, pK).data,
          encode: async () => {
            const KK = await aK.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((wK, iK) => {
              const pK = new FileReader;
              pK.onload = () => {
                wK(pK.result)
              }, pK.onerror = () => {
                var KK;
                iK(null !== (KK = pK.error) && void 0 !== KK ? KK : new Error("the picture did not encode"))
              }, pK.readAsDataURL(KK)
            }))
          }
        }) : null
      }
    },
    wK = globalThis.WorkerGlobalScope;
  void 0 !== wK && globalThis instanceof wK && function(KK, wK) {
    let iK = Promise.resolve();
    KK.onmessage = pK => {
      let {
        data: aK
      } = pK;
      iK = iK.then((async () => {
        const {
          id: iK,
          bitmap: pK,
          crop: AK,
          width: XK,
          height: VK
        } = aK;
        try {
          const aK = wK.draw(pK, AK, XK, VK),
            rK = null !== aK && function(KK) {
              for (let wK = 3; wK < KK.length; wK += 4)
                if (0 !== KK[wK]) return !0;
              return !1
            }(aK.pixels) ? await aK.encode() : null;
          KK.postMessage({
            type: "pictured",
            id: iK,
            url: rK
          })
        } catch (rK) {
          KK.postMessage({
            type: "failed",
            message: String(rK)
          })
        } finally {
          pK.close()
        }
      }))
    }, KK.postMessage({
      type: "started"
    })
  }(globalThis, KK)
})();
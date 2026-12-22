(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var II = __webpack_require__.u,
        LI = __webpack_require__.e,
        eI = {},
        AI = {};
      __webpack_require__.u = function(LI) {
        return II(LI) + (eI.hasOwnProperty(LI) ? "?" + eI[LI] : "")
      }, __webpack_require__.e = function(XI) {
        return LI(XI).catch((function(LI) {
          var aI = AI.hasOwnProperty(XI) ? AI[XI] : 4;
          if (aI < 1) {
            var KI = II(XI);
            if (LI.message = "Loading chunk " + XI + " failed after 4 retries.\n(" + KI + ")", LI.request = KI, eI[XI] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete AI[XI]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === LI.code) {
              var SI = __webpack_require__.miniCssF(XI);
              LI.message = LI.message.replace("Loading chunk", "Loading CSS chunk").replace(KI, SI), LI.request = SI, "function" === typeof reportError ? reportError(LI) : console.error(LI);
              var fI = [];
              return __webpack_require__.f.j(XI, fI), Promise.all(fI)
            }
            throw LI
          }
          return new Promise((function(II) {
            var LI = 4 - aI + 1;
            setTimeout((function() {
              var LI = "cache-bust=" + Date.now();
              eI[XI] = LI, AI[XI] = aI - 1, II(__webpack_require__.e(XI))
            }), function(II) {
              return 500 * Math.pow(2, II)
            }(LI))
          }))
        }))
      }
    }
  })();
  const II = {
      draw(II, LI, eI, AI) {
        const XI = new OffscreenCanvas(eI, AI),
          aI = XI.getContext("2d", {
            willReadFrequently: !0
          });
        return aI ? (aI.drawImage(II, LI.x, 0, LI.width, II.height, 0, 0, eI, AI), {
          pixels: aI.getImageData(0, 0, eI, AI).data,
          encode: async () => {
            const II = await XI.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((LI, eI) => {
              const AI = new FileReader;
              AI.onload = () => {
                LI(AI.result)
              }, AI.onerror = () => {
                var II;
                eI(null !== (II = AI.error) && void 0 !== II ? II : new Error("the picture did not encode"))
              }, AI.readAsDataURL(II)
            }))
          }
        }) : null
      }
    },
    LI = globalThis.WorkerGlobalScope;
  void 0 !== LI && globalThis instanceof LI && function(II, LI) {
    let eI = Promise.resolve();
    II.onmessage = AI => {
      let {
        data: XI
      } = AI;
      eI = eI.then((async () => {
        const {
          id: eI,
          bitmap: AI,
          crop: aI,
          width: KI,
          height: SI
        } = XI;
        try {
          const XI = LI.draw(AI, aI, KI, SI),
            fI = null !== XI && function(II) {
              for (let LI = 3; LI < II.length; LI += 4)
                if (0 !== II[LI]) return !0;
              return !1
            }(XI.pixels) ? await XI.encode() : null;
          II.postMessage({
            type: "pictured",
            id: eI,
            url: fI
          })
        } catch (fI) {
          II.postMessage({
            type: "failed",
            message: String(fI)
          })
        } finally {
          AI.close()
        }
      }))
    }, II.postMessage({
      type: "started"
    })
  }(globalThis, II)
})();
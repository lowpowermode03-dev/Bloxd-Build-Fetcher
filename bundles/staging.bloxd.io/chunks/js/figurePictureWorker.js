(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var DD = __webpack_require__.u,
        ED = __webpack_require__.e,
        aD = {},
        cD = {};
      __webpack_require__.u = function(ED) {
        return DD(ED) + (aD.hasOwnProperty(ED) ? "?" + aD[ED] : "")
      }, __webpack_require__.e = function(mD) {
        return ED(mD).catch((function(ED) {
          var kD = cD.hasOwnProperty(mD) ? cD[mD] : 4;
          if (kD < 1) {
            var TD = DD(mD);
            if (ED.message = "Loading chunk " + mD + " failed after 4 retries.\n(" + TD + ")", ED.request = TD, aD[mD] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete cD[mD]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ED.code) {
              var vD = __webpack_require__.miniCssF(mD);
              ED.message = ED.message.replace("Loading chunk", "Loading CSS chunk").replace(TD, vD), ED.request = vD, "function" === typeof reportError ? reportError(ED) : console.error(ED);
              var nD = [];
              return __webpack_require__.f.j(mD, nD), Promise.all(nD)
            }
            throw ED
          }
          return new Promise((function(DD) {
            var ED = 4 - kD + 1;
            setTimeout((function() {
              var ED = "cache-bust=" + Date.now();
              aD[mD] = ED, cD[mD] = kD - 1, DD(__webpack_require__.e(mD))
            }), function(DD) {
              return 500 * Math.pow(2, DD)
            }(ED))
          }))
        }))
      }
    }
  })();
  const DD = {
      draw(DD, ED, aD, cD) {
        const mD = new OffscreenCanvas(aD, cD),
          kD = mD.getContext("2d", {
            willReadFrequently: !0
          });
        return kD ? (kD.drawImage(DD, ED.x, 0, ED.width, DD.height, 0, 0, aD, cD), {
          pixels: kD.getImageData(0, 0, aD, cD).data,
          encode: async () => {
            const DD = await mD.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((ED, aD) => {
              const cD = new FileReader;
              cD.onload = () => {
                ED(cD.result)
              }, cD.onerror = () => {
                var DD;
                aD(null !== (DD = cD.error) && void 0 !== DD ? DD : new Error("the picture did not encode"))
              }, cD.readAsDataURL(DD)
            }))
          }
        }) : null
      }
    },
    ED = globalThis.WorkerGlobalScope;
  void 0 !== ED && globalThis instanceof ED && function(DD, ED) {
    let aD = Promise.resolve();
    DD.onmessage = cD => {
      let {
        data: mD
      } = cD;
      aD = aD.then((async () => {
        const {
          id: aD,
          bitmap: cD,
          crop: kD,
          width: TD,
          height: vD
        } = mD;
        try {
          const mD = ED.draw(cD, kD, TD, vD),
            nD = null !== mD && function(DD) {
              for (let ED = 3; ED < DD.length; ED += 4)
                if (0 !== DD[ED]) return !0;
              return !1
            }(mD.pixels) ? await mD.encode() : null;
          DD.postMessage({
            type: "pictured",
            id: aD,
            url: nD
          })
        } catch (nD) {
          DD.postMessage({
            type: "failed",
            message: String(nD)
          })
        } finally {
          cD.close()
        }
      }))
    }, DD.postMessage({
      type: "started"
    })
  }(globalThis, DD)
})();
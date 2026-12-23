(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var VV = __webpack_require__.u,
        GV = __webpack_require__.e,
        FV = {},
        kV = {};
      __webpack_require__.u = function(GV) {
        return VV(GV) + (FV.hasOwnProperty(GV) ? "?" + FV[GV] : "")
      }, __webpack_require__.e = function(iV) {
        return GV(iV).catch((function(GV) {
          var lV = kV.hasOwnProperty(iV) ? kV[iV] : 4;
          if (lV < 1) {
            var fV = VV(iV);
            if (GV.message = "Loading chunk " + iV + " failed after 4 retries.\n(" + fV + ")", GV.request = fV, FV[iV] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kV[iV]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === GV.code) {
              var KV = __webpack_require__.miniCssF(iV);
              GV.message = GV.message.replace("Loading chunk", "Loading CSS chunk").replace(fV, KV), GV.request = KV, "function" === typeof reportError ? reportError(GV) : console.error(GV);
              var yV = [];
              return __webpack_require__.f.j(iV, yV), Promise.all(yV)
            }
            throw GV
          }
          return new Promise((function(VV) {
            var GV = 4 - lV + 1;
            setTimeout((function() {
              var GV = "cache-bust=" + Date.now();
              FV[iV] = GV, kV[iV] = lV - 1, VV(__webpack_require__.e(iV))
            }), function(VV) {
              return 500 * Math.pow(2, VV)
            }(GV))
          }))
        }))
      }
    }
  })();
  const VV = {
      draw(VV, GV, FV, kV) {
        const iV = new OffscreenCanvas(FV, kV),
          lV = iV.getContext("2d", {
            willReadFrequently: !0
          });
        return lV ? (lV.drawImage(VV, GV.x, 0, GV.width, VV.height, 0, 0, FV, kV), {
          pixels: lV.getImageData(0, 0, FV, kV).data,
          encode: async () => {
            const VV = await iV.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((GV, FV) => {
              const kV = new FileReader;
              kV.onload = () => {
                GV(kV.result)
              }, kV.onerror = () => {
                var VV;
                FV(null !== (VV = kV.error) && void 0 !== VV ? VV : new Error("the picture did not encode"))
              }, kV.readAsDataURL(VV)
            }))
          }
        }) : null
      }
    },
    GV = globalThis.WorkerGlobalScope;
  void 0 !== GV && globalThis instanceof GV && function(VV, GV) {
    let FV = Promise.resolve();
    VV.onmessage = kV => {
      let {
        data: iV
      } = kV;
      FV = FV.then((async () => {
        const {
          id: FV,
          bitmap: kV,
          crop: lV,
          width: fV,
          height: KV
        } = iV;
        try {
          const iV = GV.draw(kV, lV, fV, KV),
            yV = null !== iV && function(VV) {
              for (let GV = 3; GV < VV.length; GV += 4)
                if (0 !== VV[GV]) return !0;
              return !1
            }(iV.pixels) ? await iV.encode() : null;
          VV.postMessage({
            type: "pictured",
            id: FV,
            url: yV
          })
        } catch (yV) {
          VV.postMessage({
            type: "failed",
            message: String(yV)
          })
        } finally {
          kV.close()
        }
      }))
    }, VV.postMessage({
      type: "started"
    })
  }(globalThis, VV)
})();
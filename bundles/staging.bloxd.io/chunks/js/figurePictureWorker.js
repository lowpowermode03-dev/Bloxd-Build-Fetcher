(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ZZ = __webpack_require__.u,
        fZ = __webpack_require__.e,
        QZ = {},
        aZ = {};
      __webpack_require__.u = function(fZ) {
        return ZZ(fZ) + (QZ.hasOwnProperty(fZ) ? "?" + QZ[fZ] : "")
      }, __webpack_require__.e = function(sZ) {
        return fZ(sZ).catch((function(fZ) {
          var GZ = aZ.hasOwnProperty(sZ) ? aZ[sZ] : 4;
          if (GZ < 1) {
            var pZ = ZZ(sZ);
            if (fZ.message = "Loading chunk " + sZ + " failed after 4 retries.\n(" + pZ + ")", fZ.request = pZ, QZ[sZ] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete aZ[sZ]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === fZ.code) {
              var yZ = __webpack_require__.miniCssF(sZ);
              fZ.message = fZ.message.replace("Loading chunk", "Loading CSS chunk").replace(pZ, yZ), fZ.request = yZ, "function" === typeof reportError ? reportError(fZ) : console.error(fZ);
              var rZ = [];
              return __webpack_require__.f.j(sZ, rZ), Promise.all(rZ)
            }
            throw fZ
          }
          return new Promise((function(ZZ) {
            var fZ = 4 - GZ + 1;
            setTimeout((function() {
              var fZ = "cache-bust=" + Date.now();
              QZ[sZ] = fZ, aZ[sZ] = GZ - 1, ZZ(__webpack_require__.e(sZ))
            }), function(ZZ) {
              return 500 * Math.pow(2, ZZ)
            }(fZ))
          }))
        }))
      }
    }
  })();
  const ZZ = {
      draw(ZZ, fZ, QZ, aZ) {
        const sZ = new OffscreenCanvas(QZ, aZ),
          GZ = sZ.getContext("2d", {
            willReadFrequently: !0
          });
        return GZ ? (GZ.drawImage(ZZ, fZ.x, 0, fZ.width, ZZ.height, 0, 0, QZ, aZ), {
          pixels: GZ.getImageData(0, 0, QZ, aZ).data,
          encode: async () => {
            const ZZ = await sZ.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((fZ, QZ) => {
              const aZ = new FileReader;
              aZ.onload = () => {
                fZ(aZ.result)
              }, aZ.onerror = () => {
                var ZZ;
                QZ(null !== (ZZ = aZ.error) && void 0 !== ZZ ? ZZ : new Error("the picture did not encode"))
              }, aZ.readAsDataURL(ZZ)
            }))
          }
        }) : null
      }
    },
    fZ = globalThis.WorkerGlobalScope;
  void 0 !== fZ && globalThis instanceof fZ && function(ZZ, fZ) {
    let QZ = Promise.resolve();
    ZZ.onmessage = aZ => {
      let {
        data: sZ
      } = aZ;
      QZ = QZ.then((async () => {
        const {
          id: QZ,
          bitmap: aZ,
          crop: GZ,
          width: pZ,
          height: yZ
        } = sZ;
        try {
          const sZ = fZ.draw(aZ, GZ, pZ, yZ),
            rZ = null !== sZ && function(ZZ) {
              for (let fZ = 3; fZ < ZZ.length; fZ += 4)
                if (0 !== ZZ[fZ]) return !0;
              return !1
            }(sZ.pixels) ? await sZ.encode() : null;
          ZZ.postMessage({
            type: "pictured",
            id: QZ,
            url: rZ
          })
        } catch (rZ) {
          ZZ.postMessage({
            type: "failed",
            message: String(rZ)
          })
        } finally {
          aZ.close()
        }
      }))
    }, ZZ.postMessage({
      type: "started"
    })
  }(globalThis, ZZ)
})();
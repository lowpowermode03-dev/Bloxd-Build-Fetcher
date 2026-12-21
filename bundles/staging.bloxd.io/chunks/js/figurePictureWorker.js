(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var EE = __webpack_require__.u,
        mE = __webpack_require__.e,
        XE = {},
        uE = {};
      __webpack_require__.u = function(mE) {
        return EE(mE) + (XE.hasOwnProperty(mE) ? "?" + XE[mE] : "")
      }, __webpack_require__.e = function(OE) {
        return mE(OE).catch((function(mE) {
          var pE = uE.hasOwnProperty(OE) ? uE[OE] : 4;
          if (pE < 1) {
            var lE = EE(OE);
            if (mE.message = "Loading chunk " + OE + " failed after 4 retries.\n(" + lE + ")", mE.request = lE, XE[OE] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete uE[OE]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === mE.code) {
              var UE = __webpack_require__.miniCssF(OE);
              mE.message = mE.message.replace("Loading chunk", "Loading CSS chunk").replace(lE, UE), mE.request = UE, "function" === typeof reportError ? reportError(mE) : console.error(mE);
              var DE = [];
              return __webpack_require__.f.j(OE, DE), Promise.all(DE)
            }
            throw mE
          }
          return new Promise((function(EE) {
            var mE = 4 - pE + 1;
            setTimeout((function() {
              var mE = "cache-bust=" + Date.now();
              XE[OE] = mE, uE[OE] = pE - 1, EE(__webpack_require__.e(OE))
            }), function(EE) {
              return 500 * Math.pow(2, EE)
            }(mE))
          }))
        }))
      }
    }
  })();
  const EE = {
      draw(EE, mE, XE, uE) {
        const OE = new OffscreenCanvas(XE, uE),
          pE = OE.getContext("2d", {
            willReadFrequently: !0
          });
        return pE ? (pE.drawImage(EE, mE.x, 0, mE.width, EE.height, 0, 0, XE, uE), {
          pixels: pE.getImageData(0, 0, XE, uE).data,
          encode: async () => {
            const EE = await OE.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((mE, XE) => {
              const uE = new FileReader;
              uE.onload = () => {
                mE(uE.result)
              }, uE.onerror = () => {
                var EE;
                XE(null !== (EE = uE.error) && void 0 !== EE ? EE : new Error("the picture did not encode"))
              }, uE.readAsDataURL(EE)
            }))
          }
        }) : null
      }
    },
    mE = globalThis.WorkerGlobalScope;
  void 0 !== mE && globalThis instanceof mE && function(EE, mE) {
    let XE = Promise.resolve();
    EE.onmessage = uE => {
      let {
        data: OE
      } = uE;
      XE = XE.then((async () => {
        const {
          id: XE,
          bitmap: uE,
          crop: pE,
          width: lE,
          height: UE
        } = OE;
        try {
          const OE = mE.draw(uE, pE, lE, UE),
            DE = null !== OE && function(EE) {
              for (let mE = 3; mE < EE.length; mE += 4)
                if (0 !== EE[mE]) return !0;
              return !1
            }(OE.pixels) ? await OE.encode() : null;
          EE.postMessage({
            type: "pictured",
            id: XE,
            url: DE
          })
        } catch (DE) {
          EE.postMessage({
            type: "failed",
            message: String(DE)
          })
        } finally {
          uE.close()
        }
      }))
    }, EE.postMessage({
      type: "started"
    })
  }(globalThis, EE)
})();
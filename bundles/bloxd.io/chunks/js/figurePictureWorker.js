(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var FF = __webpack_require__.u,
        LF = __webpack_require__.e,
        yF = {},
        EF = {};
      __webpack_require__.u = function(LF) {
        return FF(LF) + (yF.hasOwnProperty(LF) ? "?" + yF[LF] : "")
      }, __webpack_require__.e = function(VF) {
        return LF(VF).catch((function(LF) {
          var UF = EF.hasOwnProperty(VF) ? EF[VF] : 4;
          if (UF < 1) {
            var ZF = FF(VF);
            if (LF.message = "Loading chunk " + VF + " failed after 4 retries.\n(" + ZF + ")", LF.request = ZF, yF[VF] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete EF[VF]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === LF.code) {
              var pF = __webpack_require__.miniCssF(VF);
              LF.message = LF.message.replace("Loading chunk", "Loading CSS chunk").replace(ZF, pF), LF.request = pF, "function" === typeof reportError ? reportError(LF) : console.error(LF);
              var uF = [];
              return __webpack_require__.f.j(VF, uF), Promise.all(uF)
            }
            throw LF
          }
          return new Promise((function(FF) {
            var LF = 4 - UF + 1;
            setTimeout((function() {
              var LF = "cache-bust=" + Date.now();
              yF[VF] = LF, EF[VF] = UF - 1, FF(__webpack_require__.e(VF))
            }), function(FF) {
              return 500 * Math.pow(2, FF)
            }(LF))
          }))
        }))
      }
    }
  })();
  const FF = {
      draw(FF, LF, yF, EF) {
        const VF = new OffscreenCanvas(yF, EF),
          UF = VF.getContext("2d", {
            willReadFrequently: !0
          });
        return UF ? (UF.drawImage(FF, LF.x, 0, LF.width, FF.height, 0, 0, yF, EF), {
          pixels: UF.getImageData(0, 0, yF, EF).data,
          encode: async () => {
            const FF = await VF.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((LF, yF) => {
              const EF = new FileReader;
              EF.onload = () => {
                LF(EF.result)
              }, EF.onerror = () => {
                var FF;
                yF(null !== (FF = EF.error) && void 0 !== FF ? FF : new Error("the picture did not encode"))
              }, EF.readAsDataURL(FF)
            }))
          }
        }) : null
      }
    },
    LF = globalThis.WorkerGlobalScope;
  void 0 !== LF && globalThis instanceof LF && function(FF, LF) {
    let yF = Promise.resolve();
    FF.onmessage = EF => {
      let {
        data: VF
      } = EF;
      yF = yF.then((async () => {
        const {
          id: yF,
          bitmap: EF,
          crop: UF,
          width: ZF,
          height: pF
        } = VF;
        try {
          const VF = LF.draw(EF, UF, ZF, pF),
            uF = null !== VF && function(FF) {
              for (let LF = 3; LF < FF.length; LF += 4)
                if (0 !== FF[LF]) return !0;
              return !1
            }(VF.pixels) ? await VF.encode() : null;
          FF.postMessage({
            type: "pictured",
            id: yF,
            url: uF
          })
        } catch (uF) {
          FF.postMessage({
            type: "failed",
            message: String(uF)
          })
        } finally {
          EF.close()
        }
      }))
    }, FF.postMessage({
      type: "started"
    })
  }(globalThis, FF)
})();
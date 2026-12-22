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
  const FF = Math.SQRT1_2,
    LF = Math.SQRT1_2 / 2,
    yF = Math.sqrt(3) / 2,
    EF = 2 * FF,
    VF = 2 * LF + yF;

  function UF(LF, yF) {
    const EF = yF > 0 ? yF + 1 : 0,
      UF = .6 * LF - yF / FF;
    return Math.max(0, Math.min(UF, (LF - 2 * EF) / VF))
  }
  const ZF = [15, 15, 15],
    pF = {
      top: 1,
      left: .85,
      right: .7
    };

  function uF(FF, LF, yF, ZF) {
    const {
      vertices: pF,
      uvs: uF,
      indices: HF,
      shades: NF
    } = FF, AF = function(FF, LF) {
      const yF = UF(FF, LF),
        ZF = EF * yF,
        pF = VF * yF;
      return {
        left: (FF - ZF) / 2,
        top: (FF - pF) / 2,
        width: ZF,
        height: pF
      }
    }(yF, ZF), CF = new Float32Array(pF.length);
    for (let EF = 0; EF < pF.length; EF += 3) CF[EF] = AF.left + pF[EF] * AF.width, CF[EF + 1] = AF.top + pF[EF + 1] * AF.height, CF[EF + 2] = pF[EF + 2];
    const JF = new Float32Array(yF * yF).fill(-1 / 0),
      GF = new Uint8ClampedArray(yF * yF * 4),
      eF = 255 * FF.alphaCutoff;
    for (let EF = 0; EF < HF.length; EF += 3) {
      const [FF, VF, UF] = [HF[EF], HF[EF + 1], HF[EF + 2]], [ZF, pF, rF] = [3 * FF, 3 * VF, 3 * UF], [AF, bF, vF, QF, MF, wF] = [CF[ZF], CF[ZF + 1], CF[pF], CF[pF + 1], CF[rF], CF[rF + 1]], aF = (vF - AF) * (wF - bF) - (MF - AF) * (QF - bF);
      if (Math.abs(aF) < 1e-9) continue;
      const RF = NF[EF / 3],
        [qF, gF, fF, tF, XF, kF] = [uF[2 * FF], uF[2 * FF + 1], uF[2 * VF], uF[2 * VF + 1], uF[2 * UF], uF[2 * UF + 1]],
        PF = Math.max(0, Math.floor(Math.min(AF, vF, MF))),
        nF = Math.min(yF - 1, Math.ceil(Math.max(AF, vF, MF))),
        IF = Math.max(0, Math.floor(Math.min(bF, QF, wF))),
        DF = Math.min(yF - 1, Math.ceil(Math.max(bF, QF, wF)));
      for (let EF = IF; EF <= DF; EF++)
        for (let FF = PF; FF <= nF; FF++) {
          const [VF, UF] = [FF + .5, EF + .5], uF = ((VF - AF) * (wF - bF) - (MF - AF) * (UF - bF)) / aF, HF = ((vF - AF) * (UF - bF) - (VF - AF) * (QF - bF)) / aF, NF = 1 - uF - HF;
          if (NF < 0 || uF < 0 || HF < 0) continue;
          const PF = NF * CF[ZF + 2] + uF * CF[pF + 2] + HF * CF[rF + 2],
            nF = EF * yF + FF;
          if (PF <= JF[nF]) continue;
          const IF = Math.max(0, Math.min(LF.width - 1, Math.floor((NF * qF + uF * fF + HF * XF) * LF.width))),
            DF = 4 * (Math.max(0, Math.min(LF.height - 1, Math.floor((NF * gF + uF * tF + HF * kF) * LF.height))) * LF.width + IF);
          LF.pixels[DF + 3] < eF || (JF[nF] = PF, GF[4 * nF] = LF.pixels[DF] * RF, GF[4 * nF + 1] = LF.pixels[DF + 1] * RF, GF[4 * nF + 2] = LF.pixels[DF + 2] * RF, GF[4 * nF + 3] = 255)
        }
    }
    return rF(GF, yF, ZF), GF
  }
  let HF = NaN,
    NF = new Int32Array(0);

  function rF(FF, LF, yF) {
    let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LF => 0 !== FF[4 * LF + 3];
    const VF = new Uint8Array(LF * LF);
    for (let ZF = 0; ZF < LF * LF; ZF++) VF[ZF] = EF(ZF) ? 1 : 0;
    const UF = (FF, yF) => FF >= 0 && yF >= 0 && FF < LF && yF < LF && 0 === VF[yF * LF + FF],
      pF = new Float32Array(LF * LF).fill(1 / 0),
      uF = function(FF) {
        if (FF !== HF) {
          const LF = Math.ceil(FF + 1),
            yF = [];
          for (let EF = -LF; EF <= LF; EF++)
            for (let VF = -LF; VF <= LF; VF++) {
              const LF = VF * VF + EF * EF;
              LF > 0 && LF < (FF + 1) ** 2 && yF.push(VF, EF, LF)
            }
          HF = FF, NF = Int32Array.from(yF)
        }
        return NF
      }(yF);
    for (let ZF = 0; ZF < LF; ZF++)
      for (let FF = 0; FF < LF; FF++) {
        if (1 === VF[ZF * LF + FF] && (UF(FF - 1, ZF) || UF(FF + 1, ZF) || UF(FF, ZF - 1) || UF(FF, ZF + 1)))
          for (let yF = 0; yF < uF.length; yF += 3) {
            const EF = FF + uF[yF],
              VF = ZF + uF[yF + 1];
            if (EF >= 0 && VF >= 0 && EF < LF && VF < LF) {
              const FF = VF * LF + EF;
              pF[FF] = Math.min(pF[FF], uF[yF + 2])
            }
          }
      }
    for (let HF = 0; HF < LF * LF; HF++) 1 !== VF[HF] && pF[HF] !== 1 / 0 && (FF.set(ZF, 4 * HF), FF[4 * HF + 3] = Math.round(255 * Math.min(1, yF + 1 - Math.sqrt(pF[HF]))))
  }
  const AF = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    CF = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    JF = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    GF = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    eF = 1 / 32;
  const bF = 1e-6;

  function vF(FF, LF, yF, EF) {
    let {
      origin: VF,
      across: UF,
      down: ZF,
      texture: pF,
      rect: [uF, HF, NF, rF],
      shade: AF
    } = EF;
    const CF = UF.x * ZF.y - UF.y * ZF.x;
    if (Math.abs(CF) < 1e-9) return;
    const JF = [VF.x, VF.x + UF.x, VF.x + ZF.x, VF.x + UF.x + ZF.x],
      GF = [VF.y, VF.y + UF.y, VF.y + ZF.y, VF.y + UF.y + ZF.y],
      eF = Math.max(0, Math.floor(Math.min(...JF))),
      vF = Math.min(yF - 1, Math.ceil(Math.max(...JF))),
      QF = Math.max(0, Math.floor(Math.min(...GF))),
      MF = Math.min(yF - 1, Math.ceil(Math.max(...GF)));
    for (let wF = QF; wF <= MF; wF++)
      for (let EF = eF; EF <= vF; EF++) {
        const JF = EF + .5 - VF.x,
          GF = wF + .5 - VF.y,
          eF = (JF * ZF.y - GF * ZF.x) / CF,
          vF = (UF.x * GF - UF.y * JF) / CF;
        if (eF < -bF || eF > 1 + bF || vF < -bF || vF > 1 + bF) continue;
        const QF = wF * yF + EF;
        LF[QF] = 1;
        const MF = uF + Math.min(Math.max(eF, 0), 1) * (NF - uF),
          aF = HF + Math.min(Math.max(vF, 0), 1) * (rF - HF),
          RF = Math.min(pF.width - 1, Math.floor(MF * pF.width)),
          qF = 4 * (Math.min(pF.height - 1, Math.floor(aF * pF.height)) * pF.width + RF),
          gF = pF.pixels[qF + 3] / 255;
        if (0 === gF) continue;
        const fF = 4 * QF,
          tF = FF[fF + 3] / 255 * (1 - gF),
          XF = gF + tF;
        for (let LF = 0; LF < 3; LF++) FF[fF + LF] = (pF.pixels[qF + LF] * AF * gF + FF[fF + LF] * tF) / XF;
        FF[fF + 3] = 255 * XF
      }
  }

  function QF(FF, LF, yF) {
    const EF = FF.get(LF);
    if (void 0 === EF) throw new Error(`no ${yF} was sent for ${LF.slice(0,100)}`);
    return EF
  }
  const MF = {
      pixelsOf(FF) {
        const LF = new OffscreenCanvas(FF.width, FF.height),
          yF = LF.getContext("2d");
        if (!yF) throw new Error("no 2D context");
        return yF.drawImage(FF, 0, 0), FF.close(), {
          width: LF.width,
          height: LF.height,
          pixels: yF.getImageData(0, 0, LF.width, LF.height).data
        }
      },
      async encode(FF, LF) {
        const yF = new OffscreenCanvas(LF, LF),
          EF = yF.getContext("2d");
        if (!EF) throw new Error("no 2D context");
        EF.putImageData(new ImageData(FF, LF, LF), 0, 0);
        const VF = await yF.convertToBlob();
        return new Promise(((FF, LF) => {
          const yF = new FileReader;
          yF.onload = () => {
            FF(yF.result)
          }, yF.onerror = () => {
            var FF;
            LF(null !== (FF = yF.error) && void 0 !== FF ? FF : new Error("the icon did not encode"))
          }, yF.readAsDataURL(VF)
        }))
      }
    },
    wF = globalThis.WorkerGlobalScope;
  void 0 !== wF && globalThis instanceof wF && function(EF, VF) {
    const ZF = new Map,
      HF = new Map,
      NF = (FF, LF, yF) => {
        (async () => {
          try {
            EF.postMessage({
              type: "drawn",
              id: FF,
              url: await VF.encode(yF(), LF)
            })
          } catch (UF) {
            EF.postMessage({
              type: "failed",
              message: String(UF)
            })
          }
        })()
      };
    EF.onmessage = EF => {
      let {
        data: bF
      } = EF;
      if ("texture" === bF.type) ZF.set(bF.url, VF.pixelsOf(bF.bitmap));
      else if ("model" === bF.type) HF.set(bF.name, {
        geometry: bF.geometry,
        texture: VF.pixelsOf(bF.bitmap)
      });
      else if ("draw" === bF.type) {
        const {
          id: EF,
          top: VF,
          left: uF,
          right: HF,
          itemType: MF,
          size: wF,
          outlineWidth: aF
        } = bF;
        NF(EF, wF, (() => function(EF, VF, ZF, uF) {
          const HF = UF(ZF, uF),
            NF = HF * FF,
            AF = HF * LF,
            CF = HF * yF,
            JF = Math.max(...VF.boxes.map((FF => FF[4]))),
            GF = ZF / 2,
            bF = AF + (ZF - AF - AF - JF * CF) / 2,
            QF = (FF, LF, yF) => ({
              x: GF + (FF - yF) * NF,
              y: bF - AF + (FF + yF) * AF + (JF - LF) * CF
            }),
            MF = (FF, LF, yF, EF, UF, ZF) => ({
              origin: FF,
              across: {
                x: LF.x - FF.x,
                y: LF.y - FF.y
              },
              down: {
                x: yF.x - FF.x,
                y: yF.y - FF.y
              },
              texture: EF,
              rect: VF.cropFaces ? UF : [0, 0, 1, 1],
              shade: ZF
            }),
            wF = new Uint8ClampedArray(ZF * ZF * 4),
            aF = new Uint8Array(ZF * ZF),
            RF = pF;
          for (const [FF, LF, yF, UF, pF, rF] of VF.boxes) {
            const uF = MF(QF(UF, pF, rF), QF(UF, pF, yF), QF(UF, LF, rF), EF.right, VF.frameEdges ? [0, 1 - pF, eF, 1 - LF] : [1 - rF, 1 - pF, 1 - yF, 1 - LF], RF.right),
              HF = MF(QF(FF, pF, rF), QF(UF, pF, rF), QF(FF, LF, rF), EF.left, [FF, 1 - pF, UF, 1 - LF], RF.left),
              NF = MF(QF(FF, pF, yF), QF(UF, pF, yF), QF(FF, pF, rF), EF.top, VF.frameEdges ? [FF, .96875, UF, 1] : [FF, yF, UF, rF], RF.top);
            for (const FF of [uF, HF, NF]) vF(wF, aF, ZF, FF)
          }
          return rF(wF, ZF, uF, (FF => 1 === aF[FF])), wF
        }({
          top: QF(ZF, VF, "texture"),
          left: QF(ZF, uF, "texture"),
          right: QF(ZF, HF, "texture")
        }, function(FF) {
          return "SlabBlock" === FF ? CF : "PaneBlock" === FF ? GF : "StairsBlock" === FF ? JF : AF
        }(MF), wF, aF)))
      } else {
        const {
          id: FF,
          name: LF,
          size: yF,
          outlineWidth: EF
        } = bF;
        NF(FF, yF, (() => {
          const {
            geometry: FF,
            texture: VF
          } = QF(HF, LF, "model");
          return uF(FF, VF, yF, EF)
        }))
      }
    }, EF.postMessage({
      type: "started"
    })
  }(globalThis, MF)
})();
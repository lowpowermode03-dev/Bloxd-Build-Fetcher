(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var UU = __webpack_require__.u,
        pU = __webpack_require__.e,
        aU = {},
        EU = {},
        cU = function(UU) {
          return 500 * Math.pow(2, UU) * (.75 + .5 * Math.random())
        },
        XU = function(UU) {
          return (403 === UU.status || 429 === UU.status || UU.status >= 500) && UU.headers.has("cf-ray")
        },
        dU = __webpack_require__.miniCssF;
      dU && (__webpack_require__.miniCssF = function(UU) {
        return dU(UU) + (aU.hasOwnProperty(UU) ? "?" + aU[UU] : "")
      });
      var HU = {},
        sU = [],
        hU = null,
        DU = 0;

      function AU() {
        return "cache-bust=" + (DU = Math.max(Date.now(), DU + 1))
      }
      var vU = {};

      function nU(UU) {
        var pU = "cache-bust=" + Math.floor(Date.now() / 3e4);
        return vU[UU] === pU ? AU() : (vU[UU] = pU, pU)
      }

      function MU(UU) {
        return new Promise((function(pU) {
          setTimeout(pU, UU)
        }))
      }

      function KU(UU) {
        var pU = fetch(__webpack_require__.p + UU + "?" + AU(), {
          method: "HEAD",
          cache: "no-store"
        }).then((function(UU) {
          return XU(UU) ? "refused" : UU.ok ? "served" : 404 === UU.status ? "gone" : "answered " + UU.status
        }), (function() {
          return "unanswered"
        }));
        return Promise.race([pU, MU(1e4).then((function() {
          return "unanswered"
        }))])
      }

      function VU(UU) {
        if (sU.push(UU), !hU) {
          var pU = Date.now(),
            aU = 0,
            EU = 0,
            cU = function() {
              var UU = Date.now() - pU;
              return MU(Math.min(Math.max(UU / 2, 5e3), 3e4) * (.75 + .5 * Math.random())).then((function() {
                return KU(sU[aU++ % sU.length])
              })).then((function(UU) {
                return EU = "unanswered" === UU ? EU + 1 : 0, ("refused" === UU || 1 === EU) && Date.now() - pU < 3e5 ? cU() : (sU = [], hU = null, UU)
              }))
            };
          hU = cU()
        }
        return hU
      }

      function bU(UU, pU) {
        var aU = [];
        return __webpack_require__.f[UU] && __webpack_require__.f[UU](pU, aU), Promise.all(aU)
      }

      function CU(pU, EU, cU) {
        var XU = pU + EU;
        if (HU[XU]) return HU[XU];
        var sU = "miniCss" === pU,
          hU = Date.now(),
          DU = 0,
          vU = !1,
          CU = function(cU) {
            var HU = sU ? dU(EU) : UU(EU);
            return KU(HU).then((function(UU) {
              var dU = ("refused" === UU || vU && "unanswered" === UU) && Date.now() - hU < 3e5;
              if (!dU && !("served" === UU && DU++ < 2)) throw cU.message = "Loading " + (sU ? "CSS " : "") + "chunk " + EU + " failed after 4 retries.\n(" + HU + ") " + UU, cU.request = HU, aU[EU] = AU(), cU;
              dU && (DU = 0, self.refusedChunks = (self.refusedChunks || 0) + (sU ? 0 : 1));
              var KU = hU + 3e5 - Date.now();
              return (dU ? Promise.race([VU(HU), MU(KU)]) : Promise.resolve()).then((function(UU) {
                return dU && (vU = "unanswered" !== UU), MU(1e3 + 2e3 * Math.random())
              })).then((function() {
                return dU && !sU && self.refusedChunks--, aU[EU] = nU(XU), bU(pU, EU).catch(CU)
              }))
            }))
          },
          rU = function() {
            delete HU[XU]
          };
        return HU[XU] = (cU ? Promise.reject(cU) : bU(pU, EU)).catch(CU), HU[XU].then(rU, rU), HU[XU]
      }

      function rU(UU, pU) {
        aU[UU] = AU(), setTimeout((function() {
          delete EU[UU]
        }), 0);
        var cU = "CSS_CHUNK_LOAD_FAILED" === pU.code,
          XU = CU("j", UU, cU ? void 0 : pU);
        return CU("miniCss", UU, cU ? pU : void 0).catch((function(UU) {
          XU.then((function() {
            "function" === typeof reportError ? reportError(UU) : console.error(UU)
          }), (function() {}))
        })), XU
      }
      __webpack_require__.u = function(pU) {
        return UU(pU) + (aU.hasOwnProperty(pU) ? "?" + aU[pU] : "")
      }, __webpack_require__.e = function(XU) {
        return pU(XU).catch((function(pU) {
          var dU = EU.hasOwnProperty(XU) ? EU[XU] : 4;
          if (dU < 1) {
            var HU = UU(XU);
            return pU.message = "Loading chunk " + XU + " failed after 4 retries.\n(" + HU + ")", pU.request = HU, rU(XU, pU)
          }
          return new Promise((function(UU) {
            var pU = 4 - dU + 1;
            setTimeout((function() {
              var pU = AU();
              aU[XU] = pU, EU[XU] = dU - 1, UU(__webpack_require__.e(XU))
            }), cU(pU))
          }))
        }))
      }
    }
  })();
  const UU = Math.SQRT1_2,
    pU = Math.SQRT1_2 / 2,
    aU = Math.sqrt(3) / 2,
    EU = 2 * UU,
    cU = 2 * pU + aU;

  function XU(pU, aU) {
    const EU = aU > 0 ? aU + 1 : 0,
      XU = .6 * pU - aU / UU;
    return Math.max(0, Math.min(XU, (pU - 2 * EU) / cU))
  }

  function dU(UU, pU) {
    const aU = XU(UU, pU),
      dU = EU * aU,
      HU = cU * aU;
    return {
      left: (UU - dU) / 2,
      top: (UU - HU) / 2,
      width: dU,
      height: HU
    }
  }
  const HU = [15, 15, 15],
    sU = {
      top: 1,
      left: .85,
      right: .7
    };

  function hU(UU, pU, aU, EU) {
    const {
      vertices: cU,
      uvs: XU,
      indices: HU,
      shades: sU
    } = UU, hU = dU(aU, EU), DU = new Float32Array(cU.length);
    for (let dU = 0; dU < cU.length; dU += 3) DU[dU] = hU.left + cU[dU] * hU.width, DU[dU + 1] = hU.top + cU[dU + 1] * hU.height, DU[dU + 2] = cU[dU + 2];
    const vU = new Float32Array(aU * aU).fill(-1 / 0),
      AU = new Uint8ClampedArray(aU * aU * 4),
      MU = 255 * UU.alphaCutoff;
    for (let dU = 0; dU < HU.length; dU += 3) {
      const [UU, EU, cU] = [HU[dU], HU[dU + 1], HU[dU + 2]], [hU, nU, KU] = [3 * UU, 3 * EU, 3 * cU], [VU, bU, CU, rU, TU, fU] = [DU[hU], DU[hU + 1], DU[nU], DU[nU + 1], DU[KU], DU[KU + 1]], WU = (CU - VU) * (fU - bU) - (TU - VU) * (rU - bU);
      if (Math.abs(WU) < 1e-9) continue;
      const qU = sU[dU / 3],
        [lU, RU, FU, PU, IU, ZU] = [XU[2 * UU], XU[2 * UU + 1], XU[2 * EU], XU[2 * EU + 1], XU[2 * cU], XU[2 * cU + 1]],
        xU = Math.max(0, Math.floor(Math.min(VU, CU, TU))),
        zU = Math.min(aU - 1, Math.ceil(Math.max(VU, CU, TU))),
        BU = Math.max(0, Math.floor(Math.min(bU, rU, fU))),
        uU = Math.min(aU - 1, Math.ceil(Math.max(bU, rU, fU)));
      for (let XU = BU; XU <= uU; XU++)
        for (let UU = xU; UU <= zU; UU++) {
          const [EU, cU] = [UU + .5, XU + .5], dU = ((EU - VU) * (fU - bU) - (TU - VU) * (cU - bU)) / WU, HU = ((CU - VU) * (cU - bU) - (EU - VU) * (rU - bU)) / WU, sU = 1 - dU - HU;
          if (sU < 0 || dU < 0 || HU < 0) continue;
          const xU = sU * DU[hU + 2] + dU * DU[nU + 2] + HU * DU[KU + 2],
            zU = XU * aU + UU;
          if (xU <= vU[zU]) continue;
          const BU = Math.max(0, Math.min(pU.width - 1, Math.floor((sU * lU + dU * FU + HU * IU) * pU.width))),
            uU = 4 * (Math.max(0, Math.min(pU.height - 1, Math.floor((sU * RU + dU * PU + HU * ZU) * pU.height))) * pU.width + BU);
          pU.pixels[uU + 3] < MU || (vU[zU] = xU, AU[4 * zU] = pU.pixels[uU] * qU, AU[4 * zU + 1] = pU.pixels[uU + 1] * qU, AU[4 * zU + 2] = pU.pixels[uU + 2] * qU, AU[4 * zU + 3] = 255)
        }
    }
    return nU(AU, aU, EU), AU
  }
  let DU = NaN,
    vU = new Int32Array(0);

  function AU(UU) {
    if (UU !== DU) {
      const pU = Math.ceil(UU + 1),
        aU = [];
      for (let EU = -pU; EU <= pU; EU++)
        for (let cU = -pU; cU <= pU; cU++) {
          const pU = cU * cU + EU * EU;
          pU > 0 && pU < (UU + 1) ** 2 && aU.push(cU, EU, pU)
        }
      DU = UU, vU = Int32Array.from(aU)
    }
    return vU
  }

  function nU(UU, pU, aU) {
    let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pU => 0 !== UU[4 * pU + 3];
    const cU = new Uint8Array(pU * pU);
    for (let HU = 0; HU < pU * pU; HU++) cU[HU] = EU(HU) ? 1 : 0;
    const XU = (UU, aU) => UU >= 0 && aU >= 0 && UU < pU && aU < pU && 0 === cU[aU * pU + UU],
      dU = new Float32Array(pU * pU).fill(1 / 0),
      sU = AU(aU);
    for (let HU = 0; HU < pU; HU++)
      for (let UU = 0; UU < pU; UU++) {
        if (1 === cU[HU * pU + UU] && (XU(UU - 1, HU) || XU(UU + 1, HU) || XU(UU, HU - 1) || XU(UU, HU + 1)))
          for (let aU = 0; aU < sU.length; aU += 3) {
            const EU = UU + sU[aU],
              cU = HU + sU[aU + 1];
            if (EU >= 0 && cU >= 0 && EU < pU && cU < pU) {
              const UU = cU * pU + EU;
              dU[UU] = Math.min(dU[UU], sU[aU + 2])
            }
          }
      }
    for (let hU = 0; hU < pU * pU; hU++) 1 !== cU[hU] && dU[hU] !== 1 / 0 && (UU.set(HU, 4 * hU), UU[4 * hU + 3] = Math.round(255 * Math.min(1, aU + 1 - Math.sqrt(dU[hU]))))
  }
  const MU = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    KU = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    VU = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    bU = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: {
        corner: 1 / 8
      }
    },
    CU = {
      ...bU,
      frameEdges: {
        corner: 0
      }
    },
    rU = 1 / 32;

  function TU(UU) {
    switch (UU) {
      case "CubeBlock":
        return MU;
      case "SlabBlock":
        return KU;
      case "StairsBlock":
        return VU;
      case "PaneBlock":
        return bU;
      case "PatternedPaneBlock":
        return CU
    }
  }

  function fU(EU, cU, dU, HU) {
    var hU, DU;
    const vU = XU(dU, HU),
      AU = vU * UU,
      MU = vU * pU,
      KU = vU * aU,
      VU = Math.max(...cU.boxes.map((UU => UU[4]))),
      bU = dU / 2,
      CU = MU + (dU - MU - MU - VU * KU) / 2,
      TU = (UU, pU, aU) => ({
        x: bU + (UU - aU) * AU,
        y: CU - MU + (UU + aU) * MU + (VU - pU) * KU
      }),
      fU = function(UU, pU, aU, EU, XU, dU) {
        let HU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
          u: 0,
          v: 0
        };
        return {
          origin: UU,
          across: {
            x: pU.x - UU.x,
            y: pU.y - UU.y
          },
          down: {
            x: aU.x - UU.x,
            y: aU.y - UU.y
          },
          texture: EU,
          rect: cU.cropFaces ? XU : [0, 0, 1, 1],
          shade: dU,
          corners: HU
        }
      },
      WU = new Uint8ClampedArray(dU * dU * 4),
      qU = new Uint8Array(dU * dU),
      RU = sU,
      FU = null !== (hU = null === (DU = cU.frameEdges) || void 0 === DU ? void 0 : DU.corner) && void 0 !== hU ? hU : 0;
    for (const [UU, pU, aU, XU, sU, nU] of cU.boxes) {
      const HU = fU(TU(XU, sU, nU), TU(XU, sU, aU), TU(XU, pU, nU), EU.right, cU.frameEdges ? [0, 1 - sU, rU, 1 - pU] : [1 - nU, 1 - sU, 1 - aU, 1 - pU], RU.right, {
          u: 0,
          v: FU
        }),
        hU = fU(TU(UU, sU, nU), TU(XU, sU, nU), TU(UU, pU, nU), EU.left, [UU, 1 - sU, XU, 1 - pU], RU.left),
        DU = fU(TU(UU, sU, aU), TU(XU, sU, aU), TU(UU, sU, nU), EU.top, cU.frameEdges ? [UU, .96875, XU, 1] : [UU, aU, XU, nU], RU.top, {
          u: FU,
          v: 0
        });
      for (const UU of [HU, hU, DU]) lU(WU, qU, dU, UU)
    }
    return nU(WU, dU, HU, (UU => 1 === qU[UU])), WU
  }
  const WU = 1e-6;

  function qU(UU, pU, aU) {
    const EU = (Math.min(pU - 1, Math.floor(UU * pU)) + .5) / pU;
    return Math.floor((EU < aU ? EU + aU : EU > 1 - aU ? EU - aU : EU) * pU)
  }

  function lU(UU, pU, aU, EU) {
    let {
      origin: cU,
      across: XU,
      down: dU,
      texture: HU,
      rect: [sU, hU, DU, vU],
      shade: AU,
      corners: nU
    } = EU;
    const MU = XU.x * dU.y - XU.y * dU.x;
    if (Math.abs(MU) < 1e-9) return;
    const KU = [cU.x, cU.x + XU.x, cU.x + dU.x, cU.x + XU.x + dU.x],
      VU = [cU.y, cU.y + XU.y, cU.y + dU.y, cU.y + XU.y + dU.y],
      bU = Math.max(0, Math.floor(Math.min(...KU))),
      CU = Math.min(aU - 1, Math.ceil(Math.max(...KU))),
      rU = Math.max(0, Math.floor(Math.min(...VU))),
      TU = Math.min(aU - 1, Math.ceil(Math.max(...VU)));
    for (let fU = rU; fU <= TU; fU++)
      for (let EU = bU; EU <= CU; EU++) {
        const KU = EU + .5 - cU.x,
          VU = fU + .5 - cU.y,
          bU = (KU * dU.y - VU * dU.x) / MU,
          CU = (XU.x * VU - XU.y * KU) / MU;
        if (bU < -WU || bU > 1 + WU || CU < -WU || CU > 1 + WU) continue;
        const rU = fU * aU + EU;
        pU[rU] = 1;
        const TU = sU + Math.min(Math.max(bU, 0), 1) * (DU - sU),
          lU = hU + Math.min(Math.max(CU, 0), 1) * (vU - hU),
          RU = qU(TU, HU.width, nU.u),
          FU = 4 * (qU(lU, HU.height, nU.v) * HU.width + RU),
          PU = HU.pixels[FU + 3] / 255;
        if (0 === PU) continue;
        const IU = 4 * rU,
          ZU = UU[IU + 3] / 255 * (1 - PU),
          xU = PU + ZU;
        for (let pU = 0; pU < 3; pU++) UU[IU + pU] = (HU.pixels[FU + pU] * AU * PU + UU[IU + pU] * ZU) / xU;
        UU[IU + 3] = 255 * xU
      }
  }
  const RU = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function FU(UU) {
    const pU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
    if (UU.length < 33 || 2303741511 !== pU.getUint32(0) || 218765834 !== pU.getUint32(4)) throw new Error("not a PNG");
    const aU = pU.getUint32(16),
      EU = pU.getUint32(20),
      [cU, XU, , , dU] = UU.subarray(24, 29),
      HU = RU[XU],
      sU = 3 === XU;
    if (void 0 === HU || 0 !== dU || !(8 === cU || 1 === HU && [1, 2, 4].includes(cU))) throw new Error(`a PNG of colour type ${XU}, ${cU} bits, interlace ${dU}`);
    if (aU < 1 || EU < 1 || aU * EU > 1048576) throw new Error(`a PNG of ${aU}x${EU}`);
    let hU = new Uint8Array(0);
    const DU = [];
    for (let VU = 33; VU + 12 <= UU.length;) {
      const aU = pU.getUint32(VU),
        EU = String.fromCharCode(...UU.subarray(VU + 4, VU + 8)),
        cU = UU.slice(VU + 8, VU + 8 + aU);
      if ("PLTE" === EU) {
        hU = new Uint8Array(aU / 3 * 4).fill(255);
        for (let UU = 0; UU < aU; UU++) hU[4 * Math.floor(UU / 3) + UU % 3] = cU[UU]
      } else if ("tRNS" === EU) {
        if (!sU) throw new Error("a PNG with a transparent colour key");
        for (let UU = 0; UU < aU; UU++) hU[4 * UU + 3] = cU[UU]
      } else "IDAT" === EU && DU.push(cU);
      VU += 12 + aU
    }
    const vU = new Uint8Array(await new Response(new Blob(DU).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      AU = Math.ceil(aU * HU * cU / 8);
    if (vU.length !== (AU + 1) * EU) throw new Error(`a PNG's image data is ${vU.length} bytes, not ${(AU+1)*EU}`);
    PU(vU, AU, EU, Math.ceil(HU * cU / 8));
    const nU = new Uint8Array(aU * EU * 4),
      MU = (1 << cU) - 1,
      KU = 255 / MU;
    for (let VU = 0, bU = 0; VU < EU; VU++) {
      const UU = VU * (AU + 1) + 1;
      for (let pU = 0; pU < aU; pU++, bU += 4) {
        if (1 === HU) {
          const aU = pU * cU,
            EU = vU[UU + (aU >> 3)] >> 8 - cU - (7 & aU) & MU;
          if (sU) {
            if (4 * EU >= hU.length) throw new Error("a PNG palette index past its palette");
            nU.set(hU.subarray(4 * EU, 4 * EU + 4), bU)
          } else nU.fill(EU * KU, bU, bU + 3), nU[bU + 3] = 255;
          continue
        }
        const aU = UU + pU * HU,
          EU = HU > 2;
        nU[bU] = vU[aU], nU[bU + 1] = vU[EU ? aU + 1 : aU], nU[bU + 2] = vU[EU ? aU + 2 : aU], nU[bU + 3] = HU % 2 === 0 ? vU[aU + HU - 1] : 255
      }
    }
    return {
      width: aU,
      height: EU,
      pixels: nU
    }
  }

  function PU(UU, pU, aU, EU) {
    for (let cU = 0; cU < aU; cU++) {
      const aU = cU * (pU + 1) + 1,
        XU = UU[aU - 1];
      if (XU > 4) throw new Error(`a PNG row filter ${XU}`);
      for (let dU = 0; 0 !== XU && dU < pU; dU++) {
        const HU = dU >= EU ? UU[aU + dU - EU] : 0,
          sU = cU > 0 ? UU[aU + dU - pU - 1] : 0;
        let hU = HU;
        if (2 === XU) hU = sU;
        else if (3 === XU) hU = HU + sU >> 1;
        else if (4 === XU) {
          const XU = dU >= EU && cU > 0 ? UU[aU + dU - pU - 1 - EU] : 0,
            DU = Math.abs(sU - XU),
            vU = Math.abs(HU - XU),
            AU = Math.abs(HU + sU - 2 * XU);
          hU = DU <= vU && DU <= AU ? HU : vU <= AU ? sU : XU
        }
        UU[aU + dU] += hU
      }
    }
  }

  function IU(UU, pU) {
    const {
      width: aU,
      height: EU
    } = UU, cU = 32 - Math.clz32(Math.max(aU, EU)), XU = Array.from({
      length: cU
    }, ((UU, pU) => [Math.max(aU >> pU, 1), Math.max(EU >> pU, 1)])), dU = new Uint8Array(XU.reduce(((UU, pU) => {
      let [aU, EU] = pU;
      return UU + aU * EU * 4
    }), 0));
    let HU = UU.pixels,
      sU = XU[0],
      hU = 0;
    for (const [DU, vU] of XU.entries()) {
      const UU = dU.subarray(hU, hU + vU[0] * vU[1] * 4);
      0 !== DU || pU ? ZU(HU, sU, UU, vU, pU) : UU.set(HU), HU = UU, sU = vU, hU += UU.length
    }
    return {
      width: aU,
      height: EU,
      texels: dU
    }
  }

  function ZU(UU, pU, aU, EU, cU) {
    let [XU, dU] = pU, [HU, sU] = EU;
    const hU = new Float64Array(7),
      DU = (pU, aU, EU, cU) => {
        hU.fill(0);
        for (let dU = aU; dU < cU; dU++)
          for (let aU = pU; aU < EU; aU++) {
            const pU = 4 * (dU * XU + aU),
              EU = UU[pU + 3];
            hU[3] += EU;
            for (let aU = 0; aU < 3; aU++) hU[aU] += UU[pU + aU] * EU, hU[4 + aU] += UU[pU + aU]
          }
      },
      vU = (UU, pU, aU) => Math.floor(Math.max(UU, 0) * aU / pU),
      AU = (UU, pU, aU) => Math.min(Math.ceil((Math.min(UU, pU - 1) + 1) * aU / pU), aU);
    for (let nU = 0, MU = 0; nU < sU; nU++) {
      const [UU, pU] = [vU(nU, sU, dU), AU(nU, sU, dU)];
      for (let EU = 0; EU < HU; EU++, MU += 4) {
        const [KU, VU] = [vU(EU, HU, XU), AU(EU, HU, XU)], bU = (VU - KU) * (pU - UU);
        DU(KU, UU, VU, pU);
        let [CU, rU] = [hU[3], 0];
        if (aU[MU + 3] = Math.round(CU / bU), 0 === CU) {
          const [UU, pU, aU] = hU.subarray(4);
          cU && (DU(vU(EU - 2, HU, XU), vU(nU - 2, sU, dU), AU(EU + 2, HU, XU), AU(nU + 2, sU, dU)), CU = hU[3]), 0 === CU && (hU.set([UU, pU, aU], 4), [CU, rU] = [bU, 4])
        }
        for (let UU = 0; UU < 3; UU++) aU[MU + UU] = Math.round(hU[rU + UU] / CU)
      }
    }
  }
  async function xU(UU, pU, aU) {
    const EU = await FU(UU);
    if (pU) {
      const UU = 4 * EU.width,
        pU = new Uint8Array(EU.pixels.length);
      for (let aU = 0; aU < EU.height; aU++) pU.set(EU.pixels.subarray(aU * UU, (aU + 1) * UU), (EU.height - 1 - aU) * UU);
      EU.pixels = pU
    }
    return IU(EU, aU)
  }

  function zU(UU, pU, aU) {
    const EU = UU.get(pU);
    if (void 0 === EU) throw new Error(`no ${aU} was sent for ${pU.slice(0,100)}`);
    return EU
  }
  const BU = {
      pixelsOf(UU) {
        const pU = new OffscreenCanvas(UU.width, UU.height),
          aU = pU.getContext("2d", {
            willReadFrequently: !0
          });
        if (!aU) throw new Error("no 2D context");
        return aU.drawImage(UU, 0, 0), UU.close(), {
          width: pU.width,
          height: pU.height,
          pixels: aU.getImageData(0, 0, pU.width, pU.height).data
        }
      },
      async encode(UU, pU) {
        const aU = new OffscreenCanvas(pU, pU),
          EU = aU.getContext("2d", {
            willReadFrequently: !0
          });
        if (!EU) throw new Error("no 2D context");
        EU.putImageData(new ImageData(UU, pU, pU), 0, 0);
        const cU = await aU.convertToBlob();
        return new Promise(((UU, pU) => {
          const aU = new FileReader;
          aU.onload = () => {
            UU(aU.result)
          }, aU.onerror = () => {
            var UU;
            pU(null !== (UU = aU.error) && void 0 !== UU ? UU : new Error("the icon did not encode"))
          }, aU.readAsDataURL(cU)
        }))
      }
    },
    uU = globalThis.WorkerGlobalScope;
  void 0 !== uU && globalThis instanceof uU && function(UU, pU) {
    const aU = new Map,
      EU = new Map,
      cU = (aU, EU, cU) => {
        (async () => {
          try {
            UU.postMessage({
              type: "drawn",
              id: aU,
              url: await pU.encode(cU(), EU)
            })
          } catch (XU) {
            UU.postMessage({
              type: "failed",
              message: String(XU)
            })
          }
        })()
      };
    UU.onmessage = XU => {
      let {
        data: dU
      } = XU;
      if ("texture" === dU.type) aU.set(dU.key, pU.pixelsOf(dU.bitmap));
      else if ("sheet" === dU.type) {
        const {
          width: UU,
          pixels: EU
        } = pU.pixelsOf(dU.bitmap);
        for (const {
            key: pU,
            top: cU,
            size: XU
          }
          of dU.cells) aU.set(pU, {
          width: XU,
          height: XU,
          pixels: EU.slice(cU * UU * 4, (cU + XU) * UU * 4)
        })
      } else if ("model" === dU.type) EU.set(dU.name, {
        geometry: dU.geometry,
        texture: pU.pixelsOf(dU.bitmap)
      });
      else if ("draw" === dU.type) {
        const {
          id: UU,
          top: pU,
          left: EU,
          right: XU,
          itemType: HU,
          size: sU,
          outlineWidth: hU
        } = dU;
        cU(UU, sU, (() => fU({
          top: zU(aU, pU, "texture"),
          left: zU(aU, EU, "texture"),
          right: zU(aU, XU, "texture")
        }, TU(HU), sU, hU)))
      } else if ("levels" === dU.type) {
        const {
          id: pU,
          png: aU,
          flipY: EU,
          bleed: cU
        } = dU;
        xU(aU, EU, cU).then((aU => {
          UU.postMessage({
            type: "levels",
            id: pU,
            image: aU
          }, [aU.texels.buffer])
        }), (aU => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", aU), UU.postMessage({
            type: "levels",
            id: pU,
            image: null
          })
        }))
      } else {
        const {
          id: UU,
          name: pU,
          size: aU,
          outlineWidth: XU
        } = dU;
        cU(UU, aU, (() => {
          const {
            geometry: UU,
            texture: cU
          } = zU(EU, pU, "model");
          return hU(UU, cU, aU, XU)
        }))
      }
    }, UU.postMessage({
      type: "started"
    })
  }(globalThis, BU)
})();
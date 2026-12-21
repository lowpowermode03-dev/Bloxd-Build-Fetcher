export const id = 1;
export const ids = [1];
export const modules = {
  64362: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      drawBlockIcon: () => JE,
      drawBlockIconUrl: () => TE,
      getDrawnBlockIcon: () => oE,
      resetBlockIconDrawingForTests: () => eE
    });
    var uE = XE(54406);
    const OE = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      pE = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      lE = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const UE = 1e-6;

    function DE(EE, mE, XE, uE) {
      let {
        origin: OE,
        across: pE,
        down: lE,
        texture: DE,
        rect: [qE, CE, IE, cE],
        shade: LE
      } = uE;
      const ME = pE.x * lE.y - pE.y * lE.x;
      if (Math.abs(ME) < 1e-9) return;
      const eE = [OE.x, OE.x + pE.x, OE.x + lE.x, OE.x + pE.x + lE.x],
        AE = [OE.y, OE.y + pE.y, OE.y + lE.y, OE.y + pE.y + lE.y],
        PE = Math.max(0, Math.floor(Math.min(...eE))),
        oE = Math.min(XE - 1, Math.ceil(Math.max(...eE))),
        JE = Math.max(0, Math.floor(Math.min(...AE))),
        TE = Math.min(XE - 1, Math.ceil(Math.max(...AE)));
      for (let yE = JE; yE <= TE; yE++)
        for (let uE = PE; uE <= oE; uE++) {
          const eE = uE + .5 - OE.x,
            AE = yE + .5 - OE.y,
            PE = (eE * lE.y - AE * lE.x) / ME,
            oE = (pE.x * AE - pE.y * eE) / ME;
          if (PE < -UE || PE > 1 + UE || oE < -UE || oE > 1 + UE) continue;
          const JE = yE * XE + uE;
          mE[JE] = 1;
          const TE = qE + Math.min(Math.max(PE, 0), 1) * (IE - qE),
            bE = CE + Math.min(Math.max(oE, 0), 1) * (cE - CE),
            HE = Math.min(DE.width - 1, Math.floor(TE * DE.width)),
            hE = 4 * (Math.min(DE.height - 1, Math.floor(bE * DE.height)) * DE.width + HE),
            jE = DE.pixels[hE + 3] / 255;
          if (0 === jE) continue;
          const zE = 4 * JE,
            QE = EE[zE + 3] / 255 * (1 - jE),
            SE = jE + QE;
          for (let mE = 0; mE < 3; mE++) EE[zE + mE] = (DE.pixels[hE + mE] * LE * jE + EE[zE + mE] * QE) / SE;
          EE[zE + 3] = 255 * SE
        }
    }
    var qE = XE(43900),
      CE = XE(38544);
    const IE = new Map,
      cE = new Map,
      LE = new Map,
      ME = new Map;

    function eE() {
      IE.clear(), cE.clear(), LE.clear(), ME.clear()
    }

    function AE(EE, mE, XE) {
      return `${mE}|${XE}|${EE}`
    }

    function PE(EE, mE, XE) {
      let uE = EE.get(mE);
      return void 0 === uE && (uE = XE().catch((XE => {
        throw EE.delete(mE), XE
      })), EE.set(mE, uE)), uE
    }

    function oE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return cE.get(AE(EE, mE, XE))
    }

    function JE(EE, mE, XE, uE) {
      const OE = AE(EE, mE, XE);
      return PE(IE, OE, (async () => {
        const pE = await yE(uE(EE), mE, XE);
        return cE.set(OE, pE), pE
      }))
    }

    function TE(EE, mE, XE, uE) {
      return PE(LE, AE(EE, mE, XE), (async () => {
        const OE = uE(EE),
          pE = await (0, qE.c)(OE, mE, XE);
        if (null !== pE) return pE;
        const lE = await yE(OE, mE, XE);
        return (0, CE.s)("encodeMs", (() => lE.toDataURL()))
      }))
    }
    async function yE(EE, mE, XE) {
      let {
        top: UE,
        left: qE,
        right: IE,
        itemType: cE
      } = EE;
      const [LE, ME, eE] = await Promise.all([bE(UE), bE(qE), bE(IE)]);
      return (0, CE.m)(!1), (0, CE.s)("rasterMs", (() => {
        const EE = function(EE, mE, XE, OE) {
            const pE = (0, uE.d)(XE, OE),
              lE = pE * uE.b.across,
              UE = pE * uE.b.down,
              qE = pE * uE.b.up,
              CE = Math.max(...mE.boxes.map((EE => EE[4]))),
              IE = XE / 2,
              cE = UE + (XE - UE - UE - CE * qE) / 2,
              LE = (EE, mE, XE) => ({
                x: IE + (EE - XE) * lE,
                y: cE - UE + (EE + XE) * UE + (CE - mE) * qE
              }),
              ME = (EE, XE, uE, OE, pE, lE) => ({
                origin: EE,
                across: {
                  x: XE.x - EE.x,
                  y: XE.y - EE.y
                },
                down: {
                  x: uE.x - EE.x,
                  y: uE.y - EE.y
                },
                texture: OE,
                rect: mE.cropFaces ? pE : [0, 0, 1, 1],
                shade: lE
              }),
              eE = new Uint8ClampedArray(XE * XE * 4),
              AE = new Uint8Array(XE * XE),
              PE = uE.c;
            for (const [uE, oE, JE, TE, yE, bE] of mE.boxes) {
              const mE = ME(LE(TE, yE, bE), LE(TE, yE, JE), LE(TE, oE, bE), EE.right, [1 - bE, 1 - yE, 1 - JE, 1 - oE], PE.right),
                OE = ME(LE(uE, yE, bE), LE(TE, yE, bE), LE(uE, oE, bE), EE.left, [uE, 1 - yE, TE, 1 - oE], PE.left),
                pE = ME(LE(uE, yE, JE), LE(TE, yE, JE), LE(uE, yE, bE), EE.top, [uE, JE, TE, bE], PE.top);
              for (const EE of [mE, OE, pE]) DE(eE, AE, XE, EE)
            }
            return (0, uE.f)(eE, XE, OE, (EE => 1 === AE[EE])), eE
          }({
            top: LE,
            left: ME,
            right: eE
          }, function(EE) {
            return "SlabBlock" === EE ? pE : "StairsBlock" === EE ? lE : OE
          }(cE), mE, XE),
          UE = document.createElement("canvas");
        UE.width = mE, UE.height = mE;
        const qE = UE.getContext("2d", {
          willReadFrequently: !0
        });
        if (!qE) throw new Error("Failed to get 2D context");
        return qE.putImageData(new ImageData(EE, mE, mE), 0, 0), UE
      }))
    }

    function bE(EE) {
      return PE(ME, EE, (async () => {
        const mE = await (0, qE.j)(EE);
        return (0, CE.s)("textureMs", (() => {
          const EE = document.createElement("canvas");
          EE.width = mE.width, EE.height = mE.height;
          const XE = EE.getContext("2d", {
            willReadFrequently: !0
          });
          if (!XE) throw new Error("Failed to get 2D context");
          return XE.drawImage(mE, 0, 0), {
            width: mE.width,
            height: mE.height,
            pixels: XE.getImageData(0, 0, mE.width, mE.height).data
          }
        }))
      }))
    }
  },
  54406: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      c: () => DE,
      d: () => lE,
      f: () => cE,
      j: () => qE
    });
    const uE = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      OE = .6,
      pE = {
        width: 2 * uE.across,
        height: 2 * uE.down + uE.up
      };

    function lE(EE, mE) {
      const XE = mE > 0 ? mE + 1 : 0,
        lE = EE * OE - mE / uE.across;
      return Math.max(0, Math.min(lE, (EE - 2 * XE) / pE.height))
    }
    const UE = [15, 15, 15],
      DE = {
        top: 1,
        left: .85,
        right: .7
      };

    function qE(EE, mE, XE, uE) {
      const {
        vertices: OE,
        uvs: UE,
        indices: DE,
        shades: qE
      } = EE, CE = function(EE, mE) {
        const XE = lE(EE, mE),
          uE = pE.width * XE,
          OE = pE.height * XE;
        return {
          left: (EE - uE) / 2,
          top: (EE - OE) / 2,
          width: uE,
          height: OE
        }
      }(XE, uE), IE = new Float32Array(OE.length);
      for (let pE = 0; pE < OE.length; pE += 3) IE[pE] = CE.left + OE[pE] * CE.width, IE[pE + 1] = CE.top + OE[pE + 1] * CE.height, IE[pE + 2] = OE[pE + 2];
      const LE = new Float32Array(XE * XE).fill(-1 / 0),
        ME = new Uint8ClampedArray(XE * XE * 4),
        eE = 255 * EE.alphaCutoff;
      for (let pE = 0; pE < DE.length; pE += 3) {
        const [EE, uE, OE] = [DE[pE], DE[pE + 1], DE[pE + 2]], [lE, CE, cE] = [3 * EE, 3 * uE, 3 * OE], [AE, PE, oE, JE, TE, yE] = [IE[lE], IE[lE + 1], IE[CE], IE[CE + 1], IE[cE], IE[cE + 1]], bE = (oE - AE) * (yE - PE) - (TE - AE) * (JE - PE);
        if (Math.abs(bE) < 1e-9) continue;
        const HE = qE[pE / 3],
          [hE, jE, zE, QE, SE, iE] = [UE[2 * EE], UE[2 * EE + 1], UE[2 * uE], UE[2 * uE + 1], UE[2 * OE], UE[2 * OE + 1]],
          sE = Math.max(0, Math.floor(Math.min(AE, oE, TE))),
          RE = Math.min(XE - 1, Math.ceil(Math.max(AE, oE, TE))),
          BE = Math.max(0, Math.floor(Math.min(PE, JE, yE))),
          fE = Math.min(XE - 1, Math.ceil(Math.max(PE, JE, yE)));
        for (let pE = BE; pE <= fE; pE++)
          for (let EE = sE; EE <= RE; EE++) {
            const [uE, OE] = [EE + .5, pE + .5], UE = ((uE - AE) * (yE - PE) - (TE - AE) * (OE - PE)) / bE, DE = ((oE - AE) * (OE - PE) - (uE - AE) * (JE - PE)) / bE, qE = 1 - UE - DE;
            if (qE < 0 || UE < 0 || DE < 0) continue;
            const sE = qE * IE[lE + 2] + UE * IE[CE + 2] + DE * IE[cE + 2],
              RE = pE * XE + EE;
            if (sE <= LE[RE]) continue;
            const BE = Math.max(0, Math.min(mE.width - 1, Math.floor((qE * hE + UE * zE + DE * SE) * mE.width))),
              fE = 4 * (Math.max(0, Math.min(mE.height - 1, Math.floor((qE * jE + UE * QE + DE * iE) * mE.height))) * mE.width + BE);
            mE.pixels[fE + 3] < eE || (LE[RE] = sE, ME[4 * RE] = mE.pixels[fE] * HE, ME[4 * RE + 1] = mE.pixels[fE + 1] * HE, ME[4 * RE + 2] = mE.pixels[fE + 2] * HE, ME[4 * RE + 3] = 255)
          }
      }
      return cE(ME, XE, uE), ME
    }
    let CE = NaN,
      IE = new Int32Array(0);

    function cE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mE => 0 !== EE[4 * mE + 3];
      const OE = new Uint8Array(mE * mE);
      for (let UE = 0; UE < mE * mE; UE++) OE[UE] = uE(UE) ? 1 : 0;
      const pE = (EE, XE) => EE >= 0 && XE >= 0 && EE < mE && XE < mE && 0 === OE[XE * mE + EE],
        lE = new Float32Array(mE * mE).fill(1 / 0),
        DE = function(EE) {
          if (EE !== CE) {
            const mE = Math.ceil(EE + 1),
              XE = [];
            for (let uE = -mE; uE <= mE; uE++)
              for (let OE = -mE; OE <= mE; OE++) {
                const mE = OE * OE + uE * uE;
                mE > 0 && mE < (EE + 1) ** 2 && XE.push(OE, uE, mE)
              }
            CE = EE, IE = Int32Array.from(XE)
          }
          return IE
        }(XE);
      for (let UE = 0; UE < mE; UE++)
        for (let EE = 0; EE < mE; EE++) {
          if (1 === OE[UE * mE + EE] && (pE(EE - 1, UE) || pE(EE + 1, UE) || pE(EE, UE - 1) || pE(EE, UE + 1)))
            for (let XE = 0; XE < DE.length; XE += 3) {
              const uE = EE + DE[XE],
                OE = UE + DE[XE + 1];
              if (uE >= 0 && OE >= 0 && uE < mE && OE < mE) {
                const EE = OE * mE + uE;
                lE[EE] = Math.min(lE[EE], DE[XE + 2])
              }
            }
        }
      for (let qE = 0; qE < mE * mE; qE++) 1 !== OE[qE] && lE[qE] !== 1 / 0 && (EE.set(UE, 4 * qE), EE[4 * qE + 3] = Math.round(255 * Math.min(1, XE + 1 - Math.sqrt(lE[qE]))))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
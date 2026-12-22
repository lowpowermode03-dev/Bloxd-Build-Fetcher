export const id = 1;
export const ids = [1];
export const modules = {
  65228: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      drawBlockIcon: () => wF,
      drawBlockIconUrl: () => aF,
      getDrawnBlockIcon: () => MF,
      resetBlockIconDrawingForTests: () => bF
    });
    var EF = yF(55002);
    const VF = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      UF = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      ZF = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      pF = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      uF = 1 / 32;
    const HF = 1e-6;

    function NF(FF, LF, yF, EF) {
      let {
        origin: VF,
        across: UF,
        down: ZF,
        texture: pF,
        rect: [uF, NF, rF, AF],
        shade: CF
      } = EF;
      const JF = UF.x * ZF.y - UF.y * ZF.x;
      if (Math.abs(JF) < 1e-9) return;
      const GF = [VF.x, VF.x + UF.x, VF.x + ZF.x, VF.x + UF.x + ZF.x],
        eF = [VF.y, VF.y + UF.y, VF.y + ZF.y, VF.y + UF.y + ZF.y],
        bF = Math.max(0, Math.floor(Math.min(...GF))),
        vF = Math.min(yF - 1, Math.ceil(Math.max(...GF))),
        QF = Math.max(0, Math.floor(Math.min(...eF))),
        MF = Math.min(yF - 1, Math.ceil(Math.max(...eF)));
      for (let wF = QF; wF <= MF; wF++)
        for (let EF = bF; EF <= vF; EF++) {
          const GF = EF + .5 - VF.x,
            eF = wF + .5 - VF.y,
            bF = (GF * ZF.y - eF * ZF.x) / JF,
            vF = (UF.x * eF - UF.y * GF) / JF;
          if (bF < -HF || bF > 1 + HF || vF < -HF || vF > 1 + HF) continue;
          const QF = wF * yF + EF;
          LF[QF] = 1;
          const MF = uF + Math.min(Math.max(bF, 0), 1) * (rF - uF),
            aF = NF + Math.min(Math.max(vF, 0), 1) * (AF - NF),
            RF = Math.min(pF.width - 1, Math.floor(MF * pF.width)),
            qF = 4 * (Math.min(pF.height - 1, Math.floor(aF * pF.height)) * pF.width + RF),
            gF = pF.pixels[qF + 3] / 255;
          if (0 === gF) continue;
          const fF = 4 * QF,
            tF = FF[fF + 3] / 255 * (1 - gF),
            XF = gF + tF;
          for (let LF = 0; LF < 3; LF++) FF[fF + LF] = (pF.pixels[qF + LF] * CF * gF + FF[fF + LF] * tF) / XF;
          FF[fF + 3] = 255 * XF
        }
    }
    var rF = yF(44432),
      AF = yF(44436);
    const CF = new Map,
      JF = new Map,
      GF = new Map,
      eF = new Map;

    function bF() {
      CF.clear(), JF.clear(), GF.clear(), eF.clear()
    }

    function vF(FF, LF, yF) {
      return `${LF}|${yF}|${FF}`
    }

    function QF(FF, LF, yF) {
      let EF = FF.get(LF);
      return void 0 === EF && (EF = yF().catch((yF => {
        throw FF.delete(LF), yF
      })), FF.set(LF, EF)), EF
    }

    function MF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return JF.get(vF(FF, LF, yF))
    }

    function wF(FF, LF, yF, EF) {
      const VF = vF(FF, LF, yF);
      return QF(CF, VF, (async () => {
        const UF = await RF(EF(FF), LF, yF);
        return JF.set(VF, UF), UF
      }))
    }

    function aF(FF, LF, yF, EF) {
      return QF(GF, vF(FF, LF, yF), (async () => {
        const VF = EF(FF),
          UF = await (0, rF.b)(VF, LF, yF);
        if (null !== UF) return UF;
        const ZF = await RF(VF, LF, yF);
        return (0, AF.v)("encodeMs", (() => ZF.toDataURL()))
      }))
    }
    async function RF(FF, LF, yF) {
      let {
        top: HF,
        left: rF,
        right: CF,
        itemType: JF
      } = FF;
      const [GF, eF, bF] = await Promise.all([qF(HF), qF(rF), qF(CF)]);
      return (0, AF.p)(!1), (0, AF.v)("rasterMs", (() => {
        const FF = function(FF, LF, yF, VF) {
            const UF = (0, EF.j)(yF, VF),
              ZF = UF * EF.c.across,
              pF = UF * EF.c.down,
              HF = UF * EF.c.up,
              rF = Math.max(...LF.boxes.map((FF => FF[4]))),
              AF = yF / 2,
              CF = pF + (yF - pF - pF - rF * HF) / 2,
              JF = (FF, LF, yF) => ({
                x: AF + (FF - yF) * ZF,
                y: CF - pF + (FF + yF) * pF + (rF - LF) * HF
              }),
              GF = (FF, yF, EF, VF, UF, ZF) => ({
                origin: FF,
                across: {
                  x: yF.x - FF.x,
                  y: yF.y - FF.y
                },
                down: {
                  x: EF.x - FF.x,
                  y: EF.y - FF.y
                },
                texture: VF,
                rect: LF.cropFaces ? UF : [0, 0, 1, 1],
                shade: ZF
              }),
              eF = new Uint8ClampedArray(yF * yF * 4),
              bF = new Uint8Array(yF * yF),
              vF = EF.f;
            for (const [EF, QF, MF, wF, aF, RF] of LF.boxes) {
              const VF = GF(JF(wF, aF, RF), JF(wF, aF, MF), JF(wF, QF, RF), FF.right, LF.frameEdges ? [0, 1 - aF, uF, 1 - QF] : [1 - RF, 1 - aF, 1 - MF, 1 - QF], vF.right),
                UF = GF(JF(EF, aF, RF), JF(wF, aF, RF), JF(EF, QF, RF), FF.left, [EF, 1 - aF, wF, 1 - QF], vF.left),
                ZF = GF(JF(EF, aF, MF), JF(wF, aF, MF), JF(EF, aF, RF), FF.top, LF.frameEdges ? [EF, 1 - uF, wF, 1] : [EF, MF, wF, RF], vF.top);
              for (const FF of [VF, UF, ZF]) NF(eF, bF, yF, FF)
            }
            return (0, EF.l)(eF, yF, VF, (FF => 1 === bF[FF])), eF
          }({
            top: GF,
            left: eF,
            right: bF
          }, function(FF) {
            return "SlabBlock" === FF ? UF : "PaneBlock" === FF ? pF : "StairsBlock" === FF ? ZF : VF
          }(JF), LF, yF),
          HF = document.createElement("canvas");
        HF.width = LF, HF.height = LF;
        const rF = HF.getContext("2d", {
          willReadFrequently: !0
        });
        if (!rF) throw new Error("Failed to get 2D context");
        return rF.putImageData(new ImageData(FF, LF, LF), 0, 0), HF
      }))
    }

    function qF(FF) {
      return QF(eF, FF, (async () => {
        const LF = await (0, rF.j)(FF);
        return (0, AF.v)("textureMs", (() => {
          const FF = document.createElement("canvas");
          FF.width = LF.width, FF.height = LF.height;
          const yF = FF.getContext("2d", {
            willReadFrequently: !0
          });
          if (!yF) throw new Error("Failed to get 2D context");
          return yF.drawImage(LF, 0, 0), {
            width: LF.width,
            height: LF.height,
            pixels: yF.getImageData(0, 0, LF.width, LF.height).data
          }
        }))
      }))
    }
  },
  55002: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      f: () => uF,
      j: () => ZF,
      l: () => AF,
      o: () => HF
    });
    const EF = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      VF = .6,
      UF = {
        width: 2 * EF.across,
        height: 2 * EF.down + EF.up
      };

    function ZF(FF, LF) {
      const yF = LF > 0 ? LF + 1 : 0,
        ZF = FF * VF - LF / EF.across;
      return Math.max(0, Math.min(ZF, (FF - 2 * yF) / UF.height))
    }
    const pF = [15, 15, 15],
      uF = {
        top: 1,
        left: .85,
        right: .7
      };

    function HF(FF, LF, yF, EF) {
      const {
        vertices: VF,
        uvs: pF,
        indices: uF,
        shades: HF
      } = FF, NF = function(FF, LF) {
        const yF = ZF(FF, LF),
          EF = UF.width * yF,
          VF = UF.height * yF;
        return {
          left: (FF - EF) / 2,
          top: (FF - VF) / 2,
          width: EF,
          height: VF
        }
      }(yF, EF), rF = new Float32Array(VF.length);
      for (let UF = 0; UF < VF.length; UF += 3) rF[UF] = NF.left + VF[UF] * NF.width, rF[UF + 1] = NF.top + VF[UF + 1] * NF.height, rF[UF + 2] = VF[UF + 2];
      const CF = new Float32Array(yF * yF).fill(-1 / 0),
        JF = new Uint8ClampedArray(yF * yF * 4),
        GF = 255 * FF.alphaCutoff;
      for (let UF = 0; UF < uF.length; UF += 3) {
        const [FF, EF, VF] = [uF[UF], uF[UF + 1], uF[UF + 2]], [ZF, NF, AF] = [3 * FF, 3 * EF, 3 * VF], [eF, bF, vF, QF, MF, wF] = [rF[ZF], rF[ZF + 1], rF[NF], rF[NF + 1], rF[AF], rF[AF + 1]], aF = (vF - eF) * (wF - bF) - (MF - eF) * (QF - bF);
        if (Math.abs(aF) < 1e-9) continue;
        const RF = HF[UF / 3],
          [qF, gF, fF, tF, XF, kF] = [pF[2 * FF], pF[2 * FF + 1], pF[2 * EF], pF[2 * EF + 1], pF[2 * VF], pF[2 * VF + 1]],
          PF = Math.max(0, Math.floor(Math.min(eF, vF, MF))),
          nF = Math.min(yF - 1, Math.ceil(Math.max(eF, vF, MF))),
          IF = Math.max(0, Math.floor(Math.min(bF, QF, wF))),
          DF = Math.min(yF - 1, Math.ceil(Math.max(bF, QF, wF)));
        for (let UF = IF; UF <= DF; UF++)
          for (let FF = PF; FF <= nF; FF++) {
            const [EF, VF] = [FF + .5, UF + .5], pF = ((EF - eF) * (wF - bF) - (MF - eF) * (VF - bF)) / aF, uF = ((vF - eF) * (VF - bF) - (EF - eF) * (QF - bF)) / aF, HF = 1 - pF - uF;
            if (HF < 0 || pF < 0 || uF < 0) continue;
            const PF = HF * rF[ZF + 2] + pF * rF[NF + 2] + uF * rF[AF + 2],
              nF = UF * yF + FF;
            if (PF <= CF[nF]) continue;
            const IF = Math.max(0, Math.min(LF.width - 1, Math.floor((HF * qF + pF * fF + uF * XF) * LF.width))),
              DF = 4 * (Math.max(0, Math.min(LF.height - 1, Math.floor((HF * gF + pF * tF + uF * kF) * LF.height))) * LF.width + IF);
            LF.pixels[DF + 3] < GF || (CF[nF] = PF, JF[4 * nF] = LF.pixels[DF] * RF, JF[4 * nF + 1] = LF.pixels[DF + 1] * RF, JF[4 * nF + 2] = LF.pixels[DF + 2] * RF, JF[4 * nF + 3] = 255)
          }
      }
      return AF(JF, yF, EF), JF
    }
    let NF = NaN,
      rF = new Int32Array(0);

    function AF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LF => 0 !== FF[4 * LF + 3];
      const VF = new Uint8Array(LF * LF);
      for (let pF = 0; pF < LF * LF; pF++) VF[pF] = EF(pF) ? 1 : 0;
      const UF = (FF, yF) => FF >= 0 && yF >= 0 && FF < LF && yF < LF && 0 === VF[yF * LF + FF],
        ZF = new Float32Array(LF * LF).fill(1 / 0),
        uF = function(FF) {
          if (FF !== NF) {
            const LF = Math.ceil(FF + 1),
              yF = [];
            for (let EF = -LF; EF <= LF; EF++)
              for (let VF = -LF; VF <= LF; VF++) {
                const LF = VF * VF + EF * EF;
                LF > 0 && LF < (FF + 1) ** 2 && yF.push(VF, EF, LF)
              }
            NF = FF, rF = Int32Array.from(yF)
          }
          return rF
        }(yF);
      for (let pF = 0; pF < LF; pF++)
        for (let FF = 0; FF < LF; FF++) {
          if (1 === VF[pF * LF + FF] && (UF(FF - 1, pF) || UF(FF + 1, pF) || UF(FF, pF - 1) || UF(FF, pF + 1)))
            for (let yF = 0; yF < uF.length; yF += 3) {
              const EF = FF + uF[yF],
                VF = pF + uF[yF + 1];
              if (EF >= 0 && VF >= 0 && EF < LF && VF < LF) {
                const FF = VF * LF + EF;
                ZF[FF] = Math.min(ZF[FF], uF[yF + 2])
              }
            }
        }
      for (let HF = 0; HF < LF * LF; HF++) 1 !== VF[HF] && ZF[HF] !== 1 / 0 && (FF.set(pF, 4 * HF), FF[4 * HF + 3] = Math.round(255 * Math.min(1, yF + 1 - Math.sqrt(ZF[HF]))))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
export const id = 1;
export const ids = [1];
export const modules = {
  65269: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      drawBlockIcon: () => Ck,
      drawBlockIconUrl: () => Rk,
      getDrawnBlockIcon: () => qk,
      resetBlockIconDrawingForTests: () => gk
    });
    var Qk = Gk(54978);
    const hk = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      ck = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      xk = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      Hk = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      Jk = 1 / 32;
    const dk = 1e-6;

    function Zk(kk, mk, Gk, Qk) {
      let {
        origin: hk,
        across: ck,
        down: xk,
        texture: Hk,
        rect: [Jk, Zk, jk, Mk],
        shade: nk
      } = Qk;
      const ek = ck.x * xk.y - ck.y * xk.x;
      if (Math.abs(ek) < 1e-9) return;
      const Xk = [hk.x, hk.x + ck.x, hk.x + xk.x, hk.x + ck.x + xk.x],
        Uk = [hk.y, hk.y + ck.y, hk.y + xk.y, hk.y + ck.y + xk.y],
        gk = Math.max(0, Math.floor(Math.min(...Xk))),
        lk = Math.min(Gk - 1, Math.ceil(Math.max(...Xk))),
        pk = Math.max(0, Math.floor(Math.min(...Uk))),
        qk = Math.min(Gk - 1, Math.ceil(Math.max(...Uk)));
      for (let Ck = pk; Ck <= qk; Ck++)
        for (let Qk = gk; Qk <= lk; Qk++) {
          const Xk = Qk + .5 - hk.x,
            Uk = Ck + .5 - hk.y,
            gk = (Xk * xk.y - Uk * xk.x) / ek,
            lk = (ck.x * Uk - ck.y * Xk) / ek;
          if (gk < -dk || gk > 1 + dk || lk < -dk || lk > 1 + dk) continue;
          const pk = Ck * Gk + Qk;
          mk[pk] = 1;
          const qk = Jk + Math.min(Math.max(gk, 0), 1) * (jk - Jk),
            Rk = Zk + Math.min(Math.max(lk, 0), 1) * (Mk - Zk),
            Pk = Math.min(Hk.width - 1, Math.floor(qk * Hk.width)),
            Lk = 4 * (Math.min(Hk.height - 1, Math.floor(Rk * Hk.height)) * Hk.width + Pk),
            ik = Hk.pixels[Lk + 3] / 255;
          if (0 === ik) continue;
          const Ik = 4 * pk,
            Tk = kk[Ik + 3] / 255 * (1 - ik),
            vk = ik + Tk;
          for (let mk = 0; mk < 3; mk++) kk[Ik + mk] = (Hk.pixels[Lk + mk] * nk * ik + kk[Ik + mk] * Tk) / vk;
          kk[Ik + 3] = 255 * vk
        }
    }
    var jk = Gk(44348),
      Mk = Gk(44350);
    const nk = new Map,
      ek = new Map,
      Xk = new Map,
      Uk = new Map;

    function gk() {
      nk.clear(), ek.clear(), Xk.clear(), Uk.clear()
    }

    function lk(kk, mk, Gk) {
      return `${mk}|${Gk}|${kk}`
    }

    function pk(kk, mk, Gk) {
      let Qk = kk.get(mk);
      return void 0 === Qk && (Qk = Gk().catch((Gk => {
        throw kk.delete(mk), Gk
      })), kk.set(mk, Qk)), Qk
    }

    function qk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return ek.get(lk(kk, mk, Gk))
    }

    function Ck(kk, mk, Gk, Qk) {
      const hk = lk(kk, mk, Gk);
      return pk(nk, hk, (async () => {
        const ck = await Pk(Qk(kk), mk, Gk);
        return ek.set(hk, ck), ck
      }))
    }

    function Rk(kk, mk, Gk, Qk) {
      return pk(Xk, lk(kk, mk, Gk), (async () => {
        const hk = Qk(kk),
          ck = await (0, jk.c)(hk, mk, Gk);
        if (null !== ck) return ck;
        const xk = await Pk(hk, mk, Gk);
        return (0, Mk.s)("encodeMs", (() => xk.toDataURL()))
      }))
    }
    async function Pk(kk, mk, Gk) {
      let {
        top: dk,
        left: jk,
        right: nk,
        itemType: ek
      } = kk;
      const [Xk, Uk, gk] = await Promise.all([Lk(dk), Lk(jk), Lk(nk)]);
      return (0, Mk.m)(!1), (0, Mk.s)("rasterMs", (() => {
        const kk = function(kk, mk, Gk, hk) {
            const ck = (0, Qk.h)(Gk, hk),
              xk = ck * Qk.e.across,
              Hk = ck * Qk.e.down,
              dk = ck * Qk.e.up,
              jk = Math.max(...mk.boxes.map((kk => kk[4]))),
              Mk = Gk / 2,
              nk = Hk + (Gk - Hk - Hk - jk * dk) / 2,
              ek = (kk, mk, Gk) => ({
                x: Mk + (kk - Gk) * xk,
                y: nk - Hk + (kk + Gk) * Hk + (jk - mk) * dk
              }),
              Xk = (kk, Gk, Qk, hk, ck, xk) => ({
                origin: kk,
                across: {
                  x: Gk.x - kk.x,
                  y: Gk.y - kk.y
                },
                down: {
                  x: Qk.x - kk.x,
                  y: Qk.y - kk.y
                },
                texture: hk,
                rect: mk.cropFaces ? ck : [0, 0, 1, 1],
                shade: xk
              }),
              Uk = new Uint8ClampedArray(Gk * Gk * 4),
              gk = new Uint8Array(Gk * Gk),
              lk = Qk.g;
            for (const [Qk, pk, qk, Ck, Rk, Pk] of mk.boxes) {
              const hk = Xk(ek(Ck, Rk, Pk), ek(Ck, Rk, qk), ek(Ck, pk, Pk), kk.right, mk.frameEdges ? [0, 1 - Rk, Jk, 1 - pk] : [1 - Pk, 1 - Rk, 1 - qk, 1 - pk], lk.right),
                ck = Xk(ek(Qk, Rk, Pk), ek(Ck, Rk, Pk), ek(Qk, pk, Pk), kk.left, [Qk, 1 - Rk, Ck, 1 - pk], lk.left),
                xk = Xk(ek(Qk, Rk, qk), ek(Ck, Rk, qk), ek(Qk, Rk, Pk), kk.top, mk.frameEdges ? [Qk, 1 - Jk, Ck, 1] : [Qk, qk, Ck, Pk], lk.top);
              for (const kk of [hk, ck, xk]) Zk(Uk, gk, Gk, kk)
            }
            return (0, Qk.j)(Uk, Gk, hk, (kk => 1 === gk[kk])), Uk
          }({
            top: Xk,
            left: Uk,
            right: gk
          }, function(kk) {
            return "SlabBlock" === kk ? ck : "PaneBlock" === kk ? Hk : "StairsBlock" === kk ? xk : hk
          }(ek), mk, Gk),
          dk = document.createElement("canvas");
        dk.width = mk, dk.height = mk;
        const jk = dk.getContext("2d", {
          willReadFrequently: !0
        });
        if (!jk) throw new Error("Failed to get 2D context");
        return jk.putImageData(new ImageData(kk, mk, mk), 0, 0), dk
      }))
    }

    function Lk(kk) {
      return pk(Uk, kk, (async () => {
        const mk = await (0, jk.i)(kk);
        return (0, Mk.s)("textureMs", (() => {
          const kk = document.createElement("canvas");
          kk.width = mk.width, kk.height = mk.height;
          const Gk = kk.getContext("2d", {
            willReadFrequently: !0
          });
          if (!Gk) throw new Error("Failed to get 2D context");
          return Gk.drawImage(mk, 0, 0), {
            width: mk.width,
            height: mk.height,
            pixels: Gk.getImageData(0, 0, mk.width, mk.height).data
          }
        }))
      }))
    }
  },
  54978: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      g: () => Jk,
      h: () => xk,
      j: () => Mk,
      k: () => dk
    });
    const Qk = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      hk = .6,
      ck = {
        width: 2 * Qk.across,
        height: 2 * Qk.down + Qk.up
      };

    function xk(kk, mk) {
      const Gk = mk > 0 ? mk + 1 : 0,
        xk = kk * hk - mk / Qk.across;
      return Math.max(0, Math.min(xk, (kk - 2 * Gk) / ck.height))
    }
    const Hk = [15, 15, 15],
      Jk = {
        top: 1,
        left: .85,
        right: .7
      };

    function dk(kk, mk, Gk, Qk) {
      const {
        vertices: hk,
        uvs: Hk,
        indices: Jk,
        shades: dk
      } = kk, Zk = function(kk, mk) {
        const Gk = xk(kk, mk),
          Qk = ck.width * Gk,
          hk = ck.height * Gk;
        return {
          left: (kk - Qk) / 2,
          top: (kk - hk) / 2,
          width: Qk,
          height: hk
        }
      }(Gk, Qk), jk = new Float32Array(hk.length);
      for (let ck = 0; ck < hk.length; ck += 3) jk[ck] = Zk.left + hk[ck] * Zk.width, jk[ck + 1] = Zk.top + hk[ck + 1] * Zk.height, jk[ck + 2] = hk[ck + 2];
      const nk = new Float32Array(Gk * Gk).fill(-1 / 0),
        ek = new Uint8ClampedArray(Gk * Gk * 4),
        Xk = 255 * kk.alphaCutoff;
      for (let ck = 0; ck < Jk.length; ck += 3) {
        const [kk, Qk, hk] = [Jk[ck], Jk[ck + 1], Jk[ck + 2]], [xk, Zk, Mk] = [3 * kk, 3 * Qk, 3 * hk], [Uk, gk, lk, pk, qk, Ck] = [jk[xk], jk[xk + 1], jk[Zk], jk[Zk + 1], jk[Mk], jk[Mk + 1]], Rk = (lk - Uk) * (Ck - gk) - (qk - Uk) * (pk - gk);
        if (Math.abs(Rk) < 1e-9) continue;
        const Pk = dk[ck / 3],
          [Lk, ik, Ik, Tk, vk, Sk] = [Hk[2 * kk], Hk[2 * kk + 1], Hk[2 * Qk], Hk[2 * Qk + 1], Hk[2 * hk], Hk[2 * hk + 1]],
          uk = Math.max(0, Math.floor(Math.min(Uk, lk, qk))),
          Dk = Math.min(Gk - 1, Math.ceil(Math.max(Uk, lk, qk))),
          ak = Math.max(0, Math.floor(Math.min(gk, pk, Ck))),
          wk = Math.min(Gk - 1, Math.ceil(Math.max(gk, pk, Ck)));
        for (let ck = ak; ck <= wk; ck++)
          for (let kk = uk; kk <= Dk; kk++) {
            const [Qk, hk] = [kk + .5, ck + .5], Hk = ((Qk - Uk) * (Ck - gk) - (qk - Uk) * (hk - gk)) / Rk, Jk = ((lk - Uk) * (hk - gk) - (Qk - Uk) * (pk - gk)) / Rk, dk = 1 - Hk - Jk;
            if (dk < 0 || Hk < 0 || Jk < 0) continue;
            const uk = dk * jk[xk + 2] + Hk * jk[Zk + 2] + Jk * jk[Mk + 2],
              Dk = ck * Gk + kk;
            if (uk <= nk[Dk]) continue;
            const ak = Math.max(0, Math.min(mk.width - 1, Math.floor((dk * Lk + Hk * Ik + Jk * vk) * mk.width))),
              wk = 4 * (Math.max(0, Math.min(mk.height - 1, Math.floor((dk * ik + Hk * Tk + Jk * Sk) * mk.height))) * mk.width + ak);
            mk.pixels[wk + 3] < Xk || (nk[Dk] = uk, ek[4 * Dk] = mk.pixels[wk] * Pk, ek[4 * Dk + 1] = mk.pixels[wk + 1] * Pk, ek[4 * Dk + 2] = mk.pixels[wk + 2] * Pk, ek[4 * Dk + 3] = 255)
          }
      }
      return Mk(ek, Gk, Qk), ek
    }
    let Zk = NaN,
      jk = new Int32Array(0);

    function Mk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mk => 0 !== kk[4 * mk + 3];
      const hk = new Uint8Array(mk * mk);
      for (let Hk = 0; Hk < mk * mk; Hk++) hk[Hk] = Qk(Hk) ? 1 : 0;
      const ck = (kk, Gk) => kk >= 0 && Gk >= 0 && kk < mk && Gk < mk && 0 === hk[Gk * mk + kk],
        xk = new Float32Array(mk * mk).fill(1 / 0),
        Jk = function(kk) {
          if (kk !== Zk) {
            const mk = Math.ceil(kk + 1),
              Gk = [];
            for (let Qk = -mk; Qk <= mk; Qk++)
              for (let hk = -mk; hk <= mk; hk++) {
                const mk = hk * hk + Qk * Qk;
                mk > 0 && mk < (kk + 1) ** 2 && Gk.push(hk, Qk, mk)
              }
            Zk = kk, jk = Int32Array.from(Gk)
          }
          return jk
        }(Gk);
      for (let Hk = 0; Hk < mk; Hk++)
        for (let kk = 0; kk < mk; kk++) {
          if (1 === hk[Hk * mk + kk] && (ck(kk - 1, Hk) || ck(kk + 1, Hk) || ck(kk, Hk - 1) || ck(kk, Hk + 1)))
            for (let Gk = 0; Gk < Jk.length; Gk += 3) {
              const Qk = kk + Jk[Gk],
                hk = Hk + Jk[Gk + 1];
              if (Qk >= 0 && hk >= 0 && Qk < mk && hk < mk) {
                const kk = hk * mk + Qk;
                xk[kk] = Math.min(xk[kk], Jk[Gk + 2])
              }
            }
        }
      for (let dk = 0; dk < mk * mk; dk++) 1 !== hk[dk] && xk[dk] !== 1 / 0 && (kk.set(Hk, 4 * dk), kk[4 * dk + 3] = Math.round(255 * Math.min(1, Gk + 1 - Math.sqrt(xk[dk]))))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
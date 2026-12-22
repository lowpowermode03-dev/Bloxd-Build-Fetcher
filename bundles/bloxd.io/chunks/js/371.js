export const id = 371;
export const ids = [371];
export const modules = {
  54992: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      _IESTextureLoader: () => Hk
    });
    var Qk = Gk(43515);

    function hk(kk) {
      return kk.split(" ").filter((kk => "" !== kk)).map((kk => parseFloat(kk)))
    }

    function ck(kk, mk, Gk) {
      for (; Gk.length !== mk;) {
        const mk = hk(kk.lines[kk.index++]);
        Gk.push(...mk)
      }
    }

    function xk(kk, mk, Gk) {
      let hk = 0,
        ck = 0,
        xk = 0,
        Hk = 0,
        Jk = 0,
        dk = 0;
      for (let Qk = 0; Qk < kk.numberOfHorizontalAngles - 1; Qk++)
        if (Gk < kk.horizontalAngles[Qk + 1] || Qk === kk.numberOfHorizontalAngles - 2) {
          ck = Qk, xk = kk.horizontalAngles[Qk], Hk = kk.horizontalAngles[Qk + 1];
          break
        } for (let Qk = 0; Qk < kk.numberOfVerticalAngles - 1; Qk++)
        if (mk < kk.verticalAngles[Qk + 1] || Qk === kk.numberOfVerticalAngles - 2) {
          hk = Qk, Jk = kk.verticalAngles[Qk], dk = kk.verticalAngles[Qk + 1];
          break
        } const Zk = Hk - xk,
        jk = dk - Jk;
      if (0 === jk) return 0;
      const Mk = 0 === Zk ? 0 : (Gk - xk) / Zk,
        nk = (mk - Jk) / jk,
        ek = 0 === Zk ? ck : ck + 1,
        Xk = (0, Qk.k)(kk.candelaValues[ck][hk], kk.candelaValues[ek][hk], Mk),
        Uk = (0, Qk.k)(kk.candelaValues[ck][hk + 1], kk.candelaValues[ek][hk + 1], Mk);
      return (0, Qk.k)(Xk, Uk, nk)
    }
    class Hk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(kk, mk, Gk) {
        const Qk = function(kk) {
          const mk = {
              lines: new TextDecoder("utf-8").decode(kk).split("\n"),
              index: 0
            },
            Gk = {
              version: mk.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (mk.index = 1; mk.lines.length > 0 && !mk.lines[mk.index].includes("TILT=");) mk.index++;
          mk.lines[mk.index].includes("INCLUDE"), mk.index++;
          const Qk = hk(mk.lines[mk.index++]);
          Gk.numberOfLights = Qk[0], Gk.lumensPerLamp = Qk[1], Gk.numberOfVerticalAngles = Qk[3], Gk.numberOfHorizontalAngles = Qk[4], Gk.photometricType = Qk[5], Gk.unitsType = Qk[6], Gk.width = Qk[7], Gk.length = Qk[8], Gk.height = Qk[9], mk.index++;
          for (let hk = 0; hk < Gk.numberOfHorizontalAngles; hk++) Gk.candelaValues[hk] = [];
          ck(mk, Gk.numberOfVerticalAngles, Gk.verticalAngles), ck(mk, Gk.numberOfHorizontalAngles, Gk.horizontalAngles);
          for (let hk = 0; hk < Gk.numberOfHorizontalAngles; hk++) ck(mk, Gk.numberOfVerticalAngles, Gk.candelaValues[hk]);
          let Hk = -1;
          for (let hk = 0; hk < Gk.numberOfHorizontalAngles; hk++)
            for (let kk = 0; kk < Gk.numberOfVerticalAngles; kk++) Hk = Math.max(Hk, Gk.candelaValues[hk][kk]);
          if (Hk > 0)
            for (let hk = 0; hk < Gk.numberOfHorizontalAngles; hk++)
              for (let kk = 0; kk < Gk.numberOfVerticalAngles; kk++) Gk.candelaValues[hk][kk] /= Hk;
          const Jk = 180,
            dk = 360,
            Zk = new Float32Array(64800),
            jk = Gk.horizontalAngles[0],
            Mk = Gk.horizontalAngles[Gk.numberOfHorizontalAngles - 1];
          for (let hk = 0; hk < 64800; hk++) {
            let kk = hk % dk;
            const mk = Math.floor(hk / dk);
            Mk - jk !== 0 && (kk < jk || kk >= Mk) && (kk %= 2 * Mk, kk > Mk && (kk = 2 * Mk - kk)), Zk[mk + kk * Jk] = xk(Gk, mk, kk)
          }
          return {
            width: 180,
            height: 1,
            data: Zk
          }
        }(new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength));
        Gk(Qk.width, Qk.height, !!mk.useMipMaps, !1, (() => {
          const kk = mk.rU();
          mk.type = 1, mk.format = 6, mk._gammaSpace = !1, kk._uploadDataToTextureDirectly(mk, Qk.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
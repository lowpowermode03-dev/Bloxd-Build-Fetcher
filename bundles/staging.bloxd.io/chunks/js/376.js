export const id = 376;
export const ids = [376];
export const modules = {
  55786: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      _IESTextureLoader: () => Bm
    });
    var dm = Um(44246);

    function xm(mm) {
      return mm.split(" ").filter((mm => "" !== mm)).map((mm => parseFloat(mm)))
    }

    function Am(mm, Hm, Um) {
      for (; Um.length !== Hm;) {
        const Hm = xm(mm.lines[mm.index++]);
        Um.push(...Hm)
      }
    }

    function Dm(mm, Hm, Um) {
      let xm = 0,
        Am = 0,
        Dm = 0,
        Bm = 0,
        Pm = 0,
        Lm = 0;
      for (let dm = 0; dm < mm.numberOfHorizontalAngles - 1; dm++)
        if (Um < mm.horizontalAngles[dm + 1] || dm === mm.numberOfHorizontalAngles - 2) {
          Am = dm, Dm = mm.horizontalAngles[dm], Bm = mm.horizontalAngles[dm + 1];
          break
        } for (let dm = 0; dm < mm.numberOfVerticalAngles - 1; dm++)
        if (Hm < mm.verticalAngles[dm + 1] || dm === mm.numberOfVerticalAngles - 2) {
          xm = dm, Pm = mm.verticalAngles[dm], Lm = mm.verticalAngles[dm + 1];
          break
        } const Fm = Bm - Dm,
        hm = Lm - Pm;
      if (0 === hm) return 0;
      const bm = 0 === Fm ? 0 : (Um - Dm) / Fm,
        am = (Hm - Pm) / hm,
        km = 0 === Fm ? Am : Am + 1,
        Rm = (0, dm.g)(mm.candelaValues[Am][xm], mm.candelaValues[km][xm], bm),
        lm = (0, dm.g)(mm.candelaValues[Am][xm + 1], mm.candelaValues[km][xm + 1], bm);
      return (0, dm.g)(Rm, lm, am)
    }
    class Bm {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(mm, Hm, Um) {
        const dm = function(mm) {
          const Hm = {
              lines: new TextDecoder("utf-8").decode(mm).split("\n"),
              index: 0
            },
            Um = {
              version: Hm.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Hm.index = 1; Hm.lines.length > 0 && !Hm.lines[Hm.index].includes("TILT=");) Hm.index++;
          Hm.lines[Hm.index].includes("INCLUDE"), Hm.index++;
          const dm = xm(Hm.lines[Hm.index++]);
          Um.numberOfLights = dm[0], Um.lumensPerLamp = dm[1], Um.numberOfVerticalAngles = dm[3], Um.numberOfHorizontalAngles = dm[4], Um.photometricType = dm[5], Um.unitsType = dm[6], Um.width = dm[7], Um.length = dm[8], Um.height = dm[9], Hm.index++;
          for (let xm = 0; xm < Um.numberOfHorizontalAngles; xm++) Um.candelaValues[xm] = [];
          Am(Hm, Um.numberOfVerticalAngles, Um.verticalAngles), Am(Hm, Um.numberOfHorizontalAngles, Um.horizontalAngles);
          for (let xm = 0; xm < Um.numberOfHorizontalAngles; xm++) Am(Hm, Um.numberOfVerticalAngles, Um.candelaValues[xm]);
          let Bm = -1;
          for (let xm = 0; xm < Um.numberOfHorizontalAngles; xm++)
            for (let mm = 0; mm < Um.numberOfVerticalAngles; mm++) Bm = Math.max(Bm, Um.candelaValues[xm][mm]);
          if (Bm > 0)
            for (let xm = 0; xm < Um.numberOfHorizontalAngles; xm++)
              for (let mm = 0; mm < Um.numberOfVerticalAngles; mm++) Um.candelaValues[xm][mm] /= Bm;
          const Pm = 180,
            Lm = 360,
            Fm = new Float32Array(64800),
            hm = Um.horizontalAngles[0],
            bm = Um.horizontalAngles[Um.numberOfHorizontalAngles - 1];
          for (let xm = 0; xm < 64800; xm++) {
            let mm = xm % Lm;
            const Hm = Math.floor(xm / Lm);
            bm - hm !== 0 && (mm < hm || mm >= bm) && (mm %= 2 * bm, mm > bm && (mm = 2 * bm - mm)), Fm[Hm + mm * Pm] = Dm(Um, Hm, mm)
          }
          return {
            width: 180,
            height: 1,
            data: Fm
          }
        }(new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength));
        Um(dm.width, dm.height, !!Hm.useMipMaps, !1, (() => {
          const mm = Hm.JR();
          Hm.type = 1, Hm.format = 6, Hm._gammaSpace = !1, mm._uploadDataToTextureDirectly(Hm, dm.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
export const id = 378;
export const ids = [378];
export const modules = {
  55511: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      _IESTextureLoader: () => gm
    });
    var am = Qm(43891);

    function Xm(mm) {
      return mm.split(" ").filter((mm => "" !== mm)).map((mm => parseFloat(mm)))
    }

    function Om(mm, xm, Qm) {
      for (; Qm.length !== xm;) {
        const xm = Xm(mm.lines[mm.index++]);
        Qm.push(...xm)
      }
    }

    function nm(mm, xm, Qm) {
      let Xm = 0,
        Om = 0,
        nm = 0,
        gm = 0,
        Ym = 0,
        cm = 0;
      for (let am = 0; am < mm.numberOfHorizontalAngles - 1; am++)
        if (Qm < mm.horizontalAngles[am + 1] || am === mm.numberOfHorizontalAngles - 2) {
          Om = am, nm = mm.horizontalAngles[am], gm = mm.horizontalAngles[am + 1];
          break
        } for (let am = 0; am < mm.numberOfVerticalAngles - 1; am++)
        if (xm < mm.verticalAngles[am + 1] || am === mm.numberOfVerticalAngles - 2) {
          Xm = am, Ym = mm.verticalAngles[am], cm = mm.verticalAngles[am + 1];
          break
        } const Km = gm - nm,
        ym = cm - Ym;
      if (0 === ym) return 0;
      const em = 0 === Km ? 0 : (Qm - nm) / Km,
        Fm = (xm - Ym) / ym,
        bm = 0 === Km ? Om : Om + 1,
        Vm = (0, am.j)(mm.candelaValues[Om][Xm], mm.candelaValues[bm][Xm], em),
        Dm = (0, am.j)(mm.candelaValues[Om][Xm + 1], mm.candelaValues[bm][Xm + 1], em);
      return (0, am.j)(Vm, Dm, Fm)
    }
    class gm {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(mm, xm, Qm) {
        const am = function(mm) {
          const xm = {
              lines: new TextDecoder("utf-8").decode(mm).split("\n"),
              index: 0
            },
            Qm = {
              version: xm.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (xm.index = 1; xm.lines.length > 0 && !xm.lines[xm.index].includes("TILT=");) xm.index++;
          xm.lines[xm.index].includes("INCLUDE"), xm.index++;
          const am = Xm(xm.lines[xm.index++]);
          Qm.numberOfLights = am[0], Qm.lumensPerLamp = am[1], Qm.numberOfVerticalAngles = am[3], Qm.numberOfHorizontalAngles = am[4], Qm.photometricType = am[5], Qm.unitsType = am[6], Qm.width = am[7], Qm.length = am[8], Qm.height = am[9], xm.index++;
          for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++) Qm.candelaValues[Xm] = [];
          Om(xm, Qm.numberOfVerticalAngles, Qm.verticalAngles), Om(xm, Qm.numberOfHorizontalAngles, Qm.horizontalAngles);
          for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++) Om(xm, Qm.numberOfVerticalAngles, Qm.candelaValues[Xm]);
          let gm = -1;
          for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++)
            for (let mm = 0; mm < Qm.numberOfVerticalAngles; mm++) gm = Math.max(gm, Qm.candelaValues[Xm][mm]);
          if (gm > 0)
            for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++)
              for (let mm = 0; mm < Qm.numberOfVerticalAngles; mm++) Qm.candelaValues[Xm][mm] /= gm;
          const Ym = 180,
            cm = 360,
            Km = new Float32Array(64800),
            ym = Qm.horizontalAngles[0],
            em = Qm.horizontalAngles[Qm.numberOfHorizontalAngles - 1];
          for (let Xm = 0; Xm < 64800; Xm++) {
            let mm = Xm % cm;
            const xm = Math.floor(Xm / cm);
            em - ym !== 0 && (mm < ym || mm >= em) && (mm %= 2 * em, mm > em && (mm = 2 * em - mm)), Km[xm + mm * Ym] = nm(Qm, xm, mm)
          }
          return {
            width: 180,
            height: 1,
            data: Km
          }
        }(new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength));
        Qm(am.width, am.height, !!xm.useMipMaps, !1, (() => {
          const mm = xm.mD();
          xm.type = 1, xm.format = 6, xm._gammaSpace = !1, mm._uploadDataToTextureDirectly(xm, am.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
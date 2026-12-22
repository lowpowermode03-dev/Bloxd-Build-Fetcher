export const id = 371;
export const ids = [371];
export const modules = {
  55013: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      _IESTextureLoader: () => pF
    });
    var EF = yF(43583);

    function VF(FF) {
      return FF.split(" ").filter((FF => "" !== FF)).map((FF => parseFloat(FF)))
    }

    function UF(FF, LF, yF) {
      for (; yF.length !== LF;) {
        const LF = VF(FF.lines[FF.index++]);
        yF.push(...LF)
      }
    }

    function ZF(FF, LF, yF) {
      let VF = 0,
        UF = 0,
        ZF = 0,
        pF = 0,
        uF = 0,
        HF = 0;
      for (let EF = 0; EF < FF.numberOfHorizontalAngles - 1; EF++)
        if (yF < FF.horizontalAngles[EF + 1] || EF === FF.numberOfHorizontalAngles - 2) {
          UF = EF, ZF = FF.horizontalAngles[EF], pF = FF.horizontalAngles[EF + 1];
          break
        } for (let EF = 0; EF < FF.numberOfVerticalAngles - 1; EF++)
        if (LF < FF.verticalAngles[EF + 1] || EF === FF.numberOfVerticalAngles - 2) {
          VF = EF, uF = FF.verticalAngles[EF], HF = FF.verticalAngles[EF + 1];
          break
        } const NF = pF - ZF,
        rF = HF - uF;
      if (0 === rF) return 0;
      const AF = 0 === NF ? 0 : (yF - ZF) / NF,
        CF = (LF - uF) / rF,
        JF = 0 === NF ? UF : UF + 1,
        GF = (0, EF.h)(FF.candelaValues[UF][VF], FF.candelaValues[JF][VF], AF),
        eF = (0, EF.h)(FF.candelaValues[UF][VF + 1], FF.candelaValues[JF][VF + 1], AF);
      return (0, EF.h)(GF, eF, CF)
    }
    class pF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(FF, LF, yF) {
        const EF = function(FF) {
          const LF = {
              lines: new TextDecoder("utf-8").decode(FF).split("\n"),
              index: 0
            },
            yF = {
              version: LF.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (LF.index = 1; LF.lines.length > 0 && !LF.lines[LF.index].includes("TILT=");) LF.index++;
          LF.lines[LF.index].includes("INCLUDE"), LF.index++;
          const EF = VF(LF.lines[LF.index++]);
          yF.numberOfLights = EF[0], yF.lumensPerLamp = EF[1], yF.numberOfVerticalAngles = EF[3], yF.numberOfHorizontalAngles = EF[4], yF.photometricType = EF[5], yF.unitsType = EF[6], yF.width = EF[7], yF.length = EF[8], yF.height = EF[9], LF.index++;
          for (let VF = 0; VF < yF.numberOfHorizontalAngles; VF++) yF.candelaValues[VF] = [];
          UF(LF, yF.numberOfVerticalAngles, yF.verticalAngles), UF(LF, yF.numberOfHorizontalAngles, yF.horizontalAngles);
          for (let VF = 0; VF < yF.numberOfHorizontalAngles; VF++) UF(LF, yF.numberOfVerticalAngles, yF.candelaValues[VF]);
          let pF = -1;
          for (let VF = 0; VF < yF.numberOfHorizontalAngles; VF++)
            for (let FF = 0; FF < yF.numberOfVerticalAngles; FF++) pF = Math.max(pF, yF.candelaValues[VF][FF]);
          if (pF > 0)
            for (let VF = 0; VF < yF.numberOfHorizontalAngles; VF++)
              for (let FF = 0; FF < yF.numberOfVerticalAngles; FF++) yF.candelaValues[VF][FF] /= pF;
          const uF = 180,
            HF = 360,
            NF = new Float32Array(64800),
            rF = yF.horizontalAngles[0],
            AF = yF.horizontalAngles[yF.numberOfHorizontalAngles - 1];
          for (let VF = 0; VF < 64800; VF++) {
            let FF = VF % HF;
            const LF = Math.floor(VF / HF);
            AF - rF !== 0 && (FF < rF || FF >= AF) && (FF %= 2 * AF, FF > AF && (FF = 2 * AF - FF)), NF[LF + FF * uF] = ZF(yF, LF, FF)
          }
          return {
            width: 180,
            height: 1,
            data: NF
          }
        }(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength));
        yF(EF.width, EF.height, !!LF.useMipMaps, !1, (() => {
          const FF = LF.pG();
          LF.type = 1, LF.format = 6, LF._gammaSpace = !1, FF._uploadDataToTextureDirectly(LF, EF.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
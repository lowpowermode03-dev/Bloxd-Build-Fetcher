export const id = 103;
export const ids = [103];
export const modules = {
  9845: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      e: () => VF,
      g: () => EF,
      j: () => HF,
      n: () => NF,
      r: () => UF,
      v: () => ZF
    });
    const EF = 54 == yF.j ? [0, -.55, .15] : null,
      VF = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function UF(FF) {
      return `Car Dash ${FF} Silhouette`
    }

    function ZF(FF) {
      return pF(UF(FF))
    }

    function pF(FF) {
      return `INTERNAL_MESH_Dash ${FF.replace(/^Car Dash /,"")}`
    }
    const uF = 5;

    function HF(FF) {
      return `Car Dash Driver ${FF}`
    }

    function NF(FF) {
      return pF(HF(FF))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
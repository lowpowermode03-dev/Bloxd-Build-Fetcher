export const id = 106;
export const ids = [106];
export const modules = {
  10653: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      d: () => mD,
      f: () => cD,
      h: () => sD,
      k: () => ID,
      m: () => kD,
      p: () => TD
    });
    const cD = 56 == aD.j ? [0, -.55, .15] : null,
      mD = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function kD(DD) {
      return `Car Dash ${DD} Silhouette`
    }

    function TD(DD) {
      return vD(kD(DD))
    }

    function vD(DD) {
      return `INTERNAL_MESH_Dash ${DD.replace(/^Car Dash /,"")}`
    }
    const nD = 5;

    function sD(DD) {
      return `Car Dash Driver ${DD}`
    }

    function ID(DD) {
      return vD(sD(DD))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
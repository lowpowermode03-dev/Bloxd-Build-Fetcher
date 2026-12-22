export const id = 103;
export const ids = [103];
export const modules = {
  9683: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      f: () => XI,
      i: () => AI,
      m: () => GI,
      q: () => uI,
      t: () => aI,
      x: () => KI
    });
    const AI = 54 == eI.j ? [0, -.55, .15] : null,
      XI = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function aI(II) {
      return `Car Dash ${II} Silhouette`
    }

    function KI(II) {
      return SI(aI(II))
    }

    function SI(II) {
      return `INTERNAL_MESH_Dash ${II.replace(/^Car Dash /,"")}`
    }
    const fI = 5;

    function GI(II) {
      return `Car Dash Driver ${II}`
    }

    function uI(II) {
      return SI(GI(II))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
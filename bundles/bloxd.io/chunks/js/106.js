export const id = 106;
export const ids = [106];
export const modules = {
  10854: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC,
      g: () => wC,
      j: () => IC,
      m: () => GC,
      o: () => vC,
      p: () => cC,
      t: () => gC
    });
    const IC = 56 == zC.j ? [0, -.55, .15] : null,
      wC = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function cC(CC) {
      return `Car Dash ${CC} Silhouette`
    }

    function gC(CC) {
      return yC(cC(CC))
    }

    function yC(CC) {
      return `INTERNAL_MESH_Dash ${CC.replace(/^Car Dash /,"")}`
    }
    const kC = 5;

    function GC(CC) {
      return `Car Dash Driver ${CC}`
    }

    function vC(CC) {
      return yC(GC(CC))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
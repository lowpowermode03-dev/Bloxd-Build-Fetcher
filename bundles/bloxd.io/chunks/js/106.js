export const id = 106;
export const ids = [106];
export const modules = {
  10599: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym,
      e: () => Xm,
      h: () => am,
      k: () => cm,
      m: () => Km,
      q: () => Om,
      s: () => nm
    });
    const am = 56 == Qm.j ? [0, -.55, .15] : null,
      Xm = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Om(mm) {
      return `Car Dash ${mm} Silhouette`
    }

    function nm(mm) {
      return gm(Om(mm))
    }

    function gm(mm) {
      return `INTERNAL_MESH_Dash ${mm.replace(/^Car Dash /,"")}`
    }
    const Ym = 5;

    function cm(mm) {
      return `Car Dash Driver ${mm}`
    }

    function Km(mm) {
      return gm(cm(mm))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
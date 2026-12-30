export const id = 105;
export const ids = [105];
export const modules = {
  10615: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      f: () => xm,
      g: () => dm,
      j: () => Lm,
      k: () => Fm,
      m: () => Am,
      q: () => Dm
    });
    const dm = 56 == Um.j ? [0, -.55, .15] : null,
      xm = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Am(mm) {
      return `Car Dash ${mm} Silhouette`
    }

    function Dm(mm) {
      return Bm(Am(mm))
    }

    function Bm(mm) {
      return `INTERNAL_MESH_Dash ${mm.replace(/^Car Dash /,"")}`
    }
    const Pm = 5;

    function Lm(mm) {
      return `Car Dash Driver ${mm}`
    }

    function Fm(mm) {
      return Bm(Lm(mm))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
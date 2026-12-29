export const id = 105;
export const ids = [105];
export const modules = {
  10445: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      g: () => Vh,
      i: () => xh,
      l: () => Rh,
      p: () => nh,
      s: () => kh,
      t: () => Oh
    });
    const xh = 56 == Bh.j ? [0, -.55, .15] : null,
      Vh = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function kh(hh) {
      return `Car Dash ${hh} Silhouette`
    }

    function Oh(hh) {
      return vh(kh(hh))
    }

    function vh(hh) {
      return `INTERNAL_MESH_Dash ${hh.replace(/^Car Dash /,"")}`
    }
    const Zh = 5;

    function Rh(hh) {
      return `Car Dash Driver ${hh}`
    }

    function nh(hh) {
      return vh(Rh(hh))
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
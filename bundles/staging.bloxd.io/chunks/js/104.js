export const id = 104;
export const ids = [104];
export const modules = {
  10146: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      d: () => St,
      f: () => kt,
      g: () => Dt,
      j: () => dt,
      k: () => Nt,
      m: () => gt
    });
    const kt = 55 == Bt.j ? [0, -.55, .15] : null,
      St = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Nt(tt) {
      return `Car Dash ${tt} Silhouette`
    }

    function gt(tt) {
      return Lt(Nt(tt))
    }

    function Lt(tt) {
      return `INTERNAL_MESH_Dash ${tt.replace(/^Car Dash /,"")}`
    }
    const Yt = 5;

    function Dt(tt) {
      return `Car Dash Driver ${tt}`
    }

    function dt(tt) {
      return Lt(Dt(tt))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
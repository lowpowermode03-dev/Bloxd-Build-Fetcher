export const id = 23;
export const ids = [23];
export const modules = {
  66298: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => am
    });
    const am = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
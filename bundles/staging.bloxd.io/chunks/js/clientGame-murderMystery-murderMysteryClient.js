export const id = 25;
export const ids = [25];
export const modules = {
  66305: (mm, xm, Qm) => {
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
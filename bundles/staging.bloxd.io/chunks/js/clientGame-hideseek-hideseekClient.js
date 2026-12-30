export const id = 23;
export const ids = [23];
export const modules = {
  66125: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => sw
    });
    const sw = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
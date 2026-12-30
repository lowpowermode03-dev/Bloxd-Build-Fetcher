export const id = 23;
export const ids = [23];
export const modules = {
  66730: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => cD
    });
    const cD = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
export const id = 151;
export const ids = [151];
export const modules = {
  8726: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => FD,
      D: () => kD,
      E: () => vD,
      H: () => sD,
      c: () => TD,
      g: () => mD,
      j: () => uD,
      m: () => yD,
      p: () => jD,
      q: () => nD,
      s: () => cD,
      v: () => SD,
      z: () => CD
    });
    const cD = ["public", "unlisted", "private"],
      mD = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kD = 20,
      TD = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vD = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      nD = ["default", "customSchematic"],
      sD = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      ID = ["survival", "peaceful", "creative"],
      uD = ["default", "flat", "twoDimensions", "skyGrid"],
      yD = ["dayNight", "fallDamage", "survivalGuns"],
      SD = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function CD(DD) {
      return ID.includes(DD)
    }

    function FD(DD) {
      return uD.includes(DD)
    }
    const jD = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
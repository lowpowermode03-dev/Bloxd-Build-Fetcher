export const id = 149;
export const ids = [149];
export const modules = {
  8518: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => NZ,
      d: () => pZ,
      e: () => sZ,
      g: () => IZ,
      i: () => CZ,
      j: () => qZ,
      m: () => rZ,
      n: () => aZ,
      p: () => KZ,
      q: () => vZ,
      s: () => uZ,
      w: () => GZ,
      x: () => yZ
    });
    const aZ = ["public", "unlisted", "private"],
      sZ = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      GZ = 20,
      pZ = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rZ = ["default", "customSchematic"],
      NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      gZ = ["survival", "peaceful", "creative"],
      IZ = ["default", "flat", "twoDimensions", "skyGrid"],
      CZ = ["dayNight", "fallDamage", "survivalGuns"],
      KZ = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function vZ(ZZ) {
      return gZ.includes(ZZ)
    }

    function uZ(ZZ) {
      return IZ.includes(ZZ)
    }
    const qZ = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
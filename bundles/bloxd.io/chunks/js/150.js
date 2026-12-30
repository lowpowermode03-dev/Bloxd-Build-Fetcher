export const id = 150;
export const ids = [150];
export const modules = {
  8773: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => jK,
      E: () => tK,
      I: () => AK,
      L: () => VK,
      P: () => QK,
      d: () => XK,
      g: () => aK,
      i: () => UK,
      m: () => vK,
      q: () => RK,
      s: () => rK,
      t: () => pK,
      x: () => sK
    });
    const pK = ["public", "unlisted", "private"],
      aK = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      AK = 20,
      XK = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      VK = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rK = ["default", "customSchematic"],
      QK = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      WK = ["survival", "peaceful", "creative"],
      UK = ["default", "flat", "twoDimensions", "skyGrid"],
      vK = ["dayNight", "fallDamage", "survivalGuns"],
      sK = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function jK(KK) {
      return WK.includes(KK)
    }

    function tK(KK) {
      return UK.includes(KK)
    }
    const RK = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
export const id = 192;
export const ids = [191, 192, 707];
export const modules = {
  10034: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    var AI = eI(1336);

    function XI(II) {
      let {
        href: LI,
        children: eI
      } = II;
      return (0, AI.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: LI,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [eI, " ", (0, AI.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  10030: (II, LI, eI) => {
    eI.d(LI, {
      WorldCodeAiChatGptNotice: () => HI,
      WorldCodeAiDeepSeekNotice: () => TI,
      WorldCodeAiMistralNotice: () => yI,
      d: () => KI,
      g: () => uI,
      j: () => GI,
      l: () => fI,
      n: () => SI
    });
    var AI = eI(1438),
      XI = eI(10034),
      aI = eI(1336);
    const KI = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      SI = "https://openai.com/policies/terms-of-use/",
      fI = "https://openai.com/policies/privacy-policy/",
      GI = "https://openai.com/enterprise-privacy/",
      uI = "https://legal.mistral.ai/terms/privacy-policy";

    function yI() {
      const {
        t: II
      } = (0, AI.C)();
      return (0, aI.jsxs)(aI.Fragment, {
        children: [II("aiHelperSafetyCheck:notice"), " ", (0, aI.jsx)(XI.c, {
          href: GI,
          children: II("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, aI.jsx)(XI.c, {
          href: uI,
          children: II("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function TI() {
      const {
        t: II
      } = (0, AI.C)();
      return (0, aI.jsxs)(aI.Fragment, {
        children: [II("superBotXd:deepSeekNotice"), " ", (0, aI.jsx)(XI.c, {
          href: KI,
          children: II("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function HI() {
      const {
        t: II
      } = (0, AI.C)();
      return (0, aI.jsxs)(aI.Fragment, {
        children: [II("aiHelperChatGpt:notice"), " ", (0, aI.jsx)(XI.c, {
          href: SI,
          children: II("aiHelperChatGpt:terms")
        }), " ", (0, aI.jsx)(XI.c, {
          href: fI,
          children: II("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
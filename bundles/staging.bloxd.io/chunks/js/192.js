export const id = 192;
export const ids = [191, 192, 707];
export const modules = {
  10217: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    var EF = yF(1343);

    function VF(FF) {
      let {
        href: LF,
        children: yF
      } = FF;
      return (0, EF.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: LF,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [yF, " ", (0, EF.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  10215: (FF, LF, yF) => {
    yF.d(LF, {
      WorldCodeAiChatGptNotice: () => CF,
      WorldCodeAiDeepSeekNotice: () => AF,
      WorldCodeAiMistralNotice: () => rF,
      e: () => ZF,
      i: () => NF,
      m: () => HF,
      p: () => uF,
      t: () => pF
    });
    var EF = yF(1469),
      VF = yF(10217),
      UF = yF(1343);
    const ZF = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      pF = "https://openai.com/policies/terms-of-use/",
      uF = "https://openai.com/policies/privacy-policy/",
      HF = "https://openai.com/enterprise-privacy/",
      NF = "https://legal.mistral.ai/terms/privacy-policy";

    function rF() {
      const {
        t: FF
      } = (0, EF.H)();
      return (0, UF.jsxs)(UF.Fragment, {
        children: [FF("aiHelperSafetyCheck:notice"), " ", (0, UF.jsx)(VF.c, {
          href: HF,
          children: FF("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, UF.jsx)(VF.c, {
          href: NF,
          children: FF("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function AF() {
      const {
        t: FF
      } = (0, EF.H)();
      return (0, UF.jsxs)(UF.Fragment, {
        children: [FF("superBotXd:deepSeekNotice"), " ", (0, UF.jsx)(VF.c, {
          href: ZF,
          children: FF("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function CF() {
      const {
        t: FF
      } = (0, EF.H)();
      return (0, UF.jsxs)(UF.Fragment, {
        children: [FF("aiHelperChatGpt:notice"), " ", (0, UF.jsx)(VF.c, {
          href: pF,
          children: FF("aiHelperChatGpt:terms")
        }), " ", (0, UF.jsx)(VF.c, {
          href: uF,
          children: FF("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
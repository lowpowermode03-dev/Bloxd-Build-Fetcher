export const id = 194;
export const ids = [194];
export const modules = {
  10996: (DD, ED, aD) => {
    aD.d(ED, {
      WorldCodeAiChatGptNotice: () => SD,
      WorldCodeAiDeepSeekNotice: () => yD,
      WorldCodeAiMistralNotice: () => uD,
      c: () => TD,
      f: () => ID,
      i: () => sD,
      l: () => nD,
      o: () => vD
    });
    var cD = aD(1522),
      mD = aD(10999),
      kD = aD(1435);
    const TD = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      vD = "https://openai.com/policies/terms-of-use/",
      nD = "https://openai.com/policies/privacy-policy/",
      sD = "https://openai.com/enterprise-privacy/",
      ID = "https://legal.mistral.ai/terms/privacy-policy";

    function uD() {
      const {
        t: DD
      } = (0, cD.H)();
      return (0, kD.jsxs)(kD.Fragment, {
        children: [DD("aiHelperSafetyCheck:notice"), " ", (0, kD.jsx)(mD.c, {
          href: sD,
          children: DD("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, kD.jsx)(mD.c, {
          href: ID,
          children: DD("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function yD() {
      const {
        t: DD
      } = (0, cD.H)();
      return (0, kD.jsxs)(kD.Fragment, {
        children: [DD("superBotXd:deepSeekNotice"), " ", (0, kD.jsx)(mD.c, {
          href: TD,
          children: DD("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function SD() {
      const {
        t: DD
      } = (0, cD.H)();
      return (0, kD.jsxs)(kD.Fragment, {
        children: [DD("aiHelperChatGpt:notice"), " ", (0, kD.jsx)(mD.c, {
          href: vD,
          children: DD("aiHelperChatGpt:terms")
        }), " ", (0, kD.jsx)(mD.c, {
          href: nD,
          children: DD("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
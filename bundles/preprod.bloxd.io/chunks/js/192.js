export const id = 192;
export const ids = [192];
export const modules = {
  10300: (VV, GV, FV) => {
    FV.d(GV, {
      WorldCodeAiChatGptNotice: () => LV,
      WorldCodeAiDeepSeekNotice: () => MV,
      WorldCodeAiMistralNotice: () => XV,
      c: () => fV,
      f: () => dV,
      g: () => IV,
      i: () => yV,
      k: () => KV
    });
    var kV = FV(1565),
      iV = FV(10303),
      lV = FV(1444);
    const fV = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      KV = "https://openai.com/policies/terms-of-use/",
      yV = "https://openai.com/policies/privacy-policy/",
      IV = "https://openai.com/enterprise-privacy/",
      dV = "https://legal.mistral.ai/terms/privacy-policy";

    function XV() {
      const {
        t: VV
      } = (0, kV.D)();
      return (0, lV.jsxs)(lV.Fragment, {
        children: [VV("aiHelperSafetyCheck:notice"), " ", (0, lV.jsx)(iV.c, {
          href: IV,
          children: VV("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, lV.jsx)(iV.c, {
          href: dV,
          children: VV("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function MV() {
      const {
        t: VV
      } = (0, kV.D)();
      return (0, lV.jsxs)(lV.Fragment, {
        children: [VV("superBotXd:deepSeekNotice"), " ", (0, lV.jsx)(iV.c, {
          href: fV,
          children: VV("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function LV() {
      const {
        t: VV
      } = (0, kV.D)();
      return (0, lV.jsxs)(lV.Fragment, {
        children: [VV("aiHelperChatGpt:notice"), " ", (0, lV.jsx)(iV.c, {
          href: KV,
          children: VV("aiHelperChatGpt:terms")
        }), " ", (0, lV.jsx)(iV.c, {
          href: yV,
          children: VV("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
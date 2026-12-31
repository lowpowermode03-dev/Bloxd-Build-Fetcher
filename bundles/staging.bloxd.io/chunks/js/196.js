export const id = 196;
export const ids = [195, 196, 716];
export const modules = {
  11128: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU
    });
    var EU = aU(1455);

    function cU(UU) {
      let {
        href: pU,
        children: aU
      } = UU;
      return (0, EU.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: pU,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [aU, " ", (0, EU.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  11125: (UU, pU, aU) => {
    aU.d(pU, {
      WorldCodeAiChatGptNotice: () => nU,
      WorldCodeAiDeepSeekNotice: () => AU,
      WorldCodeAiMistralNotice: () => vU,
      d: () => dU,
      g: () => DU,
      j: () => hU,
      l: () => sU,
      p: () => HU
    });
    var EU = aU(1609),
      cU = aU(11128),
      XU = aU(1455);
    const dU = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      HU = "https://openai.com/policies/terms-of-use/",
      sU = "https://openai.com/policies/privacy-policy/",
      hU = "https://openai.com/enterprise-privacy/",
      DU = "https://legal.mistral.ai/terms/privacy-policy";

    function vU() {
      const {
        t: UU
      } = (0, EU.J)();
      return (0, XU.jsxs)(XU.Fragment, {
        children: [UU("aiHelperSafetyCheck:notice"), " ", (0, XU.jsx)(cU.e, {
          href: hU,
          children: UU("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, XU.jsx)(cU.e, {
          href: DU,
          children: UU("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function AU() {
      const {
        t: UU
      } = (0, EU.J)();
      return (0, XU.jsxs)(XU.Fragment, {
        children: [UU("superBotXd:deepSeekNotice"), " ", (0, XU.jsx)(cU.e, {
          href: dU,
          children: UU("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function nU() {
      const {
        t: UU
      } = (0, EU.J)();
      return (0, XU.jsxs)(XU.Fragment, {
        children: [UU("aiHelperChatGpt:notice"), " ", (0, XU.jsx)(cU.e, {
          href: HU,
          children: UU("aiHelperChatGpt:terms")
        }), " ", (0, XU.jsx)(cU.e, {
          href: sU,
          children: UU("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
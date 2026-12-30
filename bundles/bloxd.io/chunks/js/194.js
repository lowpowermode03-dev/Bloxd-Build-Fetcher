export const id = 194;
export const ids = [193, 194, 712];
export const modules = {
  11126: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    var pK = iK(1368);

    function aK(KK) {
      let {
        href: wK,
        children: iK
      } = KK;
      return (0, pK.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: wK,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [iK, " ", (0, pK.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  11118: (KK, wK, iK) => {
    iK.d(wK, {
      WorldCodeAiChatGptNotice: () => sK,
      WorldCodeAiDeepSeekNotice: () => vK,
      WorldCodeAiMistralNotice: () => UK,
      e: () => XK,
      f: () => WK,
      i: () => QK,
      j: () => rK,
      n: () => VK
    });
    var pK = iK(1496),
      aK = iK(11126),
      AK = iK(1368);
    const XK = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      VK = "https://openai.com/policies/terms-of-use/",
      rK = "https://openai.com/policies/privacy-policy/",
      QK = "https://openai.com/enterprise-privacy/",
      WK = "https://legal.mistral.ai/terms/privacy-policy";

    function UK() {
      const {
        t: KK
      } = (0, pK.C)();
      return (0, AK.jsxs)(AK.Fragment, {
        children: [KK("aiHelperSafetyCheck:notice"), " ", (0, AK.jsx)(aK.e, {
          href: QK,
          children: KK("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, AK.jsx)(aK.e, {
          href: WK,
          children: KK("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function vK() {
      const {
        t: KK
      } = (0, pK.C)();
      return (0, AK.jsxs)(AK.Fragment, {
        children: [KK("superBotXd:deepSeekNotice"), " ", (0, AK.jsx)(aK.e, {
          href: XK,
          children: KK("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function sK() {
      const {
        t: KK
      } = (0, pK.C)();
      return (0, AK.jsxs)(AK.Fragment, {
        children: [KK("aiHelperChatGpt:notice"), " ", (0, AK.jsx)(aK.e, {
          href: VK,
          children: KK("aiHelperChatGpt:terms")
        }), " ", (0, AK.jsx)(aK.e, {
          href: rK,
          children: KK("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
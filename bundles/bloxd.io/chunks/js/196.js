export const id = 196;
export const ids = [195, 196, 716];
export const modules = {
  11255: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(1449);

    function wC(CC) {
      let {
        href: FC,
        children: zC
      } = CC;
      return (0, IC.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: FC,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [zC, " ", (0, IC.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  11247: (CC, FC, zC) => {
    zC.d(FC, {
      WorldCodeAiChatGptNotice: () => MC,
      WorldCodeAiDeepSeekNotice: () => nC,
      WorldCodeAiMistralNotice: () => pC,
      c: () => gC,
      d: () => vC,
      h: () => GC,
      j: () => kC,
      l: () => yC
    });
    var IC = zC(1598),
      wC = zC(11255),
      cC = zC(1449);
    const gC = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      yC = "https://openai.com/policies/terms-of-use/",
      kC = "https://openai.com/policies/privacy-policy/",
      GC = "https://openai.com/enterprise-privacy/",
      vC = "https://legal.mistral.ai/terms/privacy-policy";

    function pC() {
      const {
        t: CC
      } = (0, IC.D)();
      return (0, cC.jsxs)(cC.Fragment, {
        children: [CC("aiHelperSafetyCheck:notice"), " ", (0, cC.jsx)(wC.c, {
          href: GC,
          children: CC("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, cC.jsx)(wC.c, {
          href: vC,
          children: CC("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function nC() {
      const {
        t: CC
      } = (0, IC.D)();
      return (0, cC.jsxs)(cC.Fragment, {
        children: [CC("superBotXd:deepSeekNotice"), " ", (0, cC.jsx)(wC.c, {
          href: gC,
          children: CC("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function MC() {
      const {
        t: CC
      } = (0, IC.D)();
      return (0, cC.jsxs)(cC.Fragment, {
        children: [CC("aiHelperChatGpt:notice"), " ", (0, cC.jsx)(wC.c, {
          href: yC,
          children: CC("aiHelperChatGpt:terms")
        }), " ", (0, cC.jsx)(wC.c, {
          href: kC,
          children: CC("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
export const id = 180;
export const ids = [179, 180, 700];
export const modules = {
  10031: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE
    });
    var uE = XE(1412);

    function OE(EE) {
      let {
        href: mE,
        children: XE
      } = EE;
      return (0, uE.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: mE,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [XE, " ", (0, uE.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  10022: (EE, mE, XE) => {
    XE.d(mE, {
      WorldCodeAiChatGptNotice: () => LE,
      WorldCodeAiDeepSeekNotice: () => cE,
      WorldCodeAiMistralNotice: () => IE,
      e: () => lE,
      h: () => CE,
      j: () => qE,
      k: () => DE,
      l: () => UE
    });
    var uE = XE(1530),
      OE = XE(10031),
      pE = XE(1412);
    const lE = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      UE = "https://openai.com/policies/terms-of-use/",
      DE = "https://openai.com/policies/privacy-policy/",
      qE = "https://openai.com/enterprise-privacy/",
      CE = "https://legal.mistral.ai/terms/privacy-policy";

    function IE() {
      const {
        t: EE
      } = (0, uE.F)();
      return (0, pE.jsxs)(pE.Fragment, {
        children: [EE("aiHelperSafetyCheck:notice"), " ", (0, pE.jsx)(OE.e, {
          href: qE,
          children: EE("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, pE.jsx)(OE.e, {
          href: CE,
          children: EE("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function cE() {
      const {
        t: EE
      } = (0, uE.F)();
      return (0, pE.jsxs)(pE.Fragment, {
        children: [EE("superBotXd:deepSeekNotice"), " ", (0, pE.jsx)(OE.e, {
          href: lE,
          children: EE("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function LE() {
      const {
        t: EE
      } = (0, uE.F)();
      return (0, pE.jsxs)(pE.Fragment, {
        children: [EE("aiHelperChatGpt:notice"), " ", (0, pE.jsx)(OE.e, {
          href: UE,
          children: EE("aiHelperChatGpt:terms")
        }), " ", (0, pE.jsx)(OE.e, {
          href: DE,
          children: EE("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
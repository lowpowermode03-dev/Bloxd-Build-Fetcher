export const id = 194;
export const ids = [194];
export const modules = {
  10979: (mm, xm, Qm) => {
    Qm.d(xm, {
      WorldCodeAiChatGptNotice: () => Fm,
      WorldCodeAiDeepSeekNotice: () => em,
      WorldCodeAiMistralNotice: () => ym,
      c: () => nm,
      d: () => Km,
      g: () => cm,
      j: () => Ym,
      k: () => gm
    });
    var am = Qm(1469),
      Xm = Qm(10986),
      Om = Qm(1375);
    const nm = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      gm = "https://openai.com/policies/terms-of-use/",
      Ym = "https://openai.com/policies/privacy-policy/",
      cm = "https://openai.com/enterprise-privacy/",
      Km = "https://legal.mistral.ai/terms/privacy-policy";

    function ym() {
      const {
        t: mm
      } = (0, am.A)();
      return (0, Om.jsxs)(Om.Fragment, {
        children: [mm("aiHelperSafetyCheck:notice"), " ", (0, Om.jsx)(Xm.e, {
          href: cm,
          children: mm("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Om.jsx)(Xm.e, {
          href: Km,
          children: mm("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function em() {
      const {
        t: mm
      } = (0, am.A)();
      return (0, Om.jsxs)(Om.Fragment, {
        children: [mm("superBotXd:deepSeekNotice"), " ", (0, Om.jsx)(Xm.e, {
          href: nm,
          children: mm("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Fm() {
      const {
        t: mm
      } = (0, am.A)();
      return (0, Om.jsxs)(Om.Fragment, {
        children: [mm("aiHelperChatGpt:notice"), " ", (0, Om.jsx)(Xm.e, {
          href: gm,
          children: mm("aiHelperChatGpt:terms")
        }), " ", (0, Om.jsx)(Xm.e, {
          href: Ym,
          children: mm("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
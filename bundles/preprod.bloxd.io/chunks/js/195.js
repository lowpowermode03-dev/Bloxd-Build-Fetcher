export const id = 195;
export const ids = [194, 195, 714];
export const modules = {
  10986: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    var am = Qm(1375);

    function Xm(mm) {
      let {
        href: xm,
        children: Qm
      } = mm;
      return (0, am.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: xm,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Qm, " ", (0, am.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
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
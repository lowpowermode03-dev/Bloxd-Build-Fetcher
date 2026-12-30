export const id = 194;
export const ids = [193, 194, 712];
export const modules = {
  10997: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(1361);

    function xm(mm) {
      let {
        href: Hm,
        children: Um
      } = mm;
      return (0, dm.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Hm,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Um, " ", (0, dm.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  10992: (mm, Hm, Um) => {
    Um.d(Hm, {
      WorldCodeAiChatGptNotice: () => am,
      WorldCodeAiDeepSeekNotice: () => bm,
      WorldCodeAiMistralNotice: () => hm,
      b: () => Dm,
      e: () => Fm,
      f: () => Lm,
      j: () => Pm,
      m: () => Bm
    });
    var dm = Um(1471),
      xm = Um(10997),
      Am = Um(1361);
    const Dm = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Bm = "https://openai.com/policies/terms-of-use/",
      Pm = "https://openai.com/policies/privacy-policy/",
      Lm = "https://openai.com/enterprise-privacy/",
      Fm = "https://legal.mistral.ai/terms/privacy-policy";

    function hm() {
      const {
        t: mm
      } = (0, dm.I)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: [mm("aiHelperSafetyCheck:notice"), " ", (0, Am.jsx)(xm.d, {
          href: Lm,
          children: mm("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Am.jsx)(xm.d, {
          href: Fm,
          children: mm("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function bm() {
      const {
        t: mm
      } = (0, dm.I)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: [mm("superBotXd:deepSeekNotice"), " ", (0, Am.jsx)(xm.d, {
          href: Dm,
          children: mm("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function am() {
      const {
        t: mm
      } = (0, dm.I)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: [mm("aiHelperChatGpt:notice"), " ", (0, Am.jsx)(xm.d, {
          href: Bm,
          children: mm("aiHelperChatGpt:terms")
        }), " ", (0, Am.jsx)(xm.d, {
          href: Pm,
          children: mm("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
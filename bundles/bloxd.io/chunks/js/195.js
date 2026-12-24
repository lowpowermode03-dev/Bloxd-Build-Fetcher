export const id = 195;
export const ids = [194, 195, 708];
export const modules = {
  10526: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri
    });
    var ei = Ui(1366);

    function Ri(ii) {
      let {
        href: ui,
        children: Ui
      } = ii;
      return (0, ei.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: ui,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Ui, " ", (0, ei.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  10520: (ii, ui, Ui) => {
    Ui.d(ui, {
      WorldCodeAiChatGptNotice: () => Di,
      WorldCodeAiDeepSeekNotice: () => Pi,
      WorldCodeAiMistralNotice: () => Si,
      b: () => mi,
      e: () => vi,
      f: () => Ii,
      j: () => Gi,
      l: () => li
    });
    var ei = Ui(1470),
      Ri = Ui(10526),
      Wi = Ui(1366);
    const mi = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      li = "https://openai.com/policies/terms-of-use/",
      Gi = "https://openai.com/policies/privacy-policy/",
      Ii = "https://openai.com/enterprise-privacy/",
      vi = "https://legal.mistral.ai/terms/privacy-policy";

    function Si() {
      const {
        t: ii
      } = (0, ei.H)();
      return (0, Wi.jsxs)(Wi.Fragment, {
        children: [ii("aiHelperSafetyCheck:notice"), " ", (0, Wi.jsx)(Ri.e, {
          href: Ii,
          children: ii("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Wi.jsx)(Ri.e, {
          href: vi,
          children: ii("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function Pi() {
      const {
        t: ii
      } = (0, ei.H)();
      return (0, Wi.jsxs)(Wi.Fragment, {
        children: [ii("superBotXd:deepSeekNotice"), " ", (0, Wi.jsx)(Ri.e, {
          href: mi,
          children: ii("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Di() {
      const {
        t: ii
      } = (0, ei.H)();
      return (0, Wi.jsxs)(Wi.Fragment, {
        children: [ii("aiHelperChatGpt:notice"), " ", (0, Wi.jsx)(Ri.e, {
          href: li,
          children: ii("aiHelperChatGpt:terms")
        }), " ", (0, Wi.jsx)(Ri.e, {
          href: Gi,
          children: ii("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
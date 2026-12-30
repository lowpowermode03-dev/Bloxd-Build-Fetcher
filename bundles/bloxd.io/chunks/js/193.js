export const id = 193;
export const ids = [193];
export const modules = {
  10901: (ww, dw, xw) => {
    xw.d(dw, {
      WorldCodeAiChatGptNotice: () => mw,
      WorldCodeAiDeepSeekNotice: () => bw,
      WorldCodeAiMistralNotice: () => Hw,
      b: () => vw,
      d: () => Cw,
      e: () => Sw,
      h: () => Ww,
      k: () => Ow
    });
    var sw = xw(1567),
      Kw = xw(10909),
      ow = xw(1446);
    const vw = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Ow = "https://openai.com/policies/terms-of-use/",
      Ww = "https://openai.com/policies/privacy-policy/",
      Sw = "https://openai.com/enterprise-privacy/",
      Cw = "https://legal.mistral.ai/terms/privacy-policy";

    function Hw() {
      const {
        t: ww
      } = (0, sw.I)();
      return (0, ow.jsxs)(ow.Fragment, {
        children: [ww("aiHelperSafetyCheck:notice"), " ", (0, ow.jsx)(Kw.b, {
          href: Sw,
          children: ww("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, ow.jsx)(Kw.b, {
          href: Cw,
          children: ww("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function bw() {
      const {
        t: ww
      } = (0, sw.I)();
      return (0, ow.jsxs)(ow.Fragment, {
        children: [ww("superBotXd:deepSeekNotice"), " ", (0, ow.jsx)(Kw.b, {
          href: vw,
          children: ww("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function mw() {
      const {
        t: ww
      } = (0, sw.I)();
      return (0, ow.jsxs)(ow.Fragment, {
        children: [ww("aiHelperChatGpt:notice"), " ", (0, ow.jsx)(Kw.b, {
          href: Ow,
          children: ww("aiHelperChatGpt:terms")
        }), " ", (0, ow.jsx)(Kw.b, {
          href: Ww,
          children: ww("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
export const id = 194;
export const ids = [194];
export const modules = {
  10534: (tt, rt, Bt) => {
    Bt.d(rt, {
      WorldCodeAiChatGptNotice: () => Ut,
      WorldCodeAiDeepSeekNotice: () => nt,
      WorldCodeAiMistralNotice: () => xt,
      e: () => gt,
      f: () => dt,
      h: () => Dt,
      j: () => Yt,
      k: () => Lt
    });
    var kt = Bt(1452),
      St = Bt(10539),
      Nt = Bt(1338);
    const gt = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Lt = "https://openai.com/policies/terms-of-use/",
      Yt = "https://openai.com/policies/privacy-policy/",
      Dt = "https://openai.com/enterprise-privacy/",
      dt = "https://legal.mistral.ai/terms/privacy-policy";

    function xt() {
      const {
        t: tt
      } = (0, kt.B)();
      return (0, Nt.jsxs)(Nt.Fragment, {
        children: [tt("aiHelperSafetyCheck:notice"), " ", (0, Nt.jsx)(St.d, {
          href: Dt,
          children: tt("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Nt.jsx)(St.d, {
          href: dt,
          children: tt("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function nt() {
      const {
        t: tt
      } = (0, kt.B)();
      return (0, Nt.jsxs)(Nt.Fragment, {
        children: [tt("superBotXd:deepSeekNotice"), " ", (0, Nt.jsx)(St.d, {
          href: gt,
          children: tt("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Ut() {
      const {
        t: tt
      } = (0, kt.B)();
      return (0, Nt.jsxs)(Nt.Fragment, {
        children: [tt("aiHelperChatGpt:notice"), " ", (0, Nt.jsx)(St.d, {
          href: Lt,
          children: tt("aiHelperChatGpt:terms")
        }), " ", (0, Nt.jsx)(St.d, {
          href: Yt,
          children: tt("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
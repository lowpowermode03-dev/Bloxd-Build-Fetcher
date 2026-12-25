export const id = 195;
export const ids = [194, 195, 708];
export const modules = {
  10539: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St
    });
    var kt = Bt(1338);

    function St(tt) {
      let {
        href: rt,
        children: Bt
      } = tt;
      return (0, kt.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: rt,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Bt, " ", (0, kt.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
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
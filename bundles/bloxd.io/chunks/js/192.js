export const id = 192;
export const ids = [191, 192, 707];
export const modules = {
  10273: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(1322);

    function hk(kk) {
      let {
        href: mk,
        children: Gk
      } = kk;
      return (0, Qk.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: mk,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Gk, " ", (0, Qk.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  10268: (kk, mk, Gk) => {
    Gk.d(mk, {
      WorldCodeAiChatGptNotice: () => nk,
      WorldCodeAiDeepSeekNotice: () => Mk,
      WorldCodeAiMistralNotice: () => jk,
      d: () => xk,
      e: () => Zk,
      i: () => dk,
      m: () => Jk,
      p: () => Hk
    });
    var Qk = Gk(1424),
      hk = Gk(10273),
      ck = Gk(1322);
    const xk = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Hk = "https://openai.com/policies/terms-of-use/",
      Jk = "https://openai.com/policies/privacy-policy/",
      dk = "https://openai.com/enterprise-privacy/",
      Zk = "https://legal.mistral.ai/terms/privacy-policy";

    function jk() {
      const {
        t: kk
      } = (0, Qk.F)();
      return (0, ck.jsxs)(ck.Fragment, {
        children: [kk("aiHelperSafetyCheck:notice"), " ", (0, ck.jsx)(hk.d, {
          href: dk,
          children: kk("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, ck.jsx)(hk.d, {
          href: Zk,
          children: kk("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function Mk() {
      const {
        t: kk
      } = (0, Qk.F)();
      return (0, ck.jsxs)(ck.Fragment, {
        children: [kk("superBotXd:deepSeekNotice"), " ", (0, ck.jsx)(hk.d, {
          href: xk,
          children: kk("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function nk() {
      const {
        t: kk
      } = (0, Qk.F)();
      return (0, ck.jsxs)(ck.Fragment, {
        children: [kk("aiHelperChatGpt:notice"), " ", (0, ck.jsx)(hk.d, {
          href: Hk,
          children: kk("aiHelperChatGpt:terms")
        }), " ", (0, ck.jsx)(hk.d, {
          href: Jk,
          children: kk("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
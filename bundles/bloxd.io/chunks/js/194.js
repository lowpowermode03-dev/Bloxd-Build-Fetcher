export const id = 194;
export const ids = [193, 194, 712];
export const modules = {
  10796: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    var xh = Bh(1364);

    function Vh(hh) {
      let {
        href: bh,
        children: Bh
      } = hh;
      return (0, xh.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: bh,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Bh, " ", (0, xh.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  10790: (hh, bh, Bh) => {
    Bh.d(bh, {
      WorldCodeAiChatGptNotice: () => Th,
      WorldCodeAiDeepSeekNotice: () => Wh,
      WorldCodeAiMistralNotice: () => oh,
      d: () => Oh,
      h: () => nh,
      i: () => Rh,
      m: () => Zh,
      q: () => vh
    });
    var xh = Bh(1467),
      Vh = Bh(10796),
      kh = Bh(1364);
    const Oh = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      vh = "https://openai.com/policies/terms-of-use/",
      Zh = "https://openai.com/policies/privacy-policy/",
      Rh = "https://openai.com/enterprise-privacy/",
      nh = "https://legal.mistral.ai/terms/privacy-policy";

    function oh() {
      const {
        t: hh
      } = (0, xh.D)();
      return (0, kh.jsxs)(kh.Fragment, {
        children: [hh("aiHelperSafetyCheck:notice"), " ", (0, kh.jsx)(Vh.e, {
          href: Rh,
          children: hh("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, kh.jsx)(Vh.e, {
          href: nh,
          children: hh("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function Wh() {
      const {
        t: hh
      } = (0, xh.D)();
      return (0, kh.jsxs)(kh.Fragment, {
        children: [hh("superBotXd:deepSeekNotice"), " ", (0, kh.jsx)(Vh.e, {
          href: Oh,
          children: hh("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Th() {
      const {
        t: hh
      } = (0, xh.D)();
      return (0, kh.jsxs)(kh.Fragment, {
        children: [hh("aiHelperChatGpt:notice"), " ", (0, kh.jsx)(Vh.e, {
          href: vh,
          children: hh("aiHelperChatGpt:terms")
        }), " ", (0, kh.jsx)(Vh.e, {
          href: Zh,
          children: hh("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
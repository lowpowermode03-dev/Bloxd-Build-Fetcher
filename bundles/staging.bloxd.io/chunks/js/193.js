export const id = 193;
export const ids = [192, 193, 708];
export const modules = {
  10764: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(1395);

    function sZ(ZZ) {
      let {
        href: fZ,
        children: QZ
      } = ZZ;
      return (0, aZ.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: fZ,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [QZ, " ", (0, aZ.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  10757: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      WorldCodeAiChatGptNotice: () => KZ,
      WorldCodeAiDeepSeekNotice: () => CZ,
      WorldCodeAiMistralNotice: () => IZ,
      b: () => pZ,
      f: () => gZ,
      g: () => NZ,
      j: () => rZ,
      n: () => yZ
    });
    var aZ = QZ(1509),
      sZ = QZ(10764),
      GZ = QZ(1395);
    const pZ = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      yZ = "https://openai.com/policies/terms-of-use/",
      rZ = "https://openai.com/policies/privacy-policy/",
      NZ = "https://openai.com/enterprise-privacy/",
      gZ = "https://legal.mistral.ai/terms/privacy-policy";

    function IZ() {
      const {
        t: ZZ
      } = (0, aZ.J)();
      return (0, GZ.jsxs)(GZ.Fragment, {
        children: [ZZ("aiHelperSafetyCheck:notice"), " ", (0, GZ.jsx)(sZ.d, {
          href: NZ,
          children: ZZ("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, GZ.jsx)(sZ.d, {
          href: gZ,
          children: ZZ("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function CZ() {
      const {
        t: ZZ
      } = (0, aZ.J)();
      return (0, GZ.jsxs)(GZ.Fragment, {
        children: [ZZ("superBotXd:deepSeekNotice"), " ", (0, GZ.jsx)(sZ.d, {
          href: pZ,
          children: ZZ("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function KZ() {
      const {
        t: ZZ
      } = (0, aZ.J)();
      return (0, GZ.jsxs)(GZ.Fragment, {
        children: [ZZ("aiHelperChatGpt:notice"), " ", (0, GZ.jsx)(sZ.d, {
          href: yZ,
          children: ZZ("aiHelperChatGpt:terms")
        }), " ", (0, GZ.jsx)(sZ.d, {
          href: rZ,
          children: ZZ("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
export const id = 153;
export const ids = [153, 709];
export const modules = {
  10264: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => NF
    });
    var EF = yF(2001),
      VF = yF(1936),
      UF = yF(1469),
      ZF = yF(10268),
      pF = yF(10245),
      uF = yF(7848),
      HF = yF(1343);

    function NF() {
      const {
        t: FF
      } = (0, UF.H)(), LF = (0, EF.useNavigatePreserveSearch)();
      return (0, pF.b)(), (0, HF.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, HF.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, HF.jsx)(VF.c, {
            onClick: () => {
              LF(uF._)
            },
            children: FF("shaderPackListing:backToPacks")
          })
        }), (0, HF.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: FF("shaderPackListing:publishTitle")
        }), (0, HF.jsx)(ZF.ShaderPackPublishForm, {
          existing: null,
          onPublished: FF => {
            LF((0, uF.db)(FF.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  10338: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      h: () => UF
    });
    var EF = yF(36);
    const VF = "shaderPack";
    async function UF() {
      var FF;
      let LF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (FF = await EF.f.getItem(VF, LF)) && void 0 !== FF ? FF : null
    }
  },
  7977: (FF, LF, yF) => {
    var EF = yF(7985);

    function VF() {}

    function UF() {}
    UF.resetWarningCache = VF, FF.exports = function() {
      function FF(FF, LF, yF, VF, UF, ZF) {
        if (ZF !== EF) {
          var pF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw pF.name = "Invariant Violation", pF
        }
      }

      function LF() {
        return FF
      }
      FF.isRequired = FF;
      var yF = {
        array: FF,
        bigint: FF,
        bool: FF,
        func: FF,
        number: FF,
        object: FF,
        string: FF,
        symbol: FF,
        any: FF,
        arrayOf: LF,
        element: FF,
        elementType: FF,
        instanceOf: LF,
        node: FF,
        objectOf: LF,
        oneOf: LF,
        oneOfType: LF,
        shape: LF,
        exact: LF,
        checkPropTypes: UF,
        resetWarningCache: VF
      };
      return yF.PropTypes = yF, yF
    }
  },
  7971: (FF, LF, yF) => {
    FF.exports = yF(7977)()
  },
  7985: FF => {
    FF.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
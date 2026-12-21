export const id = 152;
export const ids = [152, 702];
export const modules = {
  8052: (EE, mE, XE) => {
    var uE = XE(8061);

    function OE() {}

    function pE() {}
    pE.resetWarningCache = OE, EE.exports = function() {
      function EE(EE, mE, XE, OE, pE, lE) {
        if (lE !== uE) {
          var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw UE.name = "Invariant Violation", UE
        }
      }

      function mE() {
        return EE
      }
      EE.isRequired = EE;
      var XE = {
        array: EE,
        bigint: EE,
        bool: EE,
        func: EE,
        number: EE,
        object: EE,
        string: EE,
        symbol: EE,
        any: EE,
        arrayOf: mE,
        element: EE,
        elementType: EE,
        instanceOf: mE,
        node: EE,
        objectOf: mE,
        oneOf: mE,
        oneOfType: mE,
        shape: mE,
        exact: mE,
        checkPropTypes: pE,
        resetWarningCache: OE
      };
      return XE.PropTypes = XE, XE
    }
  },
  8044: (EE, mE, XE) => {
    EE.exports = XE(8052)()
  },
  8061: EE => {
    EE.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10075: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => CE
    });
    var uE = XE(2050),
      OE = XE(1991),
      pE = XE(1530),
      lE = XE(10077),
      UE = XE(10056),
      DE = XE(7930),
      qE = XE(1412);

    function CE() {
      const {
        t: EE
      } = (0, pE.F)(), mE = (0, uE.useNavigatePreserveSearch)();
      return (0, UE.e)(), (0, qE.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, qE.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, qE.jsx)(OE.d, {
            onClick: () => {
              mE(DE.X)
            },
            children: EE("shaderPackListing:backToPacks")
          })
        }), (0, qE.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: EE("shaderPackListing:publishTitle")
        }), (0, qE.jsx)(lE.ShaderPackPublishForm, {
          existing: null,
          onPublished: EE => {
            mE((0, DE.ab)(EE.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
export const id = 155;
export const ids = [155, 708];
export const modules = {
  10349: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => dV
    });
    var kV = FV(2043),
      iV = FV(1979),
      lV = FV(1565),
      fV = FV(10354),
      KV = FV(10331),
      yV = FV(7957),
      IV = FV(1444);

    function dV() {
      const {
        t: VV
      } = (0, lV.D)(), GV = (0, kV.useNavigatePreserveSearch)();
      return (0, KV.b)(), (0, IV.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, IV.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, IV.jsx)(iV.c, {
            onClick: () => {
              GV(yV.N)
            },
            children: VV("shaderPackListing:backToPacks")
          })
        }), (0, IV.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: VV("shaderPackListing:publishTitle")
        }), (0, IV.jsx)(fV.ShaderPackPublishForm, {
          existing: null,
          onPublished: VV => {
            GV((0, yV.T)(VV.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  10419: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => lV
    });
    var kV = FV(36);
    const iV = "shaderPack";
    async function lV() {
      var VV;
      let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
    }
  },
  8082: (VV, GV, FV) => {
    var kV = FV(8090);

    function iV() {}

    function lV() {}
    lV.resetWarningCache = iV, VV.exports = function() {
      function VV(VV, GV, FV, iV, lV, fV) {
        if (fV !== kV) {
          var KV = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KV.name = "Invariant Violation", KV
        }
      }

      function GV() {
        return VV
      }
      VV.isRequired = VV;
      var FV = {
        array: VV,
        bigint: VV,
        bool: VV,
        func: VV,
        number: VV,
        object: VV,
        string: VV,
        symbol: VV,
        any: VV,
        arrayOf: GV,
        element: VV,
        elementType: VV,
        instanceOf: GV,
        node: VV,
        objectOf: GV,
        oneOf: GV,
        oneOfType: GV,
        shape: GV,
        exact: GV,
        checkPropTypes: lV,
        resetWarningCache: iV
      };
      return FV.PropTypes = FV, FV
    }
  },
  8078: (VV, GV, FV) => {
    VV.exports = FV(8082)()
  },
  8090: VV => {
    VV.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
/*! For license information please see teh2lt.340.ebdc8532.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
    43925: (VV, GV, FV) => {
        FV.r(GV), FV.d(GV, {
          ActionCodeOperation: () => MV,
          ActionCodeURL: () => bG,
          AuthCredential: () => rG,
          AuthErrorCodes: () => gV,
          EmailAuthCredential: () => nG,
          EmailAuthProvider: () => QG,
          FacebookAuthProvider: () => kF,
          FactorId: () => yV,
          GithubAuthProvider: () => lF,
          GoogleAuthProvider: () => iF,
          OAuthCredential: () => sG,
          OAuthProvider: () => FF,
          OperationType: () => XV,
          PhoneAuthCredential: () => zG,
          PhoneAuthProvider: () => Fi,
          PhoneMultiFactorGenerator: () => kl,
          ProviderId: () => IV,
          RecaptchaVerifier: () => Nk,
          SAMLAuthProvider: () => KF,
          SignInMethod: () => dV,
          TotpMultiFactorGenerator: () => il,
          TotpSecret: () => fl,
          TwitterAuthProvider: () => yF,
          applyActionCode: () => DF,
          beforeAuthStateChanged: () => ik,
          browserLocalPersistence: () => wk,
          browserPopupRedirectResolver: () => Vl,
          browserSessionPersistence: () => tk,
          checkActionCode: () => CF,
          confirmPasswordReset: () => mF,
          connectAuthEmulator: () => JG,
          createUserWithEmailAndPassword: () => JF,
          debugErrorMap: () => jV,
          deleteUser: () => Ik,
          fetchSignInMethodsForEmail: () => WF,
          getAdditionalUserInfo: () => Vk,
          getAuth: () => jl,
          getIdToken: () => nV,
          getIdTokenResult: () => xV,
          getMultiFactorResolver: () => Mk,
          getRedirectResult: () => Ai,
          inMemoryPersistence: () => KG,
          indexedDBLocalPersistence: () => rk,
          initializeAuth: () => UG,
          initializeRecaptchaConfig: () => Fk,
          isSignInWithEmailLink: () => rF,
          linkWithCredential: () => tF,
          linkWithPhoneNumber: () => hk,
          linkWithPopup: () => Mi,
          linkWithRedirect: () => qi,
          multiFactor: () => Rk,
          onAuthStateChanged: () => lk,
          onIdTokenChanged: () => kk,
          parseActionCodeURL: () => hG,
          prodErrorMap: () => RV,
          reauthenticateWithCredential: () => qF,
          reauthenticateWithPhoneNumber: () => Qk,
          reauthenticateWithPopup: () => Xi,
          reauthenticateWithRedirect: () => ti,
          reload: () => VG,
          sendEmailVerification: () => vF,
          sendPasswordResetEmail: () => BF,
          sendSignInLinkToEmail: () => uF,
          setPersistence: () => Gk,
          signInAnonymously: () => MF,
          signInWithCredential: () => OF,
          signInWithCustomToken: () => AF,
          signInWithEmailAndPassword: () => EF,
          signInWithEmailLink: () => ZF,
          signInWithPhoneNumber: () => bk,
          signInWithPopup: () => di,
          signInWithRedirect: () => Oi,
          signOut: () => yk,
          unlink: () => eF,
          updateCurrentUser: () => Kk,
          updateEmail: () => HF,
          updatePassword: () => nF,
          updatePhoneNumber: () => Gi,
          updateProfile: () => PF,
          useDeviceLanguage: () => fk,
          verifyBeforeUpdateEmail: () => SF,
          verifyPasswordResetCode: () => UF
        });
        var kV = FV(43900),
          iV = FV(43889);

        function lV(VV, GV) {
          var FV = {};
          for (var kV in VV) Object.prototype.hasOwnProperty.call(VV, kV) && GV.indexOf(kV) < 0 && (FV[kV] = VV[kV]);
          if (null != VV && "function" === typeof Object.getOwnPropertySymbols) {
            var iV = 0;
            for (kV = Object.getOwnPropertySymbols(VV); iV < kV.length; iV++) GV.indexOf(kV[iV]) < 0 && Object.prototype.propertyIsEnumerable.call(VV, kV[iV]) && (FV[kV[iV]] = VV[kV[iV]])
          }
          return FV
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var fV = FV(43909),
          KV = FV(43897);
        const yV = {
            PHONE: "phone",
            TOTP: "totp"
          },
          IV = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          dV = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          XV = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          MV = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function LV() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const jV = function() {
            return {
              "admin-restricted-operation": "This operation is restricted to administrators only.",
              "argument-error": "",
              "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
              "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
              "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
              "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
              "cordova-not-ready": "Cordova framework is not ready.",
              "cors-unsupported": "This browser is not supported.",
              "credential-already-in-use": "This credential is already associated with a different user account.",
              "custom-token-mismatch": "The custom token corresponds to a different audience.",
              "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
              "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
              "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
              "email-change-needs-verification": "Multi-factor users must always have a verified email.",
              "email-already-in-use": "The email address is already in use by another account.",
              "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',
              "expired-action-code": "The action code has expired.",
              "cancelled-popup-request": "This operation has been cancelled due to another conflicting popup being opened.",
              "internal-error": "An internal AuthError has occurred.",
              "invalid-app-credential": "The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.",
              "invalid-app-id": "The mobile app identifier is not registed for the current project.",
              "invalid-user-token": "This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.",
              "invalid-auth-event": "An internal AuthError has occurred.",
              "invalid-verification-code": "The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.",
              "invalid-continue-uri": "The continue URL provided in the request is invalid.",
              "invalid-cordova-configuration": "The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.",
              "invalid-custom-token": "The custom token format is incorrect. Please check the documentation.",
              "invalid-dynamic-link-domain": "The provided dynamic link domain is not configured or authorized for the current project.",
              "invalid-email": "The email address is badly formatted.",
              "invalid-emulator-scheme": "Emulator URL must start with a valid scheme (http:// or https://).",
              "invalid-api-key": "Your API key is invalid, please check you have copied it correctly.",
              "invalid-cert-hash": "The SHA-1 certificate hash provided is invalid.",
              "invalid-credential": "The supplied auth credential is malformed or has expired.",
              "invalid-message-payload": "The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-multi-factor-session": "The request does not contain a valid proof of first factor successful sign-in.",
              "invalid-oauth-provider": "EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.",
              "invalid-oauth-client-id": "The OAuth client ID provided is either invalid or does not match the specified API key.",
              "unauthorized-domain": "This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.",
              "invalid-action-code": "The action code is invalid. This can happen if the code is malformed, expired, or has already been used.",
              "wrong-password": "The password is invalid or the user does not have a password.",
              "invalid-persistence-type": "The specified persistence type is invalid. It can only be local, session or none.",
              "invalid-phone-number": "The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].",
              "invalid-provider-id": "The specified provider ID is invalid.",
              "invalid-recipient-email": "The email corresponding to this action failed to send as the provided recipient email address is invalid.",
              "invalid-sender": "The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-verification-id": "The verification ID used to create the phone auth credential is invalid.",
              "invalid-tenant-id": "The Auth instance's tenant ID is invalid.",
              "login-blocked": "Login blocked by user-provided method: {$originalMessage}",
              "missing-android-pkg-name": "An Android Package Name must be provided if the Android App is required to be installed.",
              "auth-domain-config-required": "Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.",
              "missing-app-credential": "The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.",
              "missing-verification-code": "The phone auth credential was created with an empty SMS verification code.",
              "missing-continue-uri": "A continue URL must be provided in the request.",
              "missing-iframe-start": "An internal AuthError has occurred.",
              "missing-ios-bundle-id": "An iOS Bundle ID must be provided if an App Store ID is provided.",
              "missing-or-invalid-nonce": "The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.",
              "missing-password": "A non-empty password must be provided",
              "missing-multi-factor-info": "No second factor identifier is provided.",
              "missing-multi-factor-session": "The request is missing proof of first factor successful sign-in.",
              "missing-phone-number": "To send verification codes, provide a phone number for the recipient.",
              "missing-verification-id": "The phone auth credential was created with an empty verification ID.",
              "app-deleted": "This instance of FirebaseApp has been deleted.",
              "multi-factor-info-not-found": "The user does not have a second factor matching the identifier provided.",
              "multi-factor-auth-required": "Proof of ownership of a second factor is required to complete sign-in.",
              "account-exists-with-different-credential": "An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.",
              "network-request-failed": "A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.",
              "no-auth-event": "An internal AuthError has occurred.",
              "no-such-provider": "User was not linked to an account with the given provider.",
              "null-user": "A null user object was provided as the argument for an operation which requires a non-null user object.",
              "operation-not-allowed": "The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.",
              "operation-not-supported-in-this-environment": 'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.',
              "popup-blocked": "Unable to establish a connection with the popup. It may have been blocked by the browser.",
              "popup-closed-by-user": "The popup has been closed by the user before finalizing the operation.",
              "provider-already-linked": "User can only be linked to one identity for the given provider.",
              "quota-exceeded": "The project's quota for this operation has been exceeded.",
              "redirect-cancelled-by-user": "The redirect operation has been cancelled by the user before finalizing.",
              "redirect-operation-pending": "A redirect sign-in operation is already pending.",
              "rejected-credential": "The request contains malformed or mismatching credentials.",
              "second-factor-already-in-use": "The second factor is already enrolled on this account.",
              "maximum-second-factor-count-exceeded": "The maximum allowed number of second factors on a user has been exceeded.",
              "tenant-id-mismatch": "The provided tenant ID does not match the Auth instance's tenant ID",
              timeout: "The operation has timed out.",
              "user-token-expired": "The user's credential is no longer valid. The user must sign in again.",
              "too-many-requests": "We have blocked all requests from this device due to unusual activity. Try again later.",
              "unauthorized-continue-uri": "The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.",
              "unsupported-first-factor": "Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.",
              "unsupported-persistence-type": "The current environment does not support the specified persistence type.",
              "unsupported-tenant-operation": "This operation is not supported in a multi-tenant context.",
              "unverified-email": "The operation requires a verified email.",
              "user-cancelled": "The user did not grant your application the permissions it requested.",
              "user-not-found": "There is no user record corresponding to this identifier. The user may have been deleted.",
              "user-disabled": "The user account has been disabled by an administrator.",
              "user-mismatch": "The supplied credentials do not correspond to the previously signed in user.",
              "user-signed-out": "",
              "weak-password": "The password must be 6 characters long or more.",
              "web-storage-unsupported": "This browser is not supported or 3rd party cookies and data may be disabled.",
              "already-initialized": "initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.",
              "missing-recaptcha-token": "The reCAPTCHA token is missing when sending request to the backend.",
              "invalid-recaptcha-token": "The reCAPTCHA token is invalid when sending request to the backend.",
              "invalid-recaptcha-action": "The reCAPTCHA action is invalid when sending request to the backend.",
              "recaptcha-not-enabled": "reCAPTCHA Enterprise integration is not enabled for this project.",
              "missing-client-type": "The reCAPTCHA client type is missing when sending request to the backend.",
              "missing-recaptcha-version": "The reCAPTCHA version is missing when sending request to the backend.",
              "invalid-req-type": "Invalid request parameters.",
              "invalid-recaptcha-version": "The reCAPTCHA version is invalid when sending request to the backend."
            }
          },
          RV = LV,
          eV = new kV.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          gV = {
            ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
            ARGUMENT_ERROR: "auth/argument-error",
            APP_NOT_AUTHORIZED: "auth/app-not-authorized",
            APP_NOT_INSTALLED: "auth/app-not-installed",
            CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
            CODE_EXPIRED: "auth/code-expired",
            CORDOVA_NOT_READY: "auth/cordova-not-ready",
            CORS_UNSUPPORTED: "auth/cors-unsupported",
            CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
            CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
            DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
            DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
            EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
            EMAIL_EXISTS: "auth/email-already-in-use",
            EMULATOR_CONFIG_FAILED: "auth/emulator-config-failed",
            EXPIRED_OOB_CODE: "auth/expired-action-code",
            EXPIRED_POPUP_REQUEST: "auth/cancelled-popup-request",
            INTERNAL_ERROR: "auth/internal-error",
            INVALID_API_KEY: "auth/invalid-api-key",
            INVALID_APP_CREDENTIAL: "auth/invalid-app-credential",
            INVALID_APP_ID: "auth/invalid-app-id",
            INVALID_AUTH: "auth/invalid-user-token",
            INVALID_AUTH_EVENT: "auth/invalid-auth-event",
            INVALID_CERT_HASH: "auth/invalid-cert-hash",
            INVALID_CODE: "auth/invalid-verification-code",
            INVALID_CONTINUE_URI: "auth/invalid-continue-uri",
            INVALID_CORDOVA_CONFIGURATION: "auth/invalid-cordova-configuration",
            INVALID_CUSTOM_TOKEN: "auth/invalid-custom-token",
            INVALID_DYNAMIC_LINK_DOMAIN: "auth/invalid-dynamic-link-domain",
            INVALID_EMAIL: "auth/invalid-email",
            INVALID_EMULATOR_SCHEME: "auth/invalid-emulator-scheme",
            INVALID_IDP_RESPONSE: "auth/invalid-credential",
            INVALID_MESSAGE_PAYLOAD: "auth/invalid-message-payload",
            INVALID_MFA_SESSION: "auth/invalid-multi-factor-session",
            INVALID_OAUTH_CLIENT_ID: "auth/invalid-oauth-client-id",
            INVALID_OAUTH_PROVIDER: "auth/invalid-oauth-provider",
            INVALID_OOB_CODE: "auth/invalid-action-code",
            INVALID_ORIGIN: "auth/unauthorized-domain",
            INVALID_PASSWORD: "auth/wrong-password",
            INVALID_PERSISTENCE: "auth/invalid-persistence-type",
            INVALID_PHONE_NUMBER: "auth/invalid-phone-number",
            INVALID_PROVIDER_ID: "auth/invalid-provider-id",
            INVALID_RECIPIENT_EMAIL: "auth/invalid-recipient-email",
            INVALID_SENDER: "auth/invalid-sender",
            INVALID_SESSION_INFO: "auth/invalid-verification-id",
            INVALID_TENANT_ID: "auth/invalid-tenant-id",
            MFA_INFO_NOT_FOUND: "auth/multi-factor-info-not-found",
            MFA_REQUIRED: "auth/multi-factor-auth-required",
            MISSING_ANDROID_PACKAGE_NAME: "auth/missing-android-pkg-name",
            MISSING_APP_CREDENTIAL: "auth/missing-app-credential",
            MISSING_AUTH_DOMAIN: "auth/auth-domain-config-required",
            MISSING_CODE: "auth/missing-verification-code",
            MISSING_CONTINUE_URI: "auth/missing-continue-uri",
            MISSING_IFRAME_START: "auth/missing-iframe-start",
            MISSING_IOS_BUNDLE_ID: "auth/missing-ios-bundle-id",
            MISSING_OR_INVALID_NONCE: "auth/missing-or-invalid-nonce",
            MISSING_MFA_INFO: "auth/missing-multi-factor-info",
            MISSING_MFA_SESSION: "auth/missing-multi-factor-session",
            MISSING_PHONE_NUMBER: "auth/missing-phone-number",
            MISSING_SESSION_INFO: "auth/missing-verification-id",
            MODULE_DESTROYED: "auth/app-deleted",
            NEED_CONFIRMATION: "auth/account-exists-with-different-credential",
            NETWORK_REQUEST_FAILED: "auth/network-request-failed",
            NULL_USER: "auth/null-user",
            NO_AUTH_EVENT: "auth/no-auth-event",
            NO_SUCH_PROVIDER: "auth/no-such-provider",
            OPERATION_NOT_ALLOWED: "auth/operation-not-allowed",
            OPERATION_NOT_SUPPORTED: "auth/operation-not-supported-in-this-environment",
            POPUP_BLOCKED: "auth/popup-blocked",
            POPUP_CLOSED_BY_USER: "auth/popup-closed-by-user",
            PROVIDER_ALREADY_LINKED: "auth/provider-already-linked",
            QUOTA_EXCEEDED: "auth/quota-exceeded",
            REDIRECT_CANCELLED_BY_USER: "auth/redirect-cancelled-by-user",
            REDIRECT_OPERATION_PENDING: "auth/redirect-operation-pending",
            REJECTED_CREDENTIAL: "auth/rejected-credential",
            SECOND_FACTOR_ALREADY_ENROLLED: "auth/second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "auth/maximum-second-factor-count-exceeded",
            TENANT_ID_MISMATCH: "auth/tenant-id-mismatch",
            TIMEOUT: "auth/timeout",
            TOKEN_EXPIRED: "auth/user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "auth/too-many-requests",
            UNAUTHORIZED_DOMAIN: "auth/unauthorized-continue-uri",
            UNSUPPORTED_FIRST_FACTOR: "auth/unsupported-first-factor",
            UNSUPPORTED_PERSISTENCE: "auth/unsupported-persistence-type",
            UNSUPPORTED_TENANT_OPERATION: "auth/unsupported-tenant-operation",
            UNVERIFIED_EMAIL: "auth/unverified-email",
            USER_CANCELLED: "auth/user-cancelled",
            USER_DELETED: "auth/user-not-found",
            USER_DISABLED: "auth/user-disabled",
            USER_MISMATCH: "auth/user-mismatch",
            USER_SIGNED_OUT: "auth/user-signed-out",
            WEAK_PASSWORD: "auth/weak-password",
            WEB_STORAGE_UNSUPPORTED: "auth/web-storage-unsupported",
            ALREADY_INITIALIZED: "auth/already-initialized",
            RECAPTCHA_NOT_ENABLED: "auth/recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "auth/missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "auth/invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "auth/invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "auth/missing-client-type",
            MISSING_RECAPTCHA_VERSION: "auth/missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "auth/invalid-recaptcha-version",
            INVALID_REQ_TYPE: "auth/invalid-req-type"
          },
          YV = new fV.g("@firebase/auth");

        function wV(VV) {
          if (YV.logLevel <= fV.d.ERROR) {
            for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
            YV.error(`Auth (${iV.f}): ${VV}`, ...FV)
          }
        }

        function oV(VV) {
          for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
          throw AV(VV, ...FV)
        }

        function OV(VV) {
          for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
          return AV(VV, ...FV)
        }

        function tV(VV, GV, FV) {
          const iV = Object.assign(Object.assign({}, RV()), {
            [GV]: FV
          });
          return new kV.f("auth", "Firebase", iV).create(GV, {
            appName: VV.name
          })
        }

        function qV(VV, GV, FV) {
          if (!(GV instanceof FV)) throw FV.name !== GV.constructor.name && oV(VV, "argument-error"), tV(VV, "argument-error", `Type of ${GV.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function AV(VV) {
          for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
          if ("string" !== typeof VV) {
            const GV = FV[0],
              kV = [...FV.slice(1)];
            return kV[0] && (kV[0].appName = VV.name), VV._errorFactory.create(GV, ...kV)
          }
          return eV.create(VV, ...FV)
        }

        function TV(VV, GV) {
          if (!VV) {
            for (var FV = arguments.length, kV = new Array(FV > 2 ? FV - 2 : 0), iV = 2; iV < FV; iV++) kV[iV - 2] = arguments[iV];
            throw AV(GV, ...kV)
          }
        }

        function cV(VV) {
          const GV = "INTERNAL ASSERTION FAILED: " + VV;
          throw wV(GV), new Error(GV)
        }

        function pV(VV, GV) {
          VV || cV(GV)
        }

        function aV() {
          var VV;
          return "undefined" !== typeof self && (null === (VV = self.location) || void 0 === VV ? void 0 : VV.href) || ""
        }

        function BV() {
          return "http:" === mV() || "https:" === mV()
        }

        function mV() {
          var VV;
          return "undefined" !== typeof self && (null === (VV = self.location) || void 0 === VV ? void 0 : VV.protocol) || null
        }
        class DV {
          constructor(VV, GV) {
            this.shortDelay = VV, this.longDelay = GV, pV(GV > VV, "Short delay should be less than long delay!"), this.isMobile = (0, kV.Z)() || (0, kV.$)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (BV() || (0, kV.P)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function CV(VV, GV) {
          pV(VV.emulator, "Emulator should always be set here");
          const {
            url: FV
          } = VV.emulator;
          return GV ? `${FV}${GV.startsWith("/")?GV.slice(1):GV}` : FV
        }
        class UV {
          static initialize(VV, GV, FV) {
            this.fetchImpl = VV, GV && (this.headersImpl = GV), FV && (this.responseImpl = FV)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void cV("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void cV("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void cV("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const JV = {
            CREDENTIAL_MISMATCH: "custom-token-mismatch",
            MISSING_CUSTOM_TOKEN: "internal-error",
            INVALID_IDENTIFIER: "invalid-email",
            MISSING_CONTINUE_URI: "internal-error",
            INVALID_PASSWORD: "wrong-password",
            MISSING_PASSWORD: "missing-password",
            EMAIL_EXISTS: "email-already-in-use",
            PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
            INVALID_IDP_RESPONSE: "invalid-credential",
            INVALID_PENDING_TOKEN: "invalid-credential",
            FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
            MISSING_REQ_TYPE: "internal-error",
            EMAIL_NOT_FOUND: "user-not-found",
            RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
            EXPIRED_OOB_CODE: "expired-action-code",
            INVALID_OOB_CODE: "invalid-action-code",
            MISSING_OOB_CODE: "internal-error",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
            INVALID_ID_TOKEN: "invalid-user-token",
            TOKEN_EXPIRED: "user-token-expired",
            USER_NOT_FOUND: "user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
            INVALID_CODE: "invalid-verification-code",
            INVALID_SESSION_INFO: "invalid-verification-id",
            INVALID_TEMPORARY_PROOF: "invalid-credential",
            MISSING_SESSION_INFO: "missing-verification-id",
            SESSION_EXPIRED: "code-expired",
            MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
            UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
            INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
            ADMIN_ONLY_OPERATION: "admin-restricted-operation",
            INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
            MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
            MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
            MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
            SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
            BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
            RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "missing-client-type",
            MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
            INVALID_REQ_TYPE: "invalid-req-type"
          },
          EV = new DV(3e4, 6e4);

        function uV(VV, GV) {
          return VV.tenantId && !GV.tenantId ? Object.assign(Object.assign({}, GV), {
            tenantId: VV.tenantId
          }) : GV
        }
        async function rV(VV, GV, FV, iV) {
          return ZV(VV, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let lV = {},
              fV = {};
            iV && ("GET" === GV ? fV = iV : lV = {
              body: JSON.stringify(iV)
            });
            const KV = (0, kV.fb)(Object.assign({
                key: VV.config.apiKey
              }, fV)).slice(1),
              yV = await VV._getAdditionalHeaders();
            return yV["Content-Type"] = "application/json", VV.languageCode && (yV["X-Firebase-Locale"] = VV.languageCode), UV.fetch()(vV(VV, VV.config.apiHost, FV, KV), Object.assign({
              method: GV,
              headers: yV,
              referrerPolicy: "no-referrer"
            }, lV))
          }))
        }
        async function ZV(VV, GV, FV) {
          VV._canInitEmulator = !1;
          const iV = Object.assign(Object.assign({}, JV), GV);
          try {
            const GV = new SV(VV),
              kV = await Promise.race([FV(), GV.promise]);
            GV.clearNetworkTimeout();
            const lV = await kV.json();
            if ("needConfirmation" in lV) throw PV(VV, "account-exists-with-different-credential", lV);
            if (kV.ok && !("errorMessage" in lV)) return lV;
            {
              const GV = kV.ok ? lV.errorMessage : lV.error.message,
                [FV, fV] = GV.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === FV) throw PV(VV, "credential-already-in-use", lV);
              if ("EMAIL_EXISTS" === FV) throw PV(VV, "email-already-in-use", lV);
              if ("USER_DISABLED" === FV) throw PV(VV, "user-disabled", lV);
              const KV = iV[FV] || FV.toLowerCase().replace(/[_\s]+/g, "-");
              if (fV) throw tV(VV, KV, fV);
              oV(VV, KV)
            }
          } catch (lV) {
            if (lV instanceof kV.h) throw lV;
            oV(VV, "network-request-failed", {
              message: String(lV)
            })
          }
        }
        async function WV(VV, GV, FV, kV) {
          let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const lV = await rV(VV, GV, FV, kV, iV);
          return "mfaPendingCredential" in lV && oV(VV, "multi-factor-auth-required", {
            _serverResponse: lV
          }), lV
        }

        function vV(VV, GV, FV, kV) {
          const iV = `${GV}${FV}?${kV}`;
          return VV.config.emulator ? CV(VV.config, iV) : `${VV.config.apiScheme}://${iV}`
        }
        class SV {
          constructor(VV) {
            this.auth = VV, this.timer = null, this.promise = new Promise(((VV, GV) => {
              this.timer = setTimeout((() => GV(OV(this.auth, "network-request-failed"))), EV.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function PV(VV, GV, FV) {
          const kV = {
            appName: VV.name
          };
          FV.email && (kV.email = FV.email), FV.phoneNumber && (kV.phoneNumber = FV.phoneNumber);
          const iV = OV(VV, GV, kV);
          return iV.customData._tokenResponse = FV, iV
        }

        function HV(VV) {
          if (VV) try {
            const GV = new Date(Number(VV));
            if (!isNaN(GV.getTime())) return GV.toUTCString()
          } catch (GV) {}
        }

        function nV(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, kV.H)(VV).getIdToken(GV)
        }
        async function xV(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const FV = (0, kV.H)(VV),
            iV = await FV.getIdToken(GV),
            lV = NV(iV);
          TV(lV && lV.exp && lV.auth_time && lV.iat, FV.auth, "internal-error");
          const fV = "object" === typeof lV.firebase ? lV.firebase : void 0,
            KV = null === fV || void 0 === fV ? void 0 : fV.sign_in_provider;
          return {
            claims: lV,
            token: iV,
            authTime: HV(sV(lV.auth_time)),
            issuedAtTime: HV(sV(lV.iat)),
            expirationTime: HV(sV(lV.exp)),
            signInProvider: KV || null,
            signInSecondFactor: (null === fV || void 0 === fV ? void 0 : fV.sign_in_second_factor) || null
          }
        }

        function sV(VV) {
          return 1e3 * Number(VV)
        }

        function NV(VV) {
          const [GV, FV, iV] = VV.split(".");
          if (void 0 === GV || void 0 === FV || void 0 === iV) return wV("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const VV = (0, kV.k)(FV);
            return VV ? JSON.parse(VV) : (wV("Failed to decode base64 JWT payload"), null)
          } catch (lV) {
            return wV("Caught error parsing JWT payload as JSON", null === lV || void 0 === lV ? void 0 : lV.toString()), null
          }
        }
        async function zV(VV, GV) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return GV;
          try {
            return await GV
          } catch (FV) {
            throw FV instanceof kV.h && function(VV) {
              let {
                code: GV
              } = VV;
              return "auth/user-disabled" === GV || "auth/user-token-expired" === GV
            }(FV) && VV.auth.currentUser === VV && await VV.auth.signOut(), FV
          }
        }
        class bV {
          constructor(VV) {
            this.user = VV, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(VV) {
            var GV;
            if (VV) {
              const VV = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), VV
            } {
              this.errorBackoff = 3e4;
              const VV = (null !== (GV = this.user.stsTokenManager.expirationTime) && void 0 !== GV ? GV : 0) - Date.now() - 3e5;
              return Math.max(0, VV)
            }
          }
          schedule() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const GV = this.getInterval(VV);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), GV)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (VV) {
              return void("auth/network-request-failed" === (null === VV || void 0 === VV ? void 0 : VV.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class hV {
          constructor(VV, GV) {
            this.createdAt = VV, this.lastLoginAt = GV, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = HV(this.lastLoginAt), this.creationTime = HV(this.createdAt)
          }
          _copy(VV) {
            this.createdAt = VV.createdAt, this.lastLoginAt = VV.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function QV(VV) {
          var GV;
          const FV = VV.auth,
            kV = await VV.getIdToken(),
            iV = await zV(VV, async function(VV, GV) {
              return rV(VV, "POST", "/v1/accounts:lookup", GV)
            }(FV, {
              idToken: kV
            }));
          TV(null === iV || void 0 === iV ? void 0 : iV.users.length, FV, "internal-error");
          const fV = iV.users[0];
          VV._notifyReloadListener(fV);
          const KV = (null === (GV = fV.providerUserInfo) || void 0 === GV ? void 0 : GV.length) ? fV.providerUserInfo.map((VV => {
            var {
              providerId: GV
            } = VV, FV = lV(VV, ["providerId"]);
            return {
              providerId: GV,
              uid: FV.rawId || "",
              displayName: FV.displayName || null,
              email: FV.email || null,
              phoneNumber: FV.phoneNumber || null,
              photoURL: FV.photoUrl || null
            }
          })) : [];
          const yV = (IV = VV.providerData, dV = KV, [...IV.filter((VV => !dV.some((GV => GV.providerId === VV.providerId)))), ...dV]);
          var IV, dV;
          const XV = VV.isAnonymous,
            MV = !(VV.email && fV.passwordHash) && !(null === yV || void 0 === yV ? void 0 : yV.length),
            LV = !!XV && MV,
            jV = {
              uid: fV.localId,
              displayName: fV.displayName || null,
              photoURL: fV.photoUrl || null,
              email: fV.email || null,
              emailVerified: fV.emailVerified || !1,
              phoneNumber: fV.phoneNumber || null,
              tenantId: fV.tenantId || null,
              providerData: yV,
              metadata: new hV(fV.createdAt, fV.lastLoginAt),
              isAnonymous: LV
            };
          Object.assign(VV, jV)
        }
        async function VG(VV) {
          const GV = (0, kV.H)(VV);
          await QV(GV), await GV.auth._persistUserIfCurrent(GV), GV.auth._notifyListenersIfCurrent(GV)
        }
        class GG {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(VV) {
            TV(VV.idToken, "internal-error"), TV("undefined" !== typeof VV.idToken, "internal-error"), TV("undefined" !== typeof VV.refreshToken, "internal-error");
            const GV = "expiresIn" in VV && "undefined" !== typeof VV.expiresIn ? Number(VV.expiresIn) : function(VV) {
              const GV = NV(VV);
              return TV(GV, "internal-error"), TV("undefined" !== typeof GV.exp, "internal-error"), TV("undefined" !== typeof GV.iat, "internal-error"), Number(GV.exp) - Number(GV.iat)
            }(VV.idToken);
            this.updateTokensAndExpiration(VV.idToken, VV.refreshToken, GV)
          }
          async getToken(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return TV(!this.accessToken || this.refreshToken, VV, "user-token-expired"), GV || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(VV, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(VV, GV) {
            const {
              accessToken: FV,
              refreshToken: iV,
              expiresIn: lV
            } = await async function(VV, GV) {
              const FV = await ZV(VV, {}, (async () => {
                const FV = (0, kV.fb)({
                    grant_type: "refresh_token",
                    refresh_token: GV
                  }).slice(1),
                  {
                    tokenApiHost: iV,
                    apiKey: lV
                  } = VV.config,
                  fV = vV(VV, iV, "/v1/token", `key=${lV}`),
                  KV = await VV._getAdditionalHeaders();
                return KV["Content-Type"] = "application/x-www-form-urlencoded", UV.fetch()(fV, {
                  method: "POST",
                  headers: KV,
                  body: FV
                })
              }));
              return {
                accessToken: FV.access_token,
                expiresIn: FV.expires_in,
                refreshToken: FV.refresh_token
              }
            }(VV, GV);
            this.updateTokensAndExpiration(FV, iV, Number(lV))
          }
          updateTokensAndExpiration(VV, GV, FV) {
            this.refreshToken = GV || null, this.accessToken = VV || null, this.expirationTime = Date.now() + 1e3 * FV
          }
          static fromJSON(VV, GV) {
            const {
              refreshToken: FV,
              accessToken: kV,
              expirationTime: iV
            } = GV, lV = new GG;
            return FV && (TV("string" === typeof FV, "internal-error", {
              appName: VV
            }), lV.refreshToken = FV), kV && (TV("string" === typeof kV, "internal-error", {
              appName: VV
            }), lV.accessToken = kV), iV && (TV("number" === typeof iV, "internal-error", {
              appName: VV
            }), lV.expirationTime = iV), lV
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(VV) {
            this.accessToken = VV.accessToken, this.refreshToken = VV.refreshToken, this.expirationTime = VV.expirationTime
          }
          _clone() {
            return Object.assign(new GG, this.toJSON())
          }
          _performRefresh() {
            return cV("not implemented")
          }
        }

        function FG(VV, GV) {
          TV("string" === typeof VV || "undefined" === typeof VV, "internal-error", {
            appName: GV
          })
        }
        class kG {
          constructor(VV) {
            var {
              uid: GV,
              auth: FV,
              stsTokenManager: kV
            } = VV, iV = lV(VV, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new bV(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = GV, this.auth = FV, this.stsTokenManager = kV, this.accessToken = kV.accessToken, this.displayName = iV.displayName || null, this.email = iV.email || null, this.emailVerified = iV.emailVerified || !1, this.phoneNumber = iV.phoneNumber || null, this.photoURL = iV.photoURL || null, this.isAnonymous = iV.isAnonymous || !1, this.tenantId = iV.tenantId || null, this.providerData = iV.providerData ? [...iV.providerData] : [], this.metadata = new hV(iV.createdAt || void 0, iV.lastLoginAt || void 0)
          }
          async getIdToken(VV) {
            const GV = await zV(this, this.stsTokenManager.getToken(this.auth, VV));
            return TV(GV, this.auth, "internal-error"), this.accessToken !== GV && (this.accessToken = GV, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), GV
          }
          getIdTokenResult(VV) {
            return xV(this, VV)
          }
          reload() {
            return VG(this)
          }
          _assign(VV) {
            this !== VV && (TV(this.uid === VV.uid, this.auth, "internal-error"), this.displayName = VV.displayName, this.photoURL = VV.photoURL, this.email = VV.email, this.emailVerified = VV.emailVerified, this.phoneNumber = VV.phoneNumber, this.isAnonymous = VV.isAnonymous, this.tenantId = VV.tenantId, this.providerData = VV.providerData.map((VV => Object.assign({}, VV))), this.metadata._copy(VV.metadata), this.stsTokenManager._assign(VV.stsTokenManager))
          }
          _clone(VV) {
            const GV = new kG(Object.assign(Object.assign({}, this), {
              auth: VV,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return GV.metadata._copy(this.metadata), GV
          }
          _onReload(VV) {
            TV(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = VV, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(VV) {
            this.reloadListener ? this.reloadListener(VV) : this.reloadUserInfo = VV
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              FV = !1;
            VV.idToken && VV.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(VV), FV = !0), GV && await QV(this), await this.auth._persistUserIfCurrent(this), FV && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const VV = await this.getIdToken();
            return await zV(this, async function(VV, GV) {
              return rV(VV, "POST", "/v1/accounts:delete", GV)
            }(this.auth, {
              idToken: VV
            })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut()
          }
          toJSON() {
            return Object.assign(Object.assign({
              uid: this.uid,
              email: this.email || void 0,
              emailVerified: this.emailVerified,
              displayName: this.displayName || void 0,
              isAnonymous: this.isAnonymous,
              photoURL: this.photoURL || void 0,
              phoneNumber: this.phoneNumber || void 0,
              tenantId: this.tenantId || void 0,
              providerData: this.providerData.map((VV => Object.assign({}, VV))),
              stsTokenManager: this.stsTokenManager.toJSON(),
              _redirectEventId: this._redirectEventId
            }, this.metadata.toJSON()), {
              apiKey: this.auth.config.apiKey,
              appName: this.auth.name
            })
          }
          get refreshToken() {
            return this.stsTokenManager.refreshToken || ""
          }
          static _fromJSON(VV, GV) {
            var FV, kV, iV, lV, fV, KV, yV, IV;
            const dV = null !== (FV = GV.displayName) && void 0 !== FV ? FV : void 0,
              XV = null !== (kV = GV.email) && void 0 !== kV ? kV : void 0,
              MV = null !== (iV = GV.phoneNumber) && void 0 !== iV ? iV : void 0,
              LV = null !== (lV = GV.photoURL) && void 0 !== lV ? lV : void 0,
              jV = null !== (fV = GV.tenantId) && void 0 !== fV ? fV : void 0,
              RV = null !== (KV = GV._redirectEventId) && void 0 !== KV ? KV : void 0,
              eV = null !== (yV = GV.createdAt) && void 0 !== yV ? yV : void 0,
              gV = null !== (IV = GV.lastLoginAt) && void 0 !== IV ? IV : void 0,
              {
                uid: YV,
                emailVerified: wV,
                isAnonymous: oV,
                providerData: OV,
                stsTokenManager: tV
              } = GV;
            TV(YV && tV, VV, "internal-error");
            const qV = GG.fromJSON(this.name, tV);
            TV("string" === typeof YV, VV, "internal-error"), FG(dV, VV.name), FG(XV, VV.name), TV("boolean" === typeof wV, VV, "internal-error"), TV("boolean" === typeof oV, VV, "internal-error"), FG(MV, VV.name), FG(LV, VV.name), FG(jV, VV.name), FG(RV, VV.name), FG(eV, VV.name), FG(gV, VV.name);
            const AV = new kG({
              uid: YV,
              auth: VV,
              email: XV,
              emailVerified: wV,
              displayName: dV,
              isAnonymous: oV,
              photoURL: LV,
              phoneNumber: MV,
              tenantId: jV,
              stsTokenManager: qV,
              createdAt: eV,
              lastLoginAt: gV
            });
            return OV && Array.isArray(OV) && (AV.providerData = OV.map((VV => Object.assign({}, VV)))), RV && (AV._redirectEventId = RV), AV
          }
          static async _fromIdTokenResponse(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const kV = new GG;
            kV.updateFromServerResponse(GV);
            const iV = new kG({
              uid: GV.localId,
              auth: VV,
              stsTokenManager: kV,
              isAnonymous: FV
            });
            return await QV(iV), iV
          }
        }
        const iG = new Map;

        function lG(VV) {
          pV(VV instanceof Function, "Expected a class definition");
          let GV = iG.get(VV);
          return GV ? (pV(GV instanceof VV, "Instance stored in cache mismatched with class"), GV) : (GV = new VV, iG.set(VV, GV), GV)
        }
        class fG {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(VV, GV) {
            this.storage[VV] = GV
          }
          async _get(VV) {
            const GV = this.storage[VV];
            return void 0 === GV ? null : GV
          }
          async _remove(VV) {
            delete this.storage[VV]
          }
          _addListener(VV, GV) {}
          _removeListener(VV, GV) {}
        }
        fG.type = "NONE";
        const KG = fG;

        function yG(VV, GV, FV) {
          return `firebase:${VV}:${GV}:${FV}`
        }
        class IG {
          constructor(VV, GV, FV) {
            this.persistence = VV, this.auth = GV, this.userKey = FV;
            const {
              config: kV,
              name: iV
            } = this.auth;
            this.fullUserKey = yG(this.userKey, kV.apiKey, iV), this.fullPersistenceKey = yG("persistence", kV.apiKey, iV), this.boundEventHandler = GV._onStorageEvent.bind(GV), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(VV) {
            return this.persistence._set(this.fullUserKey, VV.toJSON())
          }
          async getCurrentUser() {
            const VV = await this.persistence._get(this.fullUserKey);
            return VV ? kG._fromJSON(this.auth, VV) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(VV) {
            if (this.persistence === VV) return;
            const GV = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = VV, GV ? this.setCurrentUser(GV) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!GV.length) return new IG(lG(KG), VV, FV);
            const kV = (await Promise.all(GV.map((async VV => {
              if (await VV._isAvailable()) return VV
            })))).filter((VV => VV));
            let iV = kV[0] || lG(KG);
            const lV = yG(FV, VV.config.apiKey, VV.name);
            let fV = null;
            for (const IV of GV) try {
              const GV = await IV._get(lV);
              if (GV) {
                const FV = kG._fromJSON(VV, GV);
                IV !== iV && (fV = FV), iV = IV;
                break
              }
            } catch (yV) {}
            const KV = kV.filter((VV => VV._shouldAllowMigration));
            return iV._shouldAllowMigration && KV.length ? (iV = KV[0], fV && await iV._set(lV, fV.toJSON()), await Promise.all(GV.map((async VV => {
              if (VV !== iV) try {
                await VV._remove(lV)
              } catch (yV) {}
            }))), new IG(iV, VV, FV)) : new IG(iV, VV, FV)
          }
        }

        function dG(VV) {
          const GV = VV.toLowerCase();
          if (GV.includes("opera/") || GV.includes("opr/") || GV.includes("opios/")) return "Opera";
          if (jG(GV)) return "IEMobile";
          if (GV.includes("msie") || GV.includes("trident/")) return "IE";
          if (GV.includes("edge/")) return "Edge";
          if (XG(GV)) return "Firefox";
          if (GV.includes("silk/")) return "Silk";
          if (eG(GV)) return "Blackberry";
          if (gG(GV)) return "Webos";
          if (MG(GV)) return "Safari";
          if ((GV.includes("chrome/") || LG(GV)) && !GV.includes("edge/")) return "Chrome";
          if (RG(GV)) return "Android";
          {
            const GV = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              FV = VV.match(GV);
            if (2 === (null === FV || void 0 === FV ? void 0 : FV.length)) return FV[1]
          }
          return "Other"
        }

        function XG() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kV.L)();
          return /firefox\//i.test(VV)
        }

        function MG() {
          const VV = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kV.L)()).toLowerCase();
          return VV.includes("safari/") && !VV.includes("chrome/") && !VV.includes("crios/") && !VV.includes("android")
        }

        function LG() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kV.L)();
          return /crios\//i.test(VV)
        }

        function jG() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kV.L)();
          return /iemobile/i.test(VV)
        }

        function RG() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kV.L)();
          return /android/i.test(VV)
        }

        function eG() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kV.L)();
          return /blackberry/i.test(VV)
        }

        function gG() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kV.L)();
          return /webos/i.test(VV)
        }

        function YG() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kV.L)();
          return /iphone|ipad|ipod/i.test(VV) || /macintosh/i.test(VV) && /mobile/i.test(VV)
        }

        function wG() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kV.L)();
          return YG(VV) || RG(VV) || gG(VV) || eG(VV) || /windows phone/i.test(VV) || jG(VV)
        }

        function oG(VV) {
          let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (VV) {
            case "Browser":
              GV = dG((0, kV.L)());
              break;
            case "Worker":
              GV = `${dG((0,kV.L)())}-${VV}`;
              break;
            default:
              GV = VV
          }
          const lV = FV.length ? FV.join(",") : "FirebaseCore-web";
          return `${GV}/JsCore/${iV.f}/${lV}`
        }
        async function OG(VV, GV) {
          return rV(VV, "GET", "/v2/recaptchaConfig", uV(VV, GV))
        }

        function tG(VV) {
          return void 0 !== VV && void 0 !== VV.getResponse
        }

        function qG(VV) {
          return void 0 !== VV && void 0 !== VV.enterprise
        }
        class AG {
          constructor(VV) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === VV.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = VV.recaptchaKey.split("/")[3], this.emailPasswordEnabled = VV.recaptchaEnforcementState.some((VV => "EMAIL_PASSWORD_PROVIDER" === VV.provider && "OFF" !== VV.enforcementState))
          }
        }

        function TG(VV) {
          return new Promise(((GV, FV) => {
            const kV = document.createElement("script");
            kV.setAttribute("src", VV), kV.onload = GV, kV.onerror = VV => {
                const GV = OV("internal-error");
                GV.customData = VV, FV(GV)
              }, kV.type = "text/javascript", kV.charset = "UTF-8",
              function() {
                var VV, GV;
                return null !== (GV = null === (VV = document.getElementsByTagName("head")) || void 0 === VV ? void 0 : VV[0]) && void 0 !== GV ? GV : document
              }().appendChild(kV)
          }))
        }

        function cG(VV) {
          return `__${VV}${Math.floor(1e6*Math.random())}`
        }
        class pG {
          constructor(VV) {
            this.type = "recaptcha-enterprise", this.auth = DG(VV)
          }
          async verify() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function FV(GV, FV, kV) {
              const iV = window.grecaptcha;
              qG(iV) ? iV.enterprise.ready((() => {
                iV.enterprise.execute(GV, {
                  action: VV
                }).then((VV => {
                  FV(VV)
                })).catch((() => {
                  FV("NO_RECAPTCHA")
                }))
              })) : kV(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((VV, kV) => {
              (async function(VV) {
                if (!GV) {
                  if (null == VV.tenantId && null != VV._agentRecaptchaConfig) return VV._agentRecaptchaConfig.siteKey;
                  if (null != VV.tenantId && void 0 !== VV._tenantRecaptchaConfigs[VV.tenantId]) return VV._tenantRecaptchaConfigs[VV.tenantId].siteKey
                }
                return new Promise((async (GV, FV) => {
                  OG(VV, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((kV => {
                    if (void 0 !== kV.recaptchaKey) {
                      const FV = new AG(kV);
                      return null == VV.tenantId ? VV._agentRecaptchaConfig = FV : VV._tenantRecaptchaConfigs[VV.tenantId] = FV, GV(FV.siteKey)
                    }
                    FV(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((VV => {
                    FV(VV)
                  }))
                }))
              })(this.auth).then((iV => {
                if (!GV && qG(window.grecaptcha)) FV(iV, VV, kV);
                else {
                  if ("undefined" === typeof window) return void kV(new Error("RecaptchaVerifier is only supported in browser"));
                  TG("https://www.google.com/recaptcha/enterprise.js?render=" + iV).then((() => {
                    FV(iV, VV, kV)
                  })).catch((VV => {
                    kV(VV)
                  }))
                }
              })).catch((VV => {
                kV(VV)
              }))
            }))
          }
        }
        async function aG(VV, GV, FV) {
          let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const iV = new pG(VV);
          let lV;
          try {
            lV = await iV.verify(FV)
          } catch (KV) {
            lV = await iV.verify(FV, !0)
          }
          const fV = Object.assign({}, GV);
          return kV ? Object.assign(fV, {
            captchaResp: lV
          }) : Object.assign(fV, {
            captchaResponse: lV
          }), Object.assign(fV, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(fV, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), fV
        }
        class BG {
          constructor(VV) {
            this.auth = VV, this.queue = []
          }
          pushCallback(VV, GV) {
            const FV = GV => new Promise(((FV, kV) => {
              try {
                FV(VV(GV))
              } catch (iV) {
                kV(iV)
              }
            }));
            FV.onAbort = GV, this.queue.push(FV);
            const kV = this.queue.length - 1;
            return () => {
              this.queue[kV] = () => Promise.resolve()
            }
          }
          async runMiddleware(VV) {
            if (this.auth.currentUser === VV) return;
            const GV = [];
            try {
              for (const FV of this.queue) await FV(VV), FV.onAbort && GV.push(FV.onAbort)
            } catch (FV) {
              GV.reverse();
              for (const VV of GV) try {
                VV()
              } catch (kV) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === FV || void 0 === FV ? void 0 : FV.message
              })
            }
          }
        }
        class mG {
          constructor(VV, GV, FV, kV) {
            this.app = VV, this.heartbeatServiceProvider = GV, this.appCheckServiceProvider = FV, this.config = kV, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new CG(this), this.idTokenSubscription = new CG(this), this.beforeStateQueue = new BG(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = eV, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = VV.name, this.clientVersion = kV.sdkClientVersion
          }
          _initializeWithPersistence(VV, GV) {
            return GV && (this._popupRedirectResolver = lG(GV)), this._initializationPromise = this.queue((async () => {
              var FV, kV;
              if (!this._deleted && (this.persistenceManager = await IG.create(this, VV), !this._deleted)) {
                if (null === (FV = this._popupRedirectResolver) || void 0 === FV ? void 0 : FV._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (iV) {}
                await this.initializeCurrentUser(GV), this.lastNotifiedUid = (null === (kV = this.currentUser) || void 0 === kV ? void 0 : kV.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const VV = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || VV ? this.currentUser && VV && this.currentUser.uid === VV.uid ? (this._currentUser._assign(VV), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(VV, !0) : void 0
          }
          async initializeCurrentUser(VV) {
            var GV;
            const FV = await this.assertedPersistence.getCurrentUser();
            let kV = FV,
              iV = !1;
            if (VV && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const FV = null === (GV = this.redirectUser) || void 0 === GV ? void 0 : GV._redirectEventId,
                lV = null === kV || void 0 === kV ? void 0 : kV._redirectEventId,
                fV = await this.tryRedirectSignIn(VV);
              FV && FV !== lV || !(null === fV || void 0 === fV ? void 0 : fV.user) || (kV = fV.user, iV = !0)
            }
            if (!kV) return this.directlySetCurrentUser(null);
            if (!kV._redirectEventId) {
              if (iV) try {
                await this.beforeStateQueue.runMiddleware(kV)
              } catch (lV) {
                kV = FV, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(lV)))
              }
              return kV ? this.reloadAndSetCurrentUserOrClear(kV) : this.directlySetCurrentUser(null)
            }
            return TV(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === kV._redirectEventId ? this.directlySetCurrentUser(kV) : this.reloadAndSetCurrentUserOrClear(kV)
          }
          async tryRedirectSignIn(VV) {
            let GV = null;
            try {
              GV = await this._popupRedirectResolver._completeRedirectFn(this, VV, !0)
            } catch (FV) {
              await this._setRedirectUser(null)
            }
            return GV
          }
          async reloadAndSetCurrentUserOrClear(VV) {
            try {
              await QV(VV)
            } catch (GV) {
              if ("auth/network-request-failed" !== (null === GV || void 0 === GV ? void 0 : GV.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(VV)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const VV = navigator;
              return VV.languages && VV.languages[0] || VV.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(VV) {
            const GV = VV ? (0, kV.H)(VV) : null;
            return GV && TV(GV.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(GV && GV._clone(this))
          }
          async _updateCurrentUser(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return VV && TV(this.tenantId === VV.tenantId, this, "tenant-id-mismatch"), GV || await this.beforeStateQueue.runMiddleware(VV), this.queue((async () => {
              await this.directlySetCurrentUser(VV), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(VV) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(lG(VV))
            }))
          }
          async initializeRecaptchaConfig() {
            const VV = await OG(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              GV = new AG(VV);
            if (null == this.tenantId ? this._agentRecaptchaConfig = GV : this._tenantRecaptchaConfigs[this.tenantId] = GV, GV.emailPasswordEnabled) {
              new pG(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(VV) {
            this._errorFactory = new kV.f("auth", "Firebase", VV())
          }
          onAuthStateChanged(VV, GV, FV) {
            return this.registerStateListener(this.authStateSubscription, VV, GV, FV)
          }
          beforeAuthStateChanged(VV, GV) {
            return this.beforeStateQueue.pushCallback(VV, GV)
          }
          onIdTokenChanged(VV, GV, FV) {
            return this.registerStateListener(this.idTokenSubscription, VV, GV, FV)
          }
          toJSON() {
            var VV;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (VV = this._currentUser) || void 0 === VV ? void 0 : VV.toJSON()
            }
          }
          async _setRedirectUser(VV, GV) {
            const FV = await this.getOrInitRedirectPersistenceManager(GV);
            return null === VV ? FV.removeCurrentUser() : FV.setCurrentUser(VV)
          }
          async getOrInitRedirectPersistenceManager(VV) {
            if (!this.redirectPersistenceManager) {
              const GV = VV && lG(VV) || this._popupRedirectResolver;
              TV(GV, this, "argument-error"), this.redirectPersistenceManager = await IG.create(this, [lG(GV._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(VV) {
            var GV, FV;
            return this._isInitialized && await this.queue((async () => {})), (null === (GV = this._currentUser) || void 0 === GV ? void 0 : GV._redirectEventId) === VV ? this._currentUser : (null === (FV = this.redirectUser) || void 0 === FV ? void 0 : FV._redirectEventId) === VV ? this.redirectUser : null
          }
          async _persistUserIfCurrent(VV) {
            if (VV === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(VV)))
          }
          _notifyListenersIfCurrent(VV) {
            VV === this.currentUser && this.notifyAuthListeners()
          }
          _key() {
            return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
          }
          _startProactiveRefresh() {
            this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh()
          }
          _stopProactiveRefresh() {
            this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh()
          }
          get _currentUser() {
            return this.currentUser
          }
          notifyAuthListeners() {
            var VV, GV;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const FV = null !== (GV = null === (VV = this.currentUser) || void 0 === VV ? void 0 : VV.uid) && void 0 !== GV ? GV : null;
            this.lastNotifiedUid !== FV && (this.lastNotifiedUid = FV, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(VV, GV, FV, kV) {
            if (this._deleted) return () => {};
            const iV = "function" === typeof GV ? GV : GV.next.bind(GV),
              lV = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return TV(lV, this, "internal-error"), lV.then((() => iV(this.currentUser))), "function" === typeof GV ? VV.addObserver(GV, FV, kV) : VV.addObserver(GV)
          }
          async directlySetCurrentUser(VV) {
            this.currentUser && this.currentUser !== VV && this._currentUser._stopProactiveRefresh(), VV && this.isProactiveRefreshEnabled && VV._startProactiveRefresh(), this.currentUser = VV, VV ? await this.assertedPersistence.setCurrentUser(VV) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(VV) {
            return this.operations = this.operations.then(VV, VV), this.operations
          }
          get assertedPersistence() {
            return TV(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(VV) {
            VV && !this.frameworks.includes(VV) && (this.frameworks.push(VV), this.frameworks.sort(), this.clientVersion = oG(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var VV;
            const GV = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (GV["X-Firebase-gmpid"] = this.app.options.appId);
            const FV = await (null === (VV = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === VV ? void 0 : VV.getHeartbeatsHeader());
            FV && (GV["X-Firebase-Client"] = FV);
            const kV = await this._getAppCheckToken();
            return kV && (GV["X-Firebase-AppCheck"] = kV), GV
          }
          async _getAppCheckToken() {
            var VV;
            const GV = await (null === (VV = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === VV ? void 0 : VV.getToken());
            return (null === GV || void 0 === GV ? void 0 : GV.error) && function(VV) {
              if (YV.logLevel <= fV.d.WARN) {
                for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
                YV.warn(`Auth (${iV.f}): ${VV}`, ...FV)
              }
            }(`Error while retrieving App Check token: ${GV.error}`), null === GV || void 0 === GV ? void 0 : GV.token
          }
        }

        function DG(VV) {
          return (0, kV.H)(VV)
        }
        class CG {
          constructor(VV) {
            this.auth = VV, this.observer = null, this.addObserver = (0, kV.t)((VV => this.observer = VV))
          }
          get next() {
            return TV(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function UG(VV, GV) {
          const FV = (0, iV.x)(VV, "auth");
          if (FV.isInitialized()) {
            const VV = FV.getImmediate(),
              iV = FV.getOptions();
            if ((0, kV.x)(iV, null !== GV && void 0 !== GV ? GV : {})) return VV;
            oV(VV, "already-initialized")
          }
          return FV.initialize({
            options: GV
          })
        }

        function JG(VV, GV, FV) {
          const kV = DG(VV);
          TV(kV._canInitEmulator, kV, "emulator-config-failed"), TV(/^https?:\/\//.test(GV), kV, "invalid-emulator-scheme");
          const iV = !!(null === FV || void 0 === FV ? void 0 : FV.disableWarnings),
            lV = EG(GV),
            {
              host: fV,
              port: KV
            } = function(VV) {
              const GV = EG(VV),
                FV = /(\/\/)?([^?#/]+)/.exec(VV.substr(GV.length));
              if (!FV) return {
                host: "",
                port: null
              };
              const kV = FV[2].split("@").pop() || "",
                iV = /^(\[[^\]]+\])(:|$)/.exec(kV);
              if (iV) {
                const VV = iV[1];
                return {
                  host: VV,
                  port: uG(kV.substr(VV.length + 1))
                }
              } {
                const [VV, GV] = kV.split(":");
                return {
                  host: VV,
                  port: uG(GV)
                }
              }
            }(GV),
            yV = null === KV ? "" : `:${KV}`;
          kV.config.emulator = {
            url: `${lV}//${fV}${yV}/`
          }, kV.settings.appVerificationDisabledForTesting = !0, kV.emulatorConfig = Object.freeze({
            host: fV,
            port: KV,
            protocol: lV.replace(":", ""),
            options: Object.freeze({
              disableWarnings: iV
            })
          }), iV || function() {
            function VV() {
              const VV = document.createElement("p"),
                GV = VV.style;
              VV.innerText = "Running in emulator mode. Do not use with production credentials.", GV.position = "fixed", GV.width = "100%", GV.backgroundColor = "#ffffff", GV.border = ".1em solid #000000", GV.color = "#b50000", GV.bottom = "0px", GV.left = "0px", GV.margin = "0px", GV.zIndex = "10000", GV.textAlign = "center", VV.classList.add("firebase-emulator-warning"), document.body.appendChild(VV)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", VV) : VV())
          }()
        }

        function EG(VV) {
          const GV = VV.indexOf(":");
          return GV < 0 ? "" : VV.substr(0, GV + 1)
        }

        function uG(VV) {
          if (!VV) return null;
          const GV = Number(VV);
          return isNaN(GV) ? null : GV
        }
        class rG {
          constructor(VV, GV) {
            this.providerId = VV, this.signInMethod = GV
          }
          toJSON() {
            return cV("not implemented")
          }
          _getIdTokenResponse(VV) {
            return cV("not implemented")
          }
          _linkToIdToken(VV, GV) {
            return cV("not implemented")
          }
          _getReauthenticationResolver(VV) {
            return cV("not implemented")
          }
        }
        async function ZG(VV, GV) {
          return rV(VV, "POST", "/v1/accounts:resetPassword", uV(VV, GV))
        }
        async function WG(VV, GV) {
          return rV(VV, "POST", "/v1/accounts:update", GV)
        }
        async function vG(VV, GV) {
          return WV(VV, "POST", "/v1/accounts:signInWithPassword", uV(VV, GV))
        }
        async function SG(VV, GV) {
          return rV(VV, "POST", "/v1/accounts:sendOobCode", uV(VV, GV))
        }
        async function PG(VV, GV) {
          return SG(VV, GV)
        }
        async function HG(VV, GV) {
          return SG(VV, GV)
        }
        class nG extends rG {
          constructor(VV, GV, FV) {
            let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", FV), this._email = VV, this._password = GV, this._tenantId = kV
          }
          static _fromEmailAndPassword(VV, GV) {
            return new nG(VV, GV, "password")
          }
          static _fromEmailAndCode(VV, GV) {
            return new nG(VV, GV, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(VV) {
            const GV = "string" === typeof VV ? JSON.parse(VV) : VV;
            if ((null === GV || void 0 === GV ? void 0 : GV.email) && (null === GV || void 0 === GV ? void 0 : GV.password)) {
              if ("password" === GV.signInMethod) return this._fromEmailAndPassword(GV.email, GV.password);
              if ("emailLink" === GV.signInMethod) return this._fromEmailAndCode(GV.email, GV.password, GV.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(VV) {
            var GV;
            switch (this.signInMethod) {
              case "password":
                const FV = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (GV = VV._getRecaptchaConfig()) || void 0 === GV ? void 0 : GV.emailPasswordEnabled) {
                  const GV = await aG(VV, FV, "signInWithPassword");
                  return vG(VV, GV)
                }
                return vG(VV, FV).catch((async GV => {
                  if ("auth/missing-recaptcha-token" === GV.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const GV = await aG(VV, FV, "signInWithPassword");
                    return vG(VV, GV)
                  }
                  return Promise.reject(GV)
                }));
              case "emailLink":
                return async function(VV, GV) {
                  return WV(VV, "POST", "/v1/accounts:signInWithEmailLink", uV(VV, GV))
                }(VV, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                oV(VV, "internal-error")
            }
          }
          async _linkToIdToken(VV, GV) {
            switch (this.signInMethod) {
              case "password":
                return WG(VV, {
                  idToken: GV,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(VV, GV) {
                  return WV(VV, "POST", "/v1/accounts:signInWithEmailLink", uV(VV, GV))
                }(VV, {
                  idToken: GV,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                oV(VV, "internal-error")
            }
          }
          _getReauthenticationResolver(VV) {
            return this._getIdTokenResponse(VV)
          }
        }
        async function xG(VV, GV) {
          return WV(VV, "POST", "/v1/accounts:signInWithIdp", uV(VV, GV))
        }
        class sG extends rG {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(VV) {
            const GV = new sG(VV.providerId, VV.signInMethod);
            return VV.idToken || VV.accessToken ? (VV.idToken && (GV.idToken = VV.idToken), VV.accessToken && (GV.accessToken = VV.accessToken), VV.nonce && !VV.pendingToken && (GV.nonce = VV.nonce), VV.pendingToken && (GV.pendingToken = VV.pendingToken)) : VV.oauthToken && VV.oauthTokenSecret ? (GV.accessToken = VV.oauthToken, GV.secret = VV.oauthTokenSecret) : oV("argument-error"), GV
          }
          toJSON() {
            return {
              idToken: this.idToken,
              accessToken: this.accessToken,
              secret: this.secret,
              nonce: this.nonce,
              pendingToken: this.pendingToken,
              providerId: this.providerId,
              signInMethod: this.signInMethod
            }
          }
          static fromJSON(VV) {
            const GV = "string" === typeof VV ? JSON.parse(VV) : VV,
              {
                providerId: FV,
                signInMethod: kV
              } = GV,
              iV = lV(GV, ["providerId", "signInMethod"]);
            if (!FV || !kV) return null;
            const fV = new sG(FV, kV);
            return fV.idToken = iV.idToken || void 0, fV.accessToken = iV.accessToken || void 0, fV.secret = iV.secret, fV.nonce = iV.nonce, fV.pendingToken = iV.pendingToken || null, fV
          }
          _getIdTokenResponse(VV) {
            return xG(VV, this.buildRequest())
          }
          _linkToIdToken(VV, GV) {
            const FV = this.buildRequest();
            return FV.idToken = GV, xG(VV, FV)
          }
          _getReauthenticationResolver(VV) {
            const GV = this.buildRequest();
            return GV.autoCreate = !1, xG(VV, GV)
          }
          buildRequest() {
            const VV = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) VV.pendingToken = this.pendingToken;
            else {
              const GV = {};
              this.idToken && (GV.id_token = this.idToken), this.accessToken && (GV.access_token = this.accessToken), this.secret && (GV.oauth_token_secret = this.secret), GV.providerId = this.providerId, this.nonce && !this.pendingToken && (GV.nonce = this.nonce), VV.postBody = (0, kV.fb)(GV)
            }
            return VV
          }
        }
        const NG = {
          USER_NOT_FOUND: "user-not-found"
        };
        class zG extends rG {
          constructor(VV) {
            super("phone", "phone"), this.params = VV
          }
          static _fromVerification(VV, GV) {
            return new zG({
              verificationId: VV,
              verificationCode: GV
            })
          }
          static _fromTokenResponse(VV, GV) {
            return new zG({
              phoneNumber: VV,
              temporaryProof: GV
            })
          }
          _getIdTokenResponse(VV) {
            return async function(VV, GV) {
              return WV(VV, "POST", "/v1/accounts:signInWithPhoneNumber", uV(VV, GV))
            }(VV, this._makeVerificationRequest())
          }
          _linkToIdToken(VV, GV) {
            return async function(VV, GV) {
              const FV = await WV(VV, "POST", "/v1/accounts:signInWithPhoneNumber", uV(VV, GV));
              if (FV.temporaryProof) throw PV(VV, "account-exists-with-different-credential", FV);
              return FV
            }(VV, Object.assign({
              idToken: GV
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(VV) {
            return async function(VV, GV) {
              return WV(VV, "POST", "/v1/accounts:signInWithPhoneNumber", uV(VV, Object.assign(Object.assign({}, GV), {
                operation: "REAUTH"
              })), NG)
            }(VV, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: VV,
              phoneNumber: GV,
              verificationId: FV,
              verificationCode: kV
            } = this.params;
            return VV && GV ? {
              temporaryProof: VV,
              phoneNumber: GV
            } : {
              sessionInfo: FV,
              code: kV
            }
          }
          toJSON() {
            const VV = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (VV.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (VV.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (VV.verificationCode = this.params.verificationCode), this.params.verificationId && (VV.verificationId = this.params.verificationId), VV
          }
          static fromJSON(VV) {
            "string" === typeof VV && (VV = JSON.parse(VV));
            const {
              verificationId: GV,
              verificationCode: FV,
              phoneNumber: kV,
              temporaryProof: iV
            } = VV;
            return FV || GV || kV || iV ? new zG({
              verificationId: GV,
              verificationCode: FV,
              phoneNumber: kV,
              temporaryProof: iV
            }) : null
          }
        }
        class bG {
          constructor(VV) {
            var GV, FV, iV, lV, fV, KV;
            const yV = (0, kV.cb)((0, kV.z)(VV)),
              IV = null !== (GV = yV.apiKey) && void 0 !== GV ? GV : null,
              dV = null !== (FV = yV.oobCode) && void 0 !== FV ? FV : null,
              XV = function(VV) {
                switch (VV) {
                  case "recoverEmail":
                    return "RECOVER_EMAIL";
                  case "resetPassword":
                    return "PASSWORD_RESET";
                  case "signIn":
                    return "EMAIL_SIGNIN";
                  case "verifyEmail":
                    return "VERIFY_EMAIL";
                  case "verifyAndChangeEmail":
                    return "VERIFY_AND_CHANGE_EMAIL";
                  case "revertSecondFactorAddition":
                    return "REVERT_SECOND_FACTOR_ADDITION";
                  default:
                    return null
                }
              }(null !== (iV = yV.mode) && void 0 !== iV ? iV : null);
            TV(IV && dV && XV, "argument-error"), this.apiKey = IV, this.operation = XV, this.code = dV, this.continueUrl = null !== (lV = yV.continueUrl) && void 0 !== lV ? lV : null, this.languageCode = null !== (fV = yV.languageCode) && void 0 !== fV ? fV : null, this.tenantId = null !== (KV = yV.tenantId) && void 0 !== KV ? KV : null
          }
          static parseLink(VV) {
            const GV = function(VV) {
              const GV = (0, kV.cb)((0, kV.z)(VV)).link,
                FV = GV ? (0, kV.cb)((0, kV.z)(GV)).deep_link_id : null,
                iV = (0, kV.cb)((0, kV.z)(VV)).deep_link_id;
              return (iV ? (0, kV.cb)((0, kV.z)(iV)).link : null) || iV || FV || GV || VV
            }(VV);
            try {
              return new bG(GV)
            } catch (FV) {
              return null
            }
          }
        }

        function hG(VV) {
          return bG.parseLink(VV)
        }
        class QG {
          constructor() {
            this.providerId = QG.PROVIDER_ID
          }
          static credential(VV, GV) {
            return nG._fromEmailAndPassword(VV, GV)
          }
          static credentialWithLink(VV, GV) {
            const FV = bG.parseLink(GV);
            return TV(FV, "argument-error"), nG._fromEmailAndCode(VV, FV.code, FV.tenantId)
          }
        }
        QG.PROVIDER_ID = "password", QG.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", QG.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class VF {
          constructor(VV) {
            this.providerId = VV, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(VV) {
            this.defaultLanguageCode = VV
          }
          setCustomParameters(VV) {
            return this.customParameters = VV, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class GF extends VF {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(VV) {
            return this.scopes.includes(VV) || this.scopes.push(VV), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class FF extends GF {
          static credentialFromJSON(VV) {
            const GV = "string" === typeof VV ? JSON.parse(VV) : VV;
            return TV("providerId" in GV && "signInMethod" in GV, "argument-error"), sG._fromParams(GV)
          }
          credential(VV) {
            return this._credential(Object.assign(Object.assign({}, VV), {
              nonce: VV.rawNonce
            }))
          }
          _credential(VV) {
            return TV(VV.idToken || VV.accessToken, "argument-error"), sG._fromParams(Object.assign(Object.assign({}, VV), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(VV) {
            return FF.oauthCredentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return FF.oauthCredentialFromTaggedObject(VV.customData || {})
          }
          static oauthCredentialFromTaggedObject(VV) {
            let {
              _tokenResponse: GV
            } = VV;
            if (!GV) return null;
            const {
              oauthIdToken: FV,
              oauthAccessToken: kV,
              oauthTokenSecret: iV,
              pendingToken: lV,
              nonce: fV,
              providerId: KV
            } = GV;
            if (!kV && !iV && !FV && !lV) return null;
            if (!KV) return null;
            try {
              return new FF(KV)._credential({
                idToken: FV,
                accessToken: kV,
                nonce: fV,
                pendingToken: lV
              })
            } catch (yV) {
              return null
            }
          }
        }
        class kF extends GF {
          constructor() {
            super("facebook.com")
          }
          static credential(VV) {
            return sG._fromParams({
              providerId: kF.PROVIDER_ID,
              signInMethod: kF.FACEBOOK_SIGN_IN_METHOD,
              accessToken: VV
            })
          }
          static credentialFromResult(VV) {
            return kF.credentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return kF.credentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromTaggedObject(VV) {
            let {
              _tokenResponse: GV
            } = VV;
            if (!GV || !("oauthAccessToken" in GV)) return null;
            if (!GV.oauthAccessToken) return null;
            try {
              return kF.credential(GV.oauthAccessToken)
            } catch (FV) {
              return null
            }
          }
        }
        kF.FACEBOOK_SIGN_IN_METHOD = "facebook.com", kF.PROVIDER_ID = "facebook.com";
        class iF extends GF {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(VV, GV) {
            return sG._fromParams({
              providerId: iF.PROVIDER_ID,
              signInMethod: iF.GOOGLE_SIGN_IN_METHOD,
              idToken: VV,
              accessToken: GV
            })
          }
          static credentialFromResult(VV) {
            return iF.credentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return iF.credentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromTaggedObject(VV) {
            let {
              _tokenResponse: GV
            } = VV;
            if (!GV) return null;
            const {
              oauthIdToken: FV,
              oauthAccessToken: kV
            } = GV;
            if (!FV && !kV) return null;
            try {
              return iF.credential(FV, kV)
            } catch (iV) {
              return null
            }
          }
        }
        iF.GOOGLE_SIGN_IN_METHOD = "google.com", iF.PROVIDER_ID = "google.com";
        class lF extends GF {
          constructor() {
            super("github.com")
          }
          static credential(VV) {
            return sG._fromParams({
              providerId: lF.PROVIDER_ID,
              signInMethod: lF.GITHUB_SIGN_IN_METHOD,
              accessToken: VV
            })
          }
          static credentialFromResult(VV) {
            return lF.credentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return lF.credentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromTaggedObject(VV) {
            let {
              _tokenResponse: GV
            } = VV;
            if (!GV || !("oauthAccessToken" in GV)) return null;
            if (!GV.oauthAccessToken) return null;
            try {
              return lF.credential(GV.oauthAccessToken)
            } catch (FV) {
              return null
            }
          }
        }
        lF.GITHUB_SIGN_IN_METHOD = "github.com", lF.PROVIDER_ID = "github.com";
        class fF extends rG {
          constructor(VV, GV) {
            super(VV, VV), this.pendingToken = GV
          }
          _getIdTokenResponse(VV) {
            return xG(VV, this.buildRequest())
          }
          _linkToIdToken(VV, GV) {
            const FV = this.buildRequest();
            return FV.idToken = GV, xG(VV, FV)
          }
          _getReauthenticationResolver(VV) {
            const GV = this.buildRequest();
            return GV.autoCreate = !1, xG(VV, GV)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(VV) {
            const GV = "string" === typeof VV ? JSON.parse(VV) : VV,
              {
                providerId: FV,
                signInMethod: kV,
                pendingToken: iV
              } = GV;
            return FV && kV && iV && FV === kV ? new fF(FV, iV) : null
          }
          static _create(VV, GV) {
            return new fF(VV, GV)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class KF extends VF {
          constructor(VV) {
            TV(VV.startsWith("saml."), "argument-error"), super(VV)
          }
          static credentialFromResult(VV) {
            return KF.samlCredentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return KF.samlCredentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromJSON(VV) {
            const GV = fF.fromJSON(VV);
            return TV(GV, "argument-error"), GV
          }
          static samlCredentialFromTaggedObject(VV) {
            let {
              _tokenResponse: GV
            } = VV;
            if (!GV) return null;
            const {
              pendingToken: FV,
              providerId: kV
            } = GV;
            if (!FV || !kV) return null;
            try {
              return fF._create(kV, FV)
            } catch (iV) {
              return null
            }
          }
        }
        class yF extends GF {
          constructor() {
            super("twitter.com")
          }
          static credential(VV, GV) {
            return sG._fromParams({
              providerId: yF.PROVIDER_ID,
              signInMethod: yF.TWITTER_SIGN_IN_METHOD,
              oauthToken: VV,
              oauthTokenSecret: GV
            })
          }
          static credentialFromResult(VV) {
            return yF.credentialFromTaggedObject(VV)
          }
          static credentialFromError(VV) {
            return yF.credentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromTaggedObject(VV) {
            let {
              _tokenResponse: GV
            } = VV;
            if (!GV) return null;
            const {
              oauthAccessToken: FV,
              oauthTokenSecret: kV
            } = GV;
            if (!FV || !kV) return null;
            try {
              return yF.credential(FV, kV)
            } catch (iV) {
              return null
            }
          }
        }
        async function IF(VV, GV) {
          return WV(VV, "POST", "/v1/accounts:signUp", uV(VV, GV))
        }
        yF.TWITTER_SIGN_IN_METHOD = "twitter.com", yF.PROVIDER_ID = "twitter.com";
        class dF {
          constructor(VV) {
            this.user = VV.user, this.providerId = VV.providerId, this._tokenResponse = VV._tokenResponse, this.operationType = VV.operationType
          }
          static async _fromIdTokenResponse(VV, GV, FV) {
            let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const iV = await kG._fromIdTokenResponse(VV, FV, kV),
              lV = XF(FV);
            return new dF({
              user: iV,
              providerId: lV,
              _tokenResponse: FV,
              operationType: GV
            })
          }
          static async _forOperation(VV, GV, FV) {
            await VV._updateTokensIfNecessary(FV, !0);
            const kV = XF(FV);
            return new dF({
              user: VV,
              providerId: kV,
              _tokenResponse: FV,
              operationType: GV
            })
          }
        }

        function XF(VV) {
          return VV.providerId ? VV.providerId : "phoneNumber" in VV ? "phone" : null
        }
        async function MF(VV) {
          var GV;
          const FV = DG(VV);
          if (await FV._initializationPromise, null === (GV = FV.currentUser) || void 0 === GV ? void 0 : GV.isAnonymous) return new dF({
            user: FV.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const kV = await IF(FV, {
              returnSecureToken: !0
            }),
            iV = await dF._fromIdTokenResponse(FV, "signIn", kV, !0);
          return await FV._updateCurrentUser(iV.user), iV
        }
        class LF extends kV.h {
          constructor(VV, GV, FV, kV) {
            var iV;
            super(GV.code, GV.message), this.operationType = FV, this.user = kV, Object.setPrototypeOf(this, LF.prototype), this.customData = {
              appName: VV.name,
              tenantId: null !== (iV = VV.tenantId) && void 0 !== iV ? iV : void 0,
              _serverResponse: GV.customData._serverResponse,
              operationType: FV
            }
          }
          static _fromErrorAndOperation(VV, GV, FV, kV) {
            return new LF(VV, GV, FV, kV)
          }
        }

        function jF(VV, GV, FV, kV) {
          return ("reauthenticate" === GV ? FV._getReauthenticationResolver(VV) : FV._getIdTokenResponse(VV)).catch((FV => {
            if ("auth/multi-factor-auth-required" === FV.code) throw LF._fromErrorAndOperation(VV, FV, GV, kV);
            throw FV
          }))
        }

        function RF(VV) {
          return new Set(VV.map((VV => {
            let {
              providerId: GV
            } = VV;
            return GV
          })).filter((VV => !!VV)))
        }
        async function eF(VV, GV) {
          const FV = (0, kV.H)(VV);
          await YF(!0, FV, GV);
          const {
            providerUserInfo: iV
          } = await async function(VV, GV) {
            return rV(VV, "POST", "/v1/accounts:update", GV)
          }(FV.auth, {
            idToken: await FV.getIdToken(),
            deleteProvider: [GV]
          }), lV = RF(iV || []);
          return FV.providerData = FV.providerData.filter((VV => lV.has(VV.providerId))), lV.has("phone") || (FV.phoneNumber = null), await FV.auth._persistUserIfCurrent(FV), FV
        }
        async function gF(VV, GV) {
          let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kV = await zV(VV, GV._linkToIdToken(VV.auth, await VV.getIdToken()), FV);
          return dF._forOperation(VV, "link", kV)
        }
        async function YF(VV, GV, FV) {
          await QV(GV);
          const kV = !1 === VV ? "provider-already-linked" : "no-such-provider";
          TV(RF(GV.providerData).has(FV) === VV, GV.auth, kV)
        }
        async function wF(VV, GV) {
          let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: kV
          } = VV, iV = "reauthenticate";
          try {
            const lV = await zV(VV, jF(kV, iV, GV, VV), FV);
            TV(lV.idToken, kV, "internal-error");
            const fV = NV(lV.idToken);
            TV(fV, kV, "internal-error");
            const {
              sub: KV
            } = fV;
            return TV(VV.uid === KV, kV, "user-mismatch"), dF._forOperation(VV, iV, lV)
          } catch (lV) {
            throw "auth/user-not-found" === (null === lV || void 0 === lV ? void 0 : lV.code) && oV(kV, "user-mismatch"), lV
          }
        }
        async function oF(VV, GV) {
          let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kV = "signIn",
            iV = await jF(VV, kV, GV),
            lV = await dF._fromIdTokenResponse(VV, kV, iV);
          return FV || await VV._updateCurrentUser(lV.user), lV
        }
        async function OF(VV, GV) {
          return oF(DG(VV), GV)
        }
        async function tF(VV, GV) {
          const FV = (0, kV.H)(VV);
          return await YF(!1, FV, GV.providerId), gF(FV, GV)
        }
        async function qF(VV, GV) {
          return wF((0, kV.H)(VV), GV)
        }
        async function AF(VV, GV) {
          const FV = DG(VV),
            kV = await async function(VV, GV) {
              return WV(VV, "POST", "/v1/accounts:signInWithCustomToken", uV(VV, GV))
            }(FV, {
              token: GV,
              returnSecureToken: !0
            }), iV = await dF._fromIdTokenResponse(FV, "signIn", kV);
          return await FV._updateCurrentUser(iV.user), iV
        }
        class TF {
          constructor(VV, GV) {
            this.factorId = VV, this.uid = GV.mfaEnrollmentId, this.enrollmentTime = new Date(GV.enrolledAt).toUTCString(), this.displayName = GV.displayName
          }
          static _fromServerResponse(VV, GV) {
            return "phoneInfo" in GV ? cF._fromServerResponse(VV, GV) : "totpInfo" in GV ? pF._fromServerResponse(VV, GV) : oV(VV, "internal-error")
          }
        }
        class cF extends TF {
          constructor(VV) {
            super("phone", VV), this.phoneNumber = VV.phoneInfo
          }
          static _fromServerResponse(VV, GV) {
            return new cF(GV)
          }
        }
        class pF extends TF {
          constructor(VV) {
            super("totp", VV)
          }
          static _fromServerResponse(VV, GV) {
            return new pF(GV)
          }
        }

        function aF(VV, GV, FV) {
          var kV;
          TV((null === (kV = FV.url) || void 0 === kV ? void 0 : kV.length) > 0, VV, "invalid-continue-uri"), TV("undefined" === typeof FV.dynamicLinkDomain || FV.dynamicLinkDomain.length > 0, VV, "invalid-dynamic-link-domain"), GV.continueUrl = FV.url, GV.dynamicLinkDomain = FV.dynamicLinkDomain, GV.canHandleCodeInApp = FV.handleCodeInApp, FV.iOS && (TV(FV.iOS.bundleId.length > 0, VV, "missing-ios-bundle-id"), GV.iOSBundleId = FV.iOS.bundleId), FV.android && (TV(FV.android.packageName.length > 0, VV, "missing-android-pkg-name"), GV.androidInstallApp = FV.android.installApp, GV.androidMinimumVersionCode = FV.android.minimumVersion, GV.androidPackageName = FV.android.packageName)
        }
        async function BF(VV, GV, FV) {
          var kV;
          const iV = DG(VV),
            lV = {
              requestType: "PASSWORD_RESET",
              email: GV,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (kV = iV._getRecaptchaConfig()) || void 0 === kV ? void 0 : kV.emailPasswordEnabled) {
            const VV = await aG(iV, lV, "getOobCode", !0);
            FV && aF(iV, VV, FV), await PG(iV, VV)
          } else FV && aF(iV, lV, FV), await PG(iV, lV).catch((async VV => {
            if ("auth/missing-recaptcha-token" !== VV.code) return Promise.reject(VV);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const VV = await aG(iV, lV, "getOobCode", !0);
              FV && aF(iV, VV, FV), await PG(iV, VV)
            }
          }))
        }
        async function mF(VV, GV, FV) {
          await ZG((0, kV.H)(VV), {
            oobCode: GV,
            newPassword: FV
          })
        }
        async function DF(VV, GV) {
          await async function(VV, GV) {
            return rV(VV, "POST", "/v1/accounts:update", uV(VV, GV))
          }((0, kV.H)(VV), {
            oobCode: GV
          })
        }
        async function CF(VV, GV) {
          const FV = (0, kV.H)(VV),
            iV = await ZG(FV, {
              oobCode: GV
            }),
            lV = iV.requestType;
          switch (TV(lV, FV, "internal-error"), lV) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              TV(iV.newEmail, FV, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              TV(iV.mfaInfo, FV, "internal-error");
            default:
              TV(iV.email, FV, "internal-error")
          }
          let fV = null;
          return iV.mfaInfo && (fV = TF._fromServerResponse(DG(FV), iV.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === iV.requestType ? iV.newEmail : iV.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === iV.requestType ? iV.email : iV.newEmail) || null,
              multiFactorInfo: fV
            },
            operation: lV
          }
        }
        async function UF(VV, GV) {
          const {
            data: FV
          } = await CF((0, kV.H)(VV), GV);
          return FV.email
        }
        async function JF(VV, GV, FV) {
          var kV;
          const iV = DG(VV),
            lV = {
              returnSecureToken: !0,
              email: GV,
              password: FV,
              clientType: "CLIENT_TYPE_WEB"
            };
          let fV;
          if (null === (kV = iV._getRecaptchaConfig()) || void 0 === kV ? void 0 : kV.emailPasswordEnabled) {
            const VV = await aG(iV, lV, "signUpPassword");
            fV = IF(iV, VV)
          } else fV = IF(iV, lV).catch((async VV => {
            if ("auth/missing-recaptcha-token" === VV.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const VV = await aG(iV, lV, "signUpPassword");
              return IF(iV, VV)
            }
            return Promise.reject(VV)
          }));
          const KV = await fV.catch((VV => Promise.reject(VV))),
            yV = await dF._fromIdTokenResponse(iV, "signIn", KV);
          return await iV._updateCurrentUser(yV.user), yV
        }

        function EF(VV, GV, FV) {
          return OF((0, kV.H)(VV), QG.credential(GV, FV))
        }
        async function uF(VV, GV, FV) {
          var kV;
          const iV = DG(VV),
            lV = {
              requestType: "EMAIL_SIGNIN",
              email: GV,
              clientType: "CLIENT_TYPE_WEB"
            };

          function fV(VV, GV) {
            TV(GV.handleCodeInApp, iV, "argument-error"), GV && aF(iV, VV, GV)
          }
          if (null === (kV = iV._getRecaptchaConfig()) || void 0 === kV ? void 0 : kV.emailPasswordEnabled) {
            const VV = await aG(iV, lV, "getOobCode", !0);
            fV(VV, FV), await HG(iV, VV)
          } else fV(lV, FV), await HG(iV, lV).catch((async VV => {
            if ("auth/missing-recaptcha-token" !== VV.code) return Promise.reject(VV);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const VV = await aG(iV, lV, "getOobCode", !0);
              fV(VV, FV), await HG(iV, VV)
            }
          }))
        }

        function rF(VV, GV) {
          const FV = bG.parseLink(GV);
          return "EMAIL_SIGNIN" === (null === FV || void 0 === FV ? void 0 : FV.operation)
        }
        async function ZF(VV, GV, FV) {
          const iV = (0, kV.H)(VV),
            lV = QG.credentialWithLink(GV, FV || aV());
          return TV(lV._tenantId === (iV.tenantId || null), iV, "tenant-id-mismatch"), OF(iV, lV)
        }
        async function WF(VV, GV) {
          const FV = {
              identifier: GV,
              continueUri: BV() ? aV() : "http://localhost"
            },
            {
              signinMethods: iV
            } = await async function(VV, GV) {
              return rV(VV, "POST", "/v1/accounts:createAuthUri", uV(VV, GV))
            }((0, kV.H)(VV), FV);
          return iV || []
        }
        async function vF(VV, GV) {
          const FV = (0, kV.H)(VV),
            iV = {
              requestType: "VERIFY_EMAIL",
              idToken: await VV.getIdToken()
            };
          GV && aF(FV.auth, iV, GV);
          const {
            email: lV
          } = await async function(VV, GV) {
            return SG(VV, GV)
          }(FV.auth, iV);
          lV !== VV.email && await VV.reload()
        }
        async function SF(VV, GV, FV) {
          const iV = (0, kV.H)(VV),
            lV = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await VV.getIdToken(),
              newEmail: GV
            };
          FV && aF(iV.auth, lV, FV);
          const {
            email: fV
          } = await async function(VV, GV) {
            return SG(VV, GV)
          }(iV.auth, lV);
          fV !== VV.email && await VV.reload()
        }
        async function PF(VV, GV) {
          let {
            displayName: FV,
            photoURL: iV
          } = GV;
          if (void 0 === FV && void 0 === iV) return;
          const lV = (0, kV.H)(VV),
            fV = {
              idToken: await lV.getIdToken(),
              displayName: FV,
              photoUrl: iV,
              returnSecureToken: !0
            },
            KV = await zV(lV, async function(VV, GV) {
              return rV(VV, "POST", "/v1/accounts:update", GV)
            }(lV.auth, fV));
          lV.displayName = KV.displayName || null, lV.photoURL = KV.photoUrl || null;
          const yV = lV.providerData.find((VV => {
            let {
              providerId: GV
            } = VV;
            return "password" === GV
          }));
          yV && (yV.displayName = lV.displayName, yV.photoURL = lV.photoURL), await lV._updateTokensIfNecessary(KV)
        }

        function HF(VV, GV) {
          return xF((0, kV.H)(VV), GV, null)
        }

        function nF(VV, GV) {
          return xF((0, kV.H)(VV), null, GV)
        }
        async function xF(VV, GV, FV) {
          const {
            auth: kV
          } = VV, iV = {
            idToken: await VV.getIdToken(),
            returnSecureToken: !0
          };
          GV && (iV.email = GV), FV && (iV.password = FV);
          const lV = await zV(VV, WG(kV, iV));
          await VV._updateTokensIfNecessary(lV, !0)
        }
        class sF {
          constructor(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = VV, this.providerId = GV, this.profile = FV
          }
        }
        class NF extends sF {
          constructor(VV, GV, FV, kV) {
            super(VV, GV, FV), this.username = kV
          }
        }
        class zF extends sF {
          constructor(VV, GV) {
            super(VV, "facebook.com", GV)
          }
        }
        class bF extends NF {
          constructor(VV, GV) {
            super(VV, "github.com", GV, "string" === typeof(null === GV || void 0 === GV ? void 0 : GV.login) ? null === GV || void 0 === GV ? void 0 : GV.login : null)
          }
        }
        class hF extends sF {
          constructor(VV, GV) {
            super(VV, "google.com", GV)
          }
        }
        class QF extends NF {
          constructor(VV, GV, FV) {
            super(VV, "twitter.com", GV, FV)
          }
        }

        function Vk(VV) {
          const {
            user: GV,
            _tokenResponse: FV
          } = VV;
          return GV.isAnonymous && !FV ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(VV) {
            var GV, FV;
            if (!VV) return null;
            const {
              providerId: kV
            } = VV, iV = VV.rawUserInfo ? JSON.parse(VV.rawUserInfo) : {}, lV = VV.isNewUser || "identitytoolkit#SignupNewUserResponse" === VV.kind;
            if (!kV && (null === VV || void 0 === VV ? void 0 : VV.idToken)) {
              const kV = null === (FV = null === (GV = NV(VV.idToken)) || void 0 === GV ? void 0 : GV.firebase) || void 0 === FV ? void 0 : FV.sign_in_provider;
              if (kV) return new sF(lV, "anonymous" !== kV && "custom" !== kV ? kV : null)
            }
            if (!kV) return null;
            switch (kV) {
              case "facebook.com":
                return new zF(lV, iV);
              case "github.com":
                return new bF(lV, iV);
              case "google.com":
                return new hF(lV, iV);
              case "twitter.com":
                return new QF(lV, iV, VV.screenName || null);
              case "custom":
              case "anonymous":
                return new sF(lV, null);
              default:
                return new sF(lV, kV, iV)
            }
          }(FV)
        }

        function Gk(VV, GV) {
          return (0, kV.H)(VV).setPersistence(GV)
        }

        function Fk(VV) {
          return DG(VV).initializeRecaptchaConfig()
        }

        function kk(VV, GV, FV, iV) {
          return (0, kV.H)(VV).onIdTokenChanged(GV, FV, iV)
        }

        function ik(VV, GV, FV) {
          return (0, kV.H)(VV).beforeAuthStateChanged(GV, FV)
        }

        function lk(VV, GV, FV, iV) {
          return (0, kV.H)(VV).onAuthStateChanged(GV, FV, iV)
        }

        function fk(VV) {
          (0, kV.H)(VV).useDeviceLanguage()
        }

        function Kk(VV, GV) {
          return (0, kV.H)(VV).updateCurrentUser(GV)
        }

        function yk(VV) {
          return (0, kV.H)(VV).signOut()
        }
        async function Ik(VV) {
          return (0, kV.H)(VV).delete()
        }
        class dk {
          constructor(VV, GV, FV) {
            this.type = VV, this.credential = GV, this.auth = FV
          }
          static _fromIdtoken(VV, GV) {
            return new dk("enroll", VV, GV)
          }
          static _fromMfaPendingCredential(VV) {
            return new dk("signin", VV)
          }
          toJSON() {
            const VV = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [VV]: this.credential
              }
            }
          }
          static fromJSON(VV) {
            var GV, FV;
            if (null === VV || void 0 === VV ? void 0 : VV.multiFactorSession) {
              if (null === (GV = VV.multiFactorSession) || void 0 === GV ? void 0 : GV.pendingCredential) return dk._fromMfaPendingCredential(VV.multiFactorSession.pendingCredential);
              if (null === (FV = VV.multiFactorSession) || void 0 === FV ? void 0 : FV.idToken) return dk._fromIdtoken(VV.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Xk {
          constructor(VV, GV, FV) {
            this.session = VV, this.hints = GV, this.signInResolver = FV
          }
          static _fromError(VV, GV) {
            const FV = DG(VV),
              kV = GV.customData._serverResponse,
              iV = (kV.mfaInfo || []).map((VV => TF._fromServerResponse(FV, VV)));
            TV(kV.mfaPendingCredential, FV, "internal-error");
            const lV = dk._fromMfaPendingCredential(kV.mfaPendingCredential);
            return new Xk(lV, iV, (async VV => {
              const iV = await VV._process(FV, lV);
              delete kV.mfaInfo, delete kV.mfaPendingCredential;
              const fV = Object.assign(Object.assign({}, kV), {
                idToken: iV.idToken,
                refreshToken: iV.refreshToken
              });
              switch (GV.operationType) {
                case "signIn":
                  const VV = await dF._fromIdTokenResponse(FV, GV.operationType, fV);
                  return await FV._updateCurrentUser(VV.user), VV;
                case "reauthenticate":
                  return TV(GV.user, FV, "internal-error"), dF._forOperation(GV.user, GV.operationType, fV);
                default:
                  oV(FV, "internal-error")
              }
            }))
          }
          async resolveSignIn(VV) {
            const GV = VV;
            return this.signInResolver(GV)
          }
        }

        function Mk(VV, GV) {
          var FV;
          const iV = (0, kV.H)(VV),
            lV = GV;
          return TV(GV.customData.operationType, iV, "argument-error"), TV(null === (FV = lV.customData._serverResponse) || void 0 === FV ? void 0 : FV.mfaPendingCredential, iV, "argument-error"), Xk._fromError(iV, lV)
        }
        class Lk {
          constructor(VV) {
            this.user = VV, this.enrolledFactors = [], VV._onReload((GV => {
              GV.mfaInfo && (this.enrolledFactors = GV.mfaInfo.map((GV => TF._fromServerResponse(VV.auth, GV))))
            }))
          }
          static _fromUser(VV) {
            return new Lk(VV)
          }
          async getSession() {
            return dk._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(VV, GV) {
            const FV = VV,
              kV = await this.getSession(),
              iV = await zV(this.user, FV._process(this.user.auth, kV, GV));
            return await this.user._updateTokensIfNecessary(iV), this.user.reload()
          }
          async unenroll(VV) {
            const GV = "string" === typeof VV ? VV : VV.uid,
              FV = await this.user.getIdToken();
            try {
              const VV = await zV(this.user, (kV = this.user.auth, iV = {
                idToken: FV,
                mfaEnrollmentId: GV
              }, rV(kV, "POST", "/v2/accounts/mfaEnrollment:withdraw", uV(kV, iV))));
              this.enrolledFactors = this.enrolledFactors.filter((VV => {
                let {
                  uid: FV
                } = VV;
                return FV !== GV
              })), await this.user._updateTokensIfNecessary(VV), await this.user.reload()
            } catch (lV) {
              throw lV
            }
            var kV, iV
          }
        }
        const jk = new WeakMap;

        function Rk(VV) {
          const GV = (0, kV.H)(VV);
          return jk.has(GV) || jk.set(GV, Lk._fromUser(GV)), jk.get(GV)
        }
        const ek = "__sak";
        class gk {
          constructor(VV, GV) {
            this.storageRetriever = VV, this.type = GV
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(ek, "1"), this.storage.removeItem(ek), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (VV) {
              return Promise.resolve(!1)
            }
          }
          _set(VV, GV) {
            return this.storage.setItem(VV, JSON.stringify(GV)), Promise.resolve()
          }
          _get(VV) {
            const GV = this.storage.getItem(VV);
            return Promise.resolve(GV ? JSON.parse(GV) : null)
          }
          _remove(VV) {
            return this.storage.removeItem(VV), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Yk extends gk {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (VV, GV) => this.onStorageEvent(VV, GV), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const VV = (0, kV.L)();
              return MG(VV) || YG(VV)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (VV) {
                return !1
              }
            }(), this.fallbackToPolling = wG(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(VV) {
            for (const GV of Object.keys(this.listeners)) {
              const FV = this.storage.getItem(GV),
                kV = this.localCache[GV];
              FV !== kV && VV(GV, kV, FV)
            }
          }
          onStorageEvent(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!VV.key) return void this.forAllChangedKeys(((VV, GV, FV) => {
              this.notifyListeners(VV, FV)
            }));
            const FV = VV.key;
            if (GV ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const kV = this.storage.getItem(FV);
              if (VV.newValue !== kV) null !== VV.newValue ? this.storage.setItem(FV, VV.newValue) : this.storage.removeItem(FV);
              else if (this.localCache[FV] === VV.newValue && !GV) return
            }
            const iV = () => {
                const VV = this.storage.getItem(FV);
                (GV || this.localCache[FV] !== VV) && this.notifyListeners(FV, VV)
              },
              lV = this.storage.getItem(FV);
            (0, kV.U)() && 10 === document.documentMode && lV !== VV.newValue && VV.newValue !== VV.oldValue ? setTimeout(iV, 10) : iV()
          }
          notifyListeners(VV, GV) {
            this.localCache[VV] = GV;
            const FV = this.listeners[VV];
            if (FV)
              for (const kV of Array.from(FV)) kV(GV ? JSON.parse(GV) : GV)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((VV, GV, FV) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: VV,
                  oldValue: GV,
                  newValue: FV
                }), !0)
              }))
            }), 1e3)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          attachListener() {
            window.addEventListener("storage", this.boundEventHandler)
          }
          detachListener() {
            window.removeEventListener("storage", this.boundEventHandler)
          }
          _addListener(VV, GV) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[VV] || (this.listeners[VV] = new Set, this.localCache[VV] = this.storage.getItem(VV)), this.listeners[VV].add(GV)
          }
          _removeListener(VV, GV) {
            this.listeners[VV] && (this.listeners[VV].delete(GV), 0 === this.listeners[VV].size && delete this.listeners[VV]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(VV, GV) {
            await super._set(VV, GV), this.localCache[VV] = JSON.stringify(GV)
          }
          async _get(VV) {
            const GV = await super._get(VV);
            return this.localCache[VV] = JSON.stringify(GV), GV
          }
          async _remove(VV) {
            await super._remove(VV), delete this.localCache[VV]
          }
        }
        Yk.type = "LOCAL";
        const wk = Yk;
        class Ok extends gk {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(VV, GV) {}
          _removeListener(VV, GV) {}
        }
        Ok.type = "SESSION";
        const tk = Ok;
        class qk {
          constructor(VV) {
            this.eventTarget = VV, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(VV) {
            const GV = this.receivers.find((GV => GV.isListeningto(VV)));
            if (GV) return GV;
            const FV = new qk(VV);
            return this.receivers.push(FV), FV
          }
          isListeningto(VV) {
            return this.eventTarget === VV
          }
          async handleEvent(VV) {
            const GV = VV,
              {
                eventId: FV,
                eventType: kV,
                data: iV
              } = GV.data,
              lV = this.handlersMap[kV];
            if (!(null === lV || void 0 === lV ? void 0 : lV.size)) return;
            GV.ports[0].postMessage({
              status: "ack",
              eventId: FV,
              eventType: kV
            });
            const fV = Array.from(lV).map((async VV => VV(GV.origin, iV))),
              KV = await
            function(VV) {
              return Promise.all(VV.map((async VV => {
                try {
                  return {
                    fulfilled: !0,
                    value: await VV
                  }
                } catch (GV) {
                  return {
                    fulfilled: !1,
                    reason: GV
                  }
                }
              })))
            }(fV);
            GV.ports[0].postMessage({
              status: "done",
              eventId: FV,
              eventType: kV,
              response: KV
            })
          }
          _subscribe(VV, GV) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[VV] || (this.handlersMap[VV] = new Set), this.handlersMap[VV].add(GV)
          }
          _unsubscribe(VV, GV) {
            this.handlersMap[VV] && GV && this.handlersMap[VV].delete(GV), GV && 0 !== this.handlersMap[VV].size || delete this.handlersMap[VV], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Ak() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            FV = "";
          for (let kV = 0; kV < GV; kV++) FV += Math.floor(10 * Math.random());
          return VV + FV
        }
        qk.receivers = [];
        class Tk {
          constructor(VV) {
            this.target = VV, this.handlers = new Set
          }
          removeMessageHandler(VV) {
            VV.messageChannel && (VV.messageChannel.port1.removeEventListener("message", VV.YM), VV.messageChannel.port1.close()), this.handlers.delete(VV)
          }
          async _send(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const kV = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!kV) throw new Error("connection_unavailable");
            let iV, lV;
            return new Promise(((fV, KV) => {
              const yV = Ak("", 20);
              kV.port1.start();
              const IV = setTimeout((() => {
                KV(new Error("unsupported_event"))
              }), FV);
              lV = {
                messageChannel: kV,
                YM(VV) {
                  const GV = VV;
                  if (GV.data.eventId === yV) switch (GV.data.status) {
                    case "ack":
                      clearTimeout(IV), iV = setTimeout((() => {
                        KV(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(iV), fV(GV.data.response);
                      break;
                    default:
                      clearTimeout(IV), clearTimeout(iV), KV(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(lV), kV.port1.addEventListener("message", lV.YM), this.target.postMessage({
                eventType: VV,
                eventId: yV,
                data: GV
              }, [kV.port2])
            })).finally((() => {
              lV && this.removeMessageHandler(lV)
            }))
          }
        }

        function ck() {
          return window
        }

        function pk() {
          return "undefined" !== typeof ck().WorkerGlobalScope && "function" === typeof ck().importScripts
        }
        const ak = "firebaseLocalStorageDb",
          Bk = "firebaseLocalStorage",
          mk = "fbase_key";
        class Dk {
          constructor(VV) {
            this.request = VV
          }
          toPromise() {
            return new Promise(((VV, GV) => {
              this.request.addEventListener("success", (() => {
                VV(this.request.result)
              })), this.request.addEventListener("error", (() => {
                GV(this.request.error)
              }))
            }))
          }
        }

        function Ck(VV, GV) {
          return VV.transaction([Bk], GV ? "readwrite" : "readonly").objectStore(Bk)
        }

        function Uk() {
          const VV = indexedDB.open(ak, 1);
          return new Promise(((GV, FV) => {
            VV.addEventListener("error", (() => {
              FV(VV.error)
            })), VV.addEventListener("upgradeneeded", (() => {
              const GV = VV.result;
              try {
                GV.createObjectStore(Bk, {
                  keyPath: mk
                })
              } catch (kV) {
                FV(kV)
              }
            })), VV.addEventListener("success", (async () => {
              const FV = VV.result;
              FV.objectStoreNames.contains(Bk) ? GV(FV) : (FV.close(), await
                function() {
                  const VV = indexedDB.deleteDatabase(ak);
                  return new Dk(VV).toPromise()
                }(), GV(await Uk()))
            }))
          }))
        }
        async function Jk(VV, GV, FV) {
          const kV = Ck(VV, !0).put({
            [mk]: GV,
            value: FV
          });
          return new Dk(kV).toPromise()
        }

        function Ek(VV, GV) {
          const FV = Ck(VV, !0).delete(GV);
          return new Dk(FV).toPromise()
        }
        class uk {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await Uk()), this.db
          }
          async _withRetries(VV) {
            let GV = 0;
            for (;;) try {
              const GV = await this._openDb();
              return await VV(GV)
            } catch (FV) {
              if (GV++ > 3) throw FV;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return pk() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = qk._getInstance(pk() ? self : null), this.receiver._subscribe("keyChanged", (async (VV, GV) => ({
              keyProcessed: (await this._poll()).includes(GV.key)
            }))), this.receiver._subscribe("ping", (async (VV, GV) => ["keyChanged"]))
          }
          async initializeSender() {
            var VV, GV;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (VV) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Tk(this.activeServiceWorker);
            const FV = await this.sender._send("ping", {}, 800);
            FV && (null === (VV = FV[0]) || void 0 === VV ? void 0 : VV.fulfilled) && (null === (GV = FV[0]) || void 0 === GV ? void 0 : GV.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(VV) {
            if (this.sender && this.activeServiceWorker && function() {
                var VV;
                return (null === (VV = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === VV ? void 0 : VV.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: VV
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (GV) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const VV = await Uk();
              return await Jk(VV, ek, "1"), await Ek(VV, ek), !0
            } catch (VV) {}
            return !1
          }
          async _withPendingWrite(VV) {
            this.pendingWrites++;
            try {
              await VV()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(VV, GV) {
            return this._withPendingWrite((async () => (await this._withRetries((FV => Jk(FV, VV, GV))), this.localCache[VV] = GV, this.notifyServiceWorker(VV))))
          }
          async _get(VV) {
            const GV = await this._withRetries((GV => async function(VV, GV) {
              const FV = Ck(VV, !1).get(GV),
                kV = await new Dk(FV).toPromise();
              return void 0 === kV ? null : kV.value
            }(GV, VV)));
            return this.localCache[VV] = GV, GV
          }
          async _remove(VV) {
            return this._withPendingWrite((async () => (await this._withRetries((GV => Ek(GV, VV))), delete this.localCache[VV], this.notifyServiceWorker(VV))))
          }
          async _poll() {
            const VV = await this._withRetries((VV => {
              const GV = Ck(VV, !1).getAll();
              return new Dk(GV).toPromise()
            }));
            if (!VV) return [];
            if (0 !== this.pendingWrites) return [];
            const GV = [],
              FV = new Set;
            for (const {
                fbase_key: kV,
                value: iV
              }
              of VV) FV.add(kV), JSON.stringify(this.localCache[kV]) !== JSON.stringify(iV) && (this.notifyListeners(kV, iV), GV.push(kV));
            for (const kV of Object.keys(this.localCache)) this.localCache[kV] && !FV.has(kV) && (this.notifyListeners(kV, null), GV.push(kV));
            return GV
          }
          notifyListeners(VV, GV) {
            this.localCache[VV] = GV;
            const FV = this.listeners[VV];
            if (FV)
              for (const kV of Array.from(FV)) kV(GV)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(VV, GV) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[VV] || (this.listeners[VV] = new Set, this._get(VV)), this.listeners[VV].add(GV)
          }
          _removeListener(VV, GV) {
            this.listeners[VV] && (this.listeners[VV].delete(GV), 0 === this.listeners[VV].size && delete this.listeners[VV]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        uk.type = "LOCAL";
        const rk = uk;
        const Zk = 1e12;
        class Wk {
          constructor(VV) {
            this.auth = VV, this.counter = Zk, this._widgets = new Map
          }
          render(VV, GV) {
            const FV = this.counter;
            return this._widgets.set(FV, new vk(VV, this.auth.name, GV || {})), this.counter++, FV
          }
          reset(VV) {
            var GV;
            const FV = VV || Zk;
            null === (GV = this._widgets.get(FV)) || void 0 === GV || GV.delete(), this._widgets.delete(FV)
          }
          getResponse(VV) {
            var GV;
            const FV = VV || Zk;
            return (null === (GV = this._widgets.get(FV)) || void 0 === GV ? void 0 : GV.getResponse()) || ""
          }
          async execute(VV) {
            var GV;
            const FV = VV || Zk;
            return null === (GV = this._widgets.get(FV)) || void 0 === GV || GV.execute(), ""
          }
        }
        class vk {
          constructor(VV, GV, FV) {
            this.params = FV, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const kV = "string" === typeof VV ? document.getElementById(VV) : VV;
            TV(kV, "argument-error", {
              appName: GV
            }), this.container = kV, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(VV) {
                const GV = [],
                  FV = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let kV = 0; kV < VV; kV++) GV.push(FV.charAt(Math.floor(Math.random() * FV.length)));
                return GV.join("")
              }(50);
              const {
                callback: VV,
                "expired-callback": GV
              } = this.params;
              if (VV) try {
                VV(this.responseToken)
              } catch (FV) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, GV) try {
                  GV()
                } catch (FV) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Sk = cG("rcb"),
          Pk = new DV(3e4, 6e4);
        class Hk {
          constructor() {
            var VV;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (VV = ck().grecaptcha) || void 0 === VV ? void 0 : VV.render)
          }
          load(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return TV(function(VV) {
              return VV.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(VV)
            }(GV), VV, "argument-error"), this.shouldResolveImmediately(GV) && tG(ck().grecaptcha) ? Promise.resolve(ck().grecaptcha) : new Promise(((FV, iV) => {
              const lV = ck().setTimeout((() => {
                iV(OV(VV, "network-request-failed"))
              }), Pk.get());
              ck()[Sk] = () => {
                ck().clearTimeout(lV), delete ck()[Sk];
                const kV = ck().grecaptcha;
                if (!kV || !tG(kV)) return void iV(OV(VV, "internal-error"));
                const fV = kV.render;
                kV.render = (VV, GV) => {
                  const FV = fV(VV, GV);
                  return this.counter++, FV
                }, this.hostLanguage = GV, FV(kV)
              };
              TG(`https://www.google.com/recaptcha/api.js??${(0,kV.fb)({onload:Sk,render:"explicit",hl:GV})}`).catch((() => {
                clearTimeout(lV), iV(OV(VV, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(VV) {
            var GV;
            return !!(null === (GV = ck().grecaptcha) || void 0 === GV ? void 0 : GV.render) && (VV === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class nk {
          async load(VV) {
            return new Wk(VV)
          }
          clearedOneInstance() {}
        }
        const xk = "recaptcha",
          sk = {
            theme: "light",
            type: "image"
          };
        class Nk {
          constructor(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, sk),
              FV = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = GV, this.type = xk, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = DG(FV), this.isInvisible = "invisible" === this.parameters.size, TV("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const kV = "string" === typeof VV ? document.getElementById(VV) : VV;
            TV(kV, this.auth, "argument-error"), this.container = kV, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new nk : new Hk, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const VV = await this.render(),
              GV = this.getAssertedRecaptcha(),
              FV = GV.getResponse(VV);
            return FV || new Promise((FV => {
              const kV = VV => {
                VV && (this.tokenChangeListeners.delete(kV), FV(VV))
              };
              this.tokenChangeListeners.add(kV), this.isInvisible && GV.execute(VV)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (VV) {
              return Promise.reject(VV)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((VV => {
              throw this.renderPromise = null, VV
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((VV => {
              this.container.removeChild(VV)
            }))
          }
          validateStartingState() {
            TV(!this.parameters.sitekey, this.auth, "argument-error"), TV(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), TV("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(VV) {
            return GV => {
              if (this.tokenChangeListeners.forEach((VV => VV(GV))), "function" === typeof VV) VV(GV);
              else if ("string" === typeof VV) {
                const FV = ck()[VV];
                "function" === typeof FV && FV(GV)
              }
            }
          }
          assertNotDestroyed() {
            TV(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let VV = this.container;
              if (!this.isInvisible) {
                const GV = document.createElement("div");
                VV.appendChild(GV), VV = GV
              }
              this.widgetId = this.getAssertedRecaptcha().render(VV, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            TV(BV() && !pk(), this.auth, "internal-error"), await
            function() {
              let VV = null;
              return new Promise((GV => {
                "complete" !== document.readyState ? (VV = () => GV(), window.addEventListener("load", VV)) : GV()
              })).catch((GV => {
                throw VV && window.removeEventListener("load", VV), GV
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const VV = await async function(VV) {
              return (await rV(VV, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            TV(VV, this.auth, "internal-error"), this.parameters.sitekey = VV
          }
          getAssertedRecaptcha() {
            return TV(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class zk {
          constructor(VV, GV) {
            this.verificationId = VV, this.onConfirmation = GV
          }
          confirm(VV) {
            const GV = zG._fromVerification(this.verificationId, VV);
            return this.onConfirmation(GV)
          }
        }
        async function bk(VV, GV, FV) {
          const iV = DG(VV),
            lV = await Vi(iV, GV, (0, kV.H)(FV));
          return new zk(lV, (VV => OF(iV, VV)))
        }
        async function hk(VV, GV, FV) {
          const iV = (0, kV.H)(VV);
          await YF(!1, iV, "phone");
          const lV = await Vi(iV.auth, GV, (0, kV.H)(FV));
          return new zk(lV, (VV => tF(iV, VV)))
        }
        async function Qk(VV, GV, FV) {
          const iV = (0, kV.H)(VV),
            lV = await Vi(iV.auth, GV, (0, kV.H)(FV));
          return new zk(lV, (VV => qF(iV, VV)))
        }
        async function Vi(VV, GV, FV) {
          var kV;
          const iV = await FV.verify();
          try {
            let lV;
            if (TV("string" === typeof iV, VV, "argument-error"), TV(FV.type === xk, VV, "argument-error"), lV = "string" === typeof GV ? {
                phoneNumber: GV
              } : GV, "session" in lV) {
              const GV = lV.session;
              if ("phoneNumber" in lV) {
                TV("enroll" === GV.type, VV, "internal-error");
                const FV = await
                function(VV, GV) {
                  return rV(VV, "POST", "/v2/accounts/mfaEnrollment:start", uV(VV, GV))
                }(VV, {
                  idToken: GV.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: lV.phoneNumber,
                    recaptchaToken: iV
                  }
                });
                return FV.phoneSessionInfo.sessionInfo
              } {
                TV("signin" === GV.type, VV, "internal-error");
                const FV = (null === (kV = lV.multiFactorHint) || void 0 === kV ? void 0 : kV.uid) || lV.multiFactorUid;
                TV(FV, VV, "missing-multi-factor-info");
                const fV = await
                function(VV, GV) {
                  return rV(VV, "POST", "/v2/accounts/mfaSignIn:start", uV(VV, GV))
                }(VV, {
                  mfaPendingCredential: GV.credential,
                  mfaEnrollmentId: FV,
                  phoneSignInInfo: {
                    recaptchaToken: iV
                  }
                });
                return fV.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: GV
              } = await async function(VV, GV) {
                return rV(VV, "POST", "/v1/accounts:sendVerificationCode", uV(VV, GV))
              }(VV, {
                phoneNumber: lV.phoneNumber,
                recaptchaToken: iV
              });
              return GV
            }
          } finally {
            FV._reset()
          }
        }
        async function Gi(VV, GV) {
          await gF((0, kV.H)(VV), GV)
        }
        class Fi {
          constructor(VV) {
            this.providerId = Fi.PROVIDER_ID, this.auth = DG(VV)
          }
          verifyPhoneNumber(VV, GV) {
            return Vi(this.auth, VV, (0, kV.H)(GV))
          }
          static credential(VV, GV) {
            return zG._fromVerification(VV, GV)
          }
          static credentialFromResult(VV) {
            const GV = VV;
            return Fi.credentialFromTaggedObject(GV)
          }
          static credentialFromError(VV) {
            return Fi.credentialFromTaggedObject(VV.customData || {})
          }
          static credentialFromTaggedObject(VV) {
            let {
              _tokenResponse: GV
            } = VV;
            if (!GV) return null;
            const {
              phoneNumber: FV,
              temporaryProof: kV
            } = GV;
            return FV && kV ? zG._fromTokenResponse(FV, kV) : null
          }
        }

        function ki(VV, GV) {
          return GV ? lG(GV) : (TV(VV._popupRedirectResolver, VV, "argument-error"), VV._popupRedirectResolver)
        }
        Fi.PROVIDER_ID = "phone", Fi.PHONE_SIGN_IN_METHOD = "phone";
        class ii extends rG {
          constructor(VV) {
            super("custom", "custom"), this.params = VV
          }
          _getIdTokenResponse(VV) {
            return xG(VV, this._buildIdpRequest())
          }
          _linkToIdToken(VV, GV) {
            return xG(VV, this._buildIdpRequest(GV))
          }
          _getReauthenticationResolver(VV) {
            return xG(VV, this._buildIdpRequest())
          }
          _buildIdpRequest(VV) {
            const GV = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return VV && (GV.idToken = VV), GV
          }
        }

        function li(VV) {
          return oF(VV.auth, new ii(VV), VV.bypassAuthState)
        }

        function fi(VV) {
          const {
            auth: GV,
            user: FV
          } = VV;
          return TV(FV, GV, "internal-error"), wF(FV, new ii(VV), VV.bypassAuthState)
        }
        async function Ki(VV) {
          const {
            auth: GV,
            user: FV
          } = VV;
          return TV(FV, GV, "internal-error"), gF(FV, new ii(VV), VV.bypassAuthState)
        }
        class yi {
          constructor(VV, GV, FV, kV) {
            let iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = VV, this.resolver = FV, this.user = kV, this.bypassAuthState = iV, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(GV) ? GV : [GV]
          }
          execute() {
            return new Promise((async (VV, GV) => {
              this.pendingPromise = {
                resolve: VV,
                reject: GV
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (FV) {
                this.reject(FV)
              }
            }))
          }
          async onAuthEvent(VV) {
            const {
              urlResponse: GV,
              sessionId: FV,
              postBody: kV,
              tenantId: iV,
              error: lV,
              type: fV
            } = VV;
            if (lV) return void this.reject(lV);
            const KV = {
              auth: this.auth,
              requestUri: GV,
              sessionId: FV,
              tenantId: iV || void 0,
              postBody: kV || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(fV)(KV))
            } catch (yV) {
              this.reject(yV)
            }
          }
          onError(VV) {
            this.reject(VV)
          }
          getIdpTask(VV) {
            switch (VV) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return li;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Ki;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return fi;
              default:
                oV(this.auth, "internal-error")
            }
          }
          resolve(VV) {
            pV(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(VV), this.unregisterAndCleanUp()
          }
          reject(VV) {
            pV(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(VV), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const Ii = new DV(2e3, 1e4);
        async function di(VV, GV, FV) {
          const kV = DG(VV);
          qV(VV, GV, VF);
          const iV = ki(kV, FV);
          return new Li(kV, "signInViaPopup", GV, iV).executeNotNull()
        }
        async function Xi(VV, GV, FV) {
          const iV = (0, kV.H)(VV);
          qV(iV.auth, GV, VF);
          const lV = ki(iV.auth, FV);
          return new Li(iV.auth, "reauthViaPopup", GV, lV, iV).executeNotNull()
        }
        async function Mi(VV, GV, FV) {
          const iV = (0, kV.H)(VV);
          qV(iV.auth, GV, VF);
          const lV = ki(iV.auth, FV);
          return new Li(iV.auth, "linkViaPopup", GV, lV, iV).executeNotNull()
        }
        class Li extends yi {
          constructor(VV, GV, FV, kV, iV) {
            super(VV, GV, kV, iV), this.provider = FV, this.authWindow = null, this.pollId = null, Li.currentPopupAction && Li.currentPopupAction.cancel(), Li.currentPopupAction = this
          }
          async executeNotNull() {
            const VV = await this.execute();
            return TV(VV, this.auth, "internal-error"), VV
          }
          async onExecution() {
            pV(1 === this.filter.length, "Popup operations only handle one event");
            const VV = Ak();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], VV), this.authWindow.associatedEvent = VV, this.resolver._originValidation(this.auth).catch((VV => {
              this.reject(VV)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (VV => {
              VV || this.reject(OV(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var VV;
            return (null === (VV = this.authWindow) || void 0 === VV ? void 0 : VV.associatedEvent) || null
          }
          cancel() {
            this.reject(OV(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Li.currentPopupAction = null
          }
          pollUserCancellation() {
            const VV = () => {
              var GV, FV;
              (null === (FV = null === (GV = this.authWindow) || void 0 === GV ? void 0 : GV.window) || void 0 === FV ? void 0 : FV.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(OV(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(VV, Ii.get())
            };
            VV()
          }
        }
        Li.currentPopupAction = null;
        const ji = "pendingRedirect",
          Ri = new Map;
        class ei extends yi {
          constructor(VV, GV) {
            super(VV, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], GV, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let VV = Ri.get(this.auth._key());
            if (!VV) {
              try {
                const GV = await async function(VV, GV) {
                  const FV = oi(GV),
                    kV = wi(VV);
                  if (!await kV._isAvailable()) return !1;
                  const iV = "true" === await kV._get(FV);
                  return await kV._remove(FV), iV
                }(this.resolver, this.auth) ? await super.execute() : null;
                VV = () => Promise.resolve(GV)
              } catch (GV) {
                VV = () => Promise.reject(GV)
              }
              Ri.set(this.auth._key(), VV)
            }
            return this.bypassAuthState || Ri.set(this.auth._key(), (() => Promise.resolve(null))), VV()
          }
          async onAuthEvent(VV) {
            if ("signInViaRedirect" === VV.type) return super.onAuthEvent(VV);
            if ("unknown" !== VV.type) {
              if (VV.eventId) {
                const GV = await this.auth._redirectUserForId(VV.eventId);
                if (GV) return this.user = GV, super.onAuthEvent(VV);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function gi(VV, GV) {
          return wi(VV)._set(oi(GV), "true")
        }

        function Yi(VV, GV) {
          Ri.set(VV._key(), GV)
        }

        function wi(VV) {
          return lG(VV._redirectPersistence)
        }

        function oi(VV) {
          return yG(ji, VV.config.apiKey, VV.name)
        }

        function Oi(VV, GV, FV) {
          return async function(VV, GV, FV) {
            const kV = DG(VV);
            qV(VV, GV, VF), await kV._initializationPromise;
            const iV = ki(kV, FV);
            return await gi(iV, kV), iV._openRedirect(kV, GV, "signInViaRedirect")
          }(VV, GV, FV)
        }

        function ti(VV, GV, FV) {
          return async function(VV, GV, FV) {
            const iV = (0, kV.H)(VV);
            qV(iV.auth, GV, VF), await iV.auth._initializationPromise;
            const lV = ki(iV.auth, FV);
            await gi(lV, iV.auth);
            const fV = await ci(iV);
            return lV._openRedirect(iV.auth, GV, "reauthViaRedirect", fV)
          }(VV, GV, FV)
        }

        function qi(VV, GV, FV) {
          return async function(VV, GV, FV) {
            const iV = (0, kV.H)(VV);
            qV(iV.auth, GV, VF), await iV.auth._initializationPromise;
            const lV = ki(iV.auth, FV);
            await YF(!1, iV, GV.providerId), await gi(lV, iV.auth);
            const fV = await ci(iV);
            return lV._openRedirect(iV.auth, GV, "linkViaRedirect", fV)
          }(VV, GV, FV)
        }
        async function Ai(VV, GV) {
          return await DG(VV)._initializationPromise, Ti(VV, GV, !1)
        }
        async function Ti(VV, GV) {
          let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kV = DG(VV),
            iV = ki(kV, GV),
            lV = new ei(kV, iV, FV),
            fV = await lV.execute();
          return fV && !FV && (delete fV.user._redirectEventId, await kV._persistUserIfCurrent(fV.user), await kV._setRedirectUser(null, GV)), fV
        }
        async function ci(VV) {
          const GV = Ak(`${VV.uid}:::`);
          return VV._redirectEventId = GV, await VV.auth._setRedirectUser(VV), await VV.auth._persistUserIfCurrent(VV), GV
        }
        class ai {
          constructor(VV) {
            this.auth = VV, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(VV) {
            this.consumers.add(VV), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, VV) && (this.sendToConsumer(this.queuedRedirectEvent, VV), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(VV) {
            this.consumers.delete(VV)
          }
          onEvent(VV) {
            if (this.hasEventBeenHandled(VV)) return !1;
            let GV = !1;
            return this.consumers.forEach((FV => {
              this.isEventForConsumer(VV, FV) && (GV = !0, this.sendToConsumer(VV, FV), this.saveEventToCache(VV))
            })), this.hasHandledPotentialRedirect || ! function(VV) {
              switch (VV.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return mi(VV);
                default:
                  return !1
              }
            }(VV) || (this.hasHandledPotentialRedirect = !0, GV || (this.queuedRedirectEvent = VV, GV = !0)), GV
          }
          sendToConsumer(VV, GV) {
            var FV;
            if (VV.error && !mi(VV)) {
              const kV = (null === (FV = VV.error.code) || void 0 === FV ? void 0 : FV.split("auth/")[1]) || "internal-error";
              GV.onError(OV(this.auth, kV))
            } else GV.onAuthEvent(VV)
          }
          isEventForConsumer(VV, GV) {
            const FV = null === GV.eventId || !!VV.eventId && VV.eventId === GV.eventId;
            return GV.filter.includes(VV.type) && FV
          }
          hasEventBeenHandled(VV) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Bi(VV))
          }
          saveEventToCache(VV) {
            this.cachedEventUids.add(Bi(VV)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Bi(VV) {
          return [VV.type, VV.eventId, VV.sessionId, VV.tenantId].filter((VV => VV)).join("-")
        }

        function mi(VV) {
          let {
            type: GV,
            error: FV
          } = VV;
          return "unknown" === GV && "auth/no-auth-event" === (null === FV || void 0 === FV ? void 0 : FV.code)
        }
        const Di = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Ci = /^https?/;
        async function Ui(VV) {
          if (VV.config.emulator) return;
          const {
            authorizedDomains: GV
          } = await async function(VV) {
            return rV(VV, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(VV);
          for (const kV of GV) try {
            if (Ji(kV)) return
          } catch (FV) {}
          oV(VV, "unauthorized-domain")
        }

        function Ji(VV) {
          const GV = aV(),
            {
              protocol: FV,
              hostname: kV
            } = new URL(GV);
          if (VV.startsWith("chrome-extension://")) {
            const iV = new URL(VV);
            return "" === iV.hostname && "" === kV ? "chrome-extension:" === FV && VV.replace("chrome-extension://", "") === GV.replace("chrome-extension://", "") : "chrome-extension:" === FV && iV.hostname === kV
          }
          if (!Ci.test(FV)) return !1;
          if (Di.test(VV)) return kV === VV;
          const iV = VV.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + iV + "|" + iV + ")$", "i").test(kV)
        }
        const Ei = new DV(3e4, 6e4);

        function ui() {
          const VV = ck().___jsl;
          if (null === VV || void 0 === VV ? void 0 : VV.H)
            for (const GV of Object.keys(VV.H))
              if (VV.H[GV].r = VV.H[GV].r || [], VV.H[GV].L = VV.H[GV].L || [], VV.H[GV].r = [...VV.H[GV].L], VV.CP)
                for (let FV = 0; FV < VV.CP.length; FV++) VV.CP[FV] = null
        }
        let ri = null;

        function Zi(VV) {
          return ri = ri || function(VV) {
            return new Promise(((GV, FV) => {
              var kV, iV, lV;

              function fV() {
                ui(), gapi.load("gapi.iframes", {
                  callback: () => {
                    GV(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    ui(), FV(OV(VV, "network-request-failed"))
                  },
                  timeout: Ei.get()
                })
              }
              if (null === (iV = null === (kV = ck().gapi) || void 0 === kV ? void 0 : kV.iframes) || void 0 === iV ? void 0 : iV.Iframe) GV(gapi.iframes.getContext());
              else {
                if (!(null === (lV = ck().gapi) || void 0 === lV ? void 0 : lV.load)) {
                  const GV = cG("iframefcb");
                  return ck()[GV] = () => {
                    gapi.load ? fV() : FV(OV(VV, "network-request-failed"))
                  }, TG(`https://apis.google.com/js/api.js?onload=${GV}`).catch((VV => FV(VV)))
                }
                fV()
              }
            })).catch((VV => {
              throw ri = null, VV
            }))
          }(VV), ri
        }
        const Wi = new DV(5e3, 15e3),
          vi = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Si = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Pi(VV) {
          const GV = VV.config;
          TV(GV.authDomain, VV, "auth-domain-config-required");
          const FV = GV.emulator ? CV(GV, "emulator/auth/iframe") : `https://${VV.config.authDomain}/__/auth/iframe`,
            lV = {
              apiKey: GV.apiKey,
              appName: VV.name,
              v: iV.f
            },
            fV = Si.get(VV.config.apiHost);
          fV && (lV.eid = fV);
          const KV = VV._getFrameworks();
          return KV.length && (lV.fw = KV.join(",")), `${FV}?${(0,kV.fb)(lV).slice(1)}`
        }
        const Hi = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class ni {
          constructor(VV) {
            this.window = VV, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (VV) {}
          }
        }

        function xi(VV, GV, FV) {
          let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const fV = Math.max((window.screen.availHeight - lV) / 2, 0).toString(),
            KV = Math.max((window.screen.availWidth - iV) / 2, 0).toString();
          let yV = "";
          const IV = Object.assign(Object.assign({}, Hi), {
              width: iV.toString(),
              height: lV.toString(),
              top: fV,
              left: KV
            }),
            dV = (0, kV.L)().toLowerCase();
          FV && (yV = LG(dV) ? "_blank" : FV), XG(dV) && (GV = GV || "http://localhost", IV.scrollbars = "yes");
          const XV = Object.entries(IV).reduce(((VV, GV) => {
            let [FV, kV] = GV;
            return `${VV}${FV}=${kV},`
          }), "");
          if (function() {
              var VV;
              return YG(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kV.L)()) && !!(null === (VV = window.navigator) || void 0 === VV ? void 0 : VV.standalone)
            }(dV) && "_self" !== yV) return function(VV, GV) {
            const FV = document.createElement("a");
            FV.href = VV, FV.target = GV;
            const kV = document.createEvent("MouseEvent");
            kV.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), FV.dispatchEvent(kV)
          }(GV || "", yV), new ni(null);
          const MV = window.open(GV || "", yV, XV);
          TV(MV, VV, "popup-blocked");
          try {
            MV.focus()
          } catch (LV) {}
          return new ni(MV)
        }
        const si = "__/auth/handler",
          Ni = "emulator/auth/handler",
          zi = encodeURIComponent("fac");
        async function bi(VV, GV, FV, lV, fV, KV) {
            TV(VV.config.authDomain, VV, "auth-domain-config-required"), TV(VV.config.apiKey, VV, "invalid-api-key");
            const yV = {
              apiKey: VV.config.apiKey,
              appName: VV.name,
              authType: FV,
              redirectUrl: lV,
              v: iV.f,
              eventId: fV
            };
            if (GV instanceof VF) {
              GV.setDefaultLanguage(VV.languageCode), yV.providerId = GV.providerId || "", (0, kV.T)(GV.getCustomParameters()) || (yV.customParameters = JSON.stringify(GV.getCustomParameters()));
              for (const [VV, GV] of Object.entries(KV || {})) yV[VV] = GV
            }
            if (GV instanceof GF) {
              const VV = GV.getScopes().filter((VV => "" !== VV));
              VV.length > 0 && (yV.scopes = VV.join(","))
            }
            VV.tenantId && (yV.tid = VV.tenantId);
            const IV = yV;
            for (const kV of Object.keys(IV)) void 0 === IV[kV] && delete IV[kV];
            const dV = await VV._getAppCheckToken(),
              XV = dV ? `#${zi}=${encodeURIComponent(dV)}` : "";
            return `${function(VV){let{config:GV}=VV;if(!GV.emulator)return`
            https: //${GV.authDomain}/${si}`;return CV(GV,Ni)}(VV)}?${(0,kV.fb)(IV).slice(1)}${XV}`}const Qi="webStorageSupport";const Vl=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=tk,this._completeRedirectFn=Ti,this._overrideRedirectResult=Yi}async _openPopup(VV,GV,FV,kV){var iV;pV(null===(iV=this.eventManagers[VV._key()])||void 0===iV?void 0:iV.manager,"_initialize() not called before _openPopup()");return xi(VV,await bi(VV,GV,FV,aV(),kV),Ak())}async _openRedirect(VV,GV,FV,kV){await this._originValidation(VV);return function(VV){ck().location.href=VV}(await bi(VV,GV,FV,aV(),kV)),new Promise((()=>{}))}_initialize(VV){const GV=VV._key();if(this.eventManagers[GV]){const{manager:VV,promise:FV}=this.eventManagers[GV];return VV?Promise.resolve(VV):(pV(FV,"If manager is not set, promise should be"),FV)}const FV=this.initAndGetManager(VV);return this.eventManagers[GV]={promise:FV},FV.catch((()=>{delete this.eventManagers[GV]})),FV}async initAndGetManager(VV){const GV=await async function(VV){const GV=await Zi(VV),FV=ck().gapi;return TV(FV,VV,"internal-error"),GV.open({where:document.body,url:Pi(VV),messageHandlersFilter:FV.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:vi,dontclear:!0},(GV=>new Promise((async(FV,kV)=>{await GV.restyle({setHideOnLeave:!1});const iV=OV(VV,"network-request-failed"),lV=ck().setTimeout((()=>{kV(iV)}),Wi.get());function fV(){ck().clearTimeout(lV),FV(GV)}GV.ping(fV).then(fV,(()=>{kV(iV)}))}))))}(VV),FV=new ai(VV);return GV.register("authEvent",(GV=>{TV(null===GV||void 0===GV?void 0:GV.authEvent,VV,"invalid-auth-event");return{status:FV.onEvent(GV.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[VV._key()]={manager:FV},this.iframes[VV._key()]=GV,FV}_isIframeWebStorageSupported(VV,GV){this.iframes[VV._key()].send(Qi,{type:Qi},(FV=>{var kV;const iV=null===(kV=null===FV||void 0===FV?void 0:FV[0])||void 0===kV?void 0:kV[Qi];void 0!==iV&&GV(!!iV),oV(VV,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(VV){const GV=VV._key();return this.originValidationPromises[GV]||(this.originValidationPromises[GV]=Ui(VV)),this.originValidationPromises[GV]}get _shouldInitProactively(){return wG()||MG()||YG()}};class Gl{constructor(VV){this.factorId=VV}_process(VV,GV,FV){switch(GV.type){case"enroll":return this._finalizeEnroll(VV,GV.credential,FV);case"signin":return this._finalizeSignIn(VV,GV.credential);default:return cV("unexpected MultiFactorSessionType")}}}class Fl extends Gl{constructor(VV){super("phone"),this.credential=VV}static _fromCredential(VV){return new Fl(VV)}_finalizeEnroll(VV,GV,FV){return function(VV,GV){return rV(VV,"POST","/v2/accounts/mfaEnrollment:finalize",uV(VV,GV))}(VV,{idToken:GV,displayName:FV,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(VV,GV){return function(VV,GV){return rV(VV,"POST","/v2/accounts/mfaSignIn:finalize",uV(VV,GV))}(VV,{mfaPendingCredential:GV,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class kl{constructor(){}static assertion(VV){return Fl._fromCredential(VV)}}kl.FACTOR_ID="phone";class il{static assertionForEnrollment(VV,GV){return ll._fromSecret(VV,GV)}static assertionForSignIn(VV,GV){return ll._fromEnrollmentId(VV,GV)}static async generateSecret(VV){const GV=VV;TV("undefined"!==typeof GV.auth,"internal-error");const FV=await(kV=GV.auth,iV={idToken:GV.credential,totpEnrollmentInfo:{}},rV(kV,"POST","/v2/accounts/mfaEnrollment:start",uV(kV,iV)));var kV,iV;return fl._fromStartTotpMfaEnrollmentResponse(FV,GV.auth)}}il.FACTOR_ID="totp";class ll extends Gl{constructor(VV,GV,FV){super("totp"),this.otp=VV,this.enrollmentId=GV,this.secret=FV}static _fromSecret(VV,GV){return new ll(GV,void 0,VV)}static _fromEnrollmentId(VV,GV){return new ll(GV,VV)}async _finalizeEnroll(VV,GV,FV){return TV("undefined"!==typeof this.secret,VV,"argument-error"),function(VV,GV){return rV(VV,"POST","/v2/accounts/mfaEnrollment:finalize",uV(VV,GV))}(VV,{idToken:GV,displayName:FV,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(VV,GV){TV(void 0!==this.enrollmentId&&void 0!==this.otp,VV,"argument-error");const FV={verificationCode:this.otp};return function(VV,GV){return rV(VV,"POST","/v2/accounts/mfaSignIn:finalize",uV(VV,GV))}(VV,{mfaPendingCredential:GV,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:FV})}}class fl{constructor(VV,GV,FV,kV,iV,lV,fV){this.sessionInfo=lV,this.auth=fV,this.secretKey=VV,this.hashingAlgorithm=GV,this.codeLength=FV,this.codeIntervalSeconds=kV,this.enrollmentCompletionDeadline=iV}static _fromStartTotpMfaEnrollmentResponse(VV,GV){return new fl(VV.totpSessionInfo.sharedSecretKey,VV.totpSessionInfo.hashingAlgorithm,VV.totpSessionInfo.verificationCodeLength,VV.totpSessionInfo.periodSec,new Date(VV.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),VV.totpSessionInfo.sessionInfo,GV)}_makeTotpVerificationInfo(VV){return{sessionInfo:this.sessionInfo,verificationCode:VV}}generateQrCodeUrl(VV,GV){var FV;let kV=!1;return(Kl(VV)||Kl(GV))&&(kV=!0),kV&&(Kl(VV)&&(VV=(null===(FV=this.auth.currentUser)||void 0===FV?void 0:FV.email)||"unknownuser"),Kl(GV)&&(GV=this.auth.name)),`otpauth://totp/${GV}:${VV}?secret=${this.secretKey}&issuer=${GV}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Kl(VV){return"undefined"===typeof VV||0===(null===VV||void 0===VV?void 0:VV.length)}var yl="@firebase/auth",Il="0.23.2";class dl{constructor(VV){this.auth=VV,this.internalListeners=new Map}getUid(){var VV;return this.assertAuthConfigured(),(null===(VV=this.auth.currentUser)||void 0===VV?void 0:VV.uid)||null}async getToken(VV){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(VV)}}addAuthTokenListener(VV){if(this.assertAuthConfigured(),this.internalListeners.has(VV))return;const GV=this.auth.onIdTokenChanged((GV=>{VV((null===GV||void 0===GV?void 0:GV.stsTokenManager.accessToken)||null)}));this.internalListeners.set(VV,GV),this.updateProactiveRefresh()}removeAuthTokenListener(VV){this.assertAuthConfigured();const GV=this.internalListeners.get(VV);GV&&(this.internalListeners.delete(VV),GV(),this.updateProactiveRefresh())}assertAuthConfigured(){TV(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Xl=(0,kV.D)("authIdTokenMaxAge")||300;let Ml=null;const Ll=VV=>async GV=>{const FV=GV&&await GV.getIdTokenResult(),kV=FV&&((new Date).getTime()-Date.parse(FV.issuedAtTime))/1e3;if(kV&&kV>Xl)return;const iV=null===FV||void 0===FV?void 0:FV.token;Ml!==iV&&(Ml=iV,await fetch(VV,{method:iV?"POST":"DELETE",headers:iV?{Authorization:`Bearer ${iV}`}:{}}))};function jl(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,iV.M)();const GV=(0,iV.x)(VV,"auth");if(GV.isInitialized())return GV.getImmediate();const FV=UG(VV,{popupRedirectResolver:Vl,persistence:[rk,wk,tk]}),lV=(0,kV.D)("authTokenSyncURL");if(lV){const VV=Ll(lV);ik(FV,VV,(()=>VV(FV.currentUser))),kk(FV,(GV=>VV(GV)))}const fV=(0,kV.B)("auth");return fV&&JG(FV,`http://${fV}`),FV}var Rl;Rl="Browser",(0,iV.B)(new KV.f("auth",((VV,GV)=>{let{options:FV}=GV;const kV=VV.getProvider("app").getImmediate(),iV=VV.getProvider("heartbeat"),lV=VV.getProvider("app-check-internal"),{apiKey:fV,authDomain:KV}=kV.options;TV(fV&&!fV.includes(":"),"invalid-api-key",{appName:kV.name});const yV={apiKey:fV,authDomain:KV,clientPlatform:Rl,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:oG(Rl)},IV=new mG(kV,iV,lV,yV);return function(VV,GV){const FV=(null===GV||void 0===GV?void 0:GV.persistence)||[],kV=(Array.isArray(FV)?FV:[FV]).map(lG);(null===GV||void 0===GV?void 0:GV.errorMap)&&VV._updateErrorMap(GV.errorMap),VV._initializeWithPersistence(kV,null===GV||void 0===GV?void 0:GV.popupRedirectResolver)}(IV,FV),IV}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((VV,GV,FV)=>{VV.getProvider("auth-internal").initialize()}))),(0,iV.B)(new KV.f("auth-internal",(VV=>(VV=>new dl(VV))(DG(VV.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,iV.W)(yl,Il,function(VV){switch(VV){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Rl)),(0,iV.W)(yl,Il,"esm2017")}};Object.freeze(modules);for(const VV in modules)Object.freeze(modules[VV]);
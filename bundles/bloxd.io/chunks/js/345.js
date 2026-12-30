/*! For license information please see damc28.345.c3053280.chunk.js.LICENSE.txt */
export const id = 345;
export const ids = [345];
export const modules = {
    44413: (ww, dw, xw) => {
        xw.r(dw), xw.d(dw, {
          ActionCodeOperation: () => bw,
          ActionCodeURL: () => wx,
          AuthCredential: () => kd,
          AuthErrorCodes: () => Mw,
          EmailAuthCredential: () => Zd,
          EmailAuthProvider: () => xx,
          FacebookAuthProvider: () => vx,
          FactorId: () => Ww,
          GithubAuthProvider: () => Wx,
          GoogleAuthProvider: () => Ox,
          OAuthCredential: () => Bd,
          OAuthProvider: () => ox,
          OperationType: () => Hw,
          PhoneAuthCredential: () => gd,
          PhoneAuthProvider: () => OK,
          PhoneMultiFactorGenerator: () => Oo,
          ProviderId: () => Sw,
          RecaptchaVerifier: () => wK,
          SAMLAuthProvider: () => Cx,
          SignInMethod: () => Cw,
          TotpMultiFactorGenerator: () => Wo,
          TotpSecret: () => Co,
          TwitterAuthProvider: () => Hx,
          applyActionCode: () => jx,
          beforeAuthStateChanged: () => Os,
          browserLocalPersistence: () => Ns,
          browserPopupRedirectResolver: () => Ko,
          browserSessionPersistence: () => ys,
          checkActionCode: () => hx,
          confirmPasswordReset: () => Ax,
          connectAuthEmulator: () => ud,
          createUserWithEmailAndPassword: () => ux,
          debugErrorMap: () => Dw,
          deleteUser: () => bs,
          fetchSignInMethodsForEmail: () => Rx,
          getAdditionalUserInfo: () => ss,
          getAuth: () => Mo,
          getIdToken: () => Gw,
          getIdTokenResult: () => Fw,
          getMultiFactorResolver: () => Ys,
          getRedirectResult: () => TK,
          inMemoryPersistence: () => Wd,
          indexedDBLocalPersistence: () => Rs,
          initializeAuth: () => qd,
          initializeRecaptchaConfig: () => os,
          isSignInWithEmailLink: () => kx,
          linkWithCredential: () => Ex,
          linkWithPhoneNumber: () => sK,
          linkWithPopup: () => cK,
          linkWithRedirect: () => pK,
          multiFactor: () => Ms,
          onAuthStateChanged: () => Ws,
          onIdTokenChanged: () => vs,
          parseActionCodeURL: () => dx,
          prodErrorMap: () => Yw,
          reauthenticateWithCredential: () => fx,
          reauthenticateWithPhoneNumber: () => KK,
          reauthenticateWithPopup: () => tK,
          reauthenticateWithRedirect: () => JK,
          reload: () => dd,
          sendEmailVerification: () => zx,
          sendPasswordResetEmail: () => ax,
          sendSignInLinkToEmail: () => lx,
          setPersistence: () => Ks,
          signInAnonymously: () => Yx,
          signInWithCredential: () => yx,
          signInWithCustomToken: () => Jx,
          signInWithEmailAndPassword: () => rx,
          signInWithEmailLink: () => Qx,
          signInWithPhoneNumber: () => xK,
          signInWithPopup: () => YK,
          signInWithRedirect: () => fK,
          signOut: () => Hs,
          unlink: () => nx,
          updateCurrentUser: () => Cs,
          updateEmail: () => Fx,
          updatePassword: () => Zx,
          updatePhoneNumber: () => vK,
          updateProfile: () => Gx,
          useDeviceLanguage: () => Ss,
          verifyBeforeUpdateEmail: () => ex,
          verifyPasswordResetCode: () => qx
        });
        var sw = xw(44401),
          Kw = xw(44390);

        function ow(ww, dw) {
          var xw = {};
          for (var sw in ww) Object.prototype.hasOwnProperty.call(ww, sw) && dw.indexOf(sw) < 0 && (xw[sw] = ww[sw]);
          if (null != ww && "function" === typeof Object.getOwnPropertySymbols) {
            var Kw = 0;
            for (sw = Object.getOwnPropertySymbols(ww); Kw < sw.length; Kw++) dw.indexOf(sw[Kw]) < 0 && Object.prototype.propertyIsEnumerable.call(ww, sw[Kw]) && (xw[sw[Kw]] = ww[sw[Kw]])
          }
          return xw
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var vw = xw(44403),
          Ow = xw(44399);
        const Ww = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Sw = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Cw = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Hw = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          bw = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function mw() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Dw = function() {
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
          Yw = mw,
          tw = new sw.g("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          Mw = {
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
          nw = new vw.d("@firebase/auth");

        function Vw(ww) {
          if (nw.logLevel <= vw.b.ERROR) {
            for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
            nw.error(`Auth (${Kw.h}): ${ww}`, ...xw)
          }
        }

        function Iw(ww) {
          for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
          throw Ew(ww, ...xw)
        }

        function Nw(ww) {
          for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
          return Ew(ww, ...xw)
        }

        function Pw(ww, dw, xw) {
          const Kw = Object.assign(Object.assign({}, Yw()), {
            [dw]: xw
          });
          return new sw.g("auth", "Firebase", Kw).create(dw, {
            appName: ww.name
          })
        }

        function yw(ww, dw, xw) {
          if (!(dw instanceof xw)) throw xw.name !== dw.constructor.name && Iw(ww, "argument-error"), Pw(ww, "argument-error", `Type of ${dw.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Ew(ww) {
          for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
          if ("string" !== typeof ww) {
            const dw = xw[0],
              sw = [...xw.slice(1)];
            return sw[0] && (sw[0].appName = ww.name), ww._errorFactory.create(dw, ...sw)
          }
          return tw.create(ww, ...xw)
        }

        function fw(ww, dw) {
          if (!ww) {
            for (var xw = arguments.length, sw = new Array(xw > 2 ? xw - 2 : 0), Kw = 2; Kw < xw; Kw++) sw[Kw - 2] = arguments[Kw];
            throw Ew(dw, ...sw)
          }
        }

        function Jw(ww) {
          const dw = "INTERNAL ASSERTION FAILED: " + ww;
          throw Vw(dw), new Error(dw)
        }

        function pw(ww, dw) {
          ww || Jw(dw)
        }

        function Tw() {
          var ww;
          return "undefined" !== typeof self && (null === (ww = self.location) || void 0 === ww ? void 0 : ww.href) || ""
        }

        function Uw() {
          return "http:" === iw() || "https:" === iw()
        }

        function iw() {
          var ww;
          return "undefined" !== typeof self && (null === (ww = self.location) || void 0 === ww ? void 0 : ww.protocol) || null
        }
        class aw {
          constructor(ww, dw) {
            this.shortDelay = ww, this.longDelay = dw, pw(dw > ww, "Short delay should be less than long delay!"), this.isMobile = (0, sw.Y)() || (0, sw.ab)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Uw() || (0, sw.R)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function Aw(ww, dw) {
          pw(ww.emulator, "Emulator should always be set here");
          const {
            url: xw
          } = ww.emulator;
          return dw ? `${xw}${dw.startsWith("/")?dw.slice(1):dw}` : xw
        }
        class jw {
          static initialize(ww, dw, xw) {
            this.fetchImpl = ww, dw && (this.headersImpl = dw), xw && (this.responseImpl = xw)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Jw("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Jw("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Jw("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const hw = {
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
          qw = new aw(3e4, 6e4);

        function uw(ww, dw) {
          return ww.tenantId && !dw.tenantId ? Object.assign(Object.assign({}, dw), {
            tenantId: ww.tenantId
          }) : dw
        }
        async function rw(ww, dw, xw, Kw) {
          return lw(ww, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let ow = {},
              vw = {};
            Kw && ("GET" === dw ? vw = Kw : ow = {
              body: JSON.stringify(Kw)
            });
            const Ow = (0, sw.eb)(Object.assign({
                key: ww.config.apiKey
              }, vw)).slice(1),
              Ww = await ww._getAdditionalHeaders();
            return Ww["Content-Type"] = "application/json", ww.languageCode && (Ww["X-Firebase-Locale"] = ww.languageCode), jw.fetch()(Qw(ww, ww.config.apiHost, xw, Ow), Object.assign({
              method: dw,
              headers: Ww,
              referrerPolicy: "no-referrer"
            }, ow))
          }))
        }
        async function lw(ww, dw, xw) {
          ww._canInitEmulator = !1;
          const Kw = Object.assign(Object.assign({}, hw), dw);
          try {
            const dw = new Rw(ww),
              sw = await Promise.race([xw(), dw.promise]);
            dw.clearNetworkTimeout();
            const ow = await sw.json();
            if ("needConfirmation" in ow) throw zw(ww, "account-exists-with-different-credential", ow);
            if (sw.ok && !("errorMessage" in ow)) return ow;
            {
              const dw = sw.ok ? ow.errorMessage : ow.error.message,
                [xw, vw] = dw.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === xw) throw zw(ww, "credential-already-in-use", ow);
              if ("EMAIL_EXISTS" === xw) throw zw(ww, "email-already-in-use", ow);
              if ("USER_DISABLED" === xw) throw zw(ww, "user-disabled", ow);
              const Ow = Kw[xw] || xw.toLowerCase().replace(/[_\s]+/g, "-");
              if (vw) throw Pw(ww, Ow, vw);
              Iw(ww, Ow)
            }
          } catch (ow) {
            if (ow instanceof sw.k) throw ow;
            Iw(ww, "network-request-failed", {
              message: String(ow)
            })
          }
        }
        async function kw(ww, dw, xw, sw) {
          let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const ow = await rw(ww, dw, xw, sw, Kw);
          return "mfaPendingCredential" in ow && Iw(ww, "multi-factor-auth-required", {
            _serverResponse: ow
          }), ow
        }

        function Qw(ww, dw, xw, sw) {
          const Kw = `${dw}${xw}?${sw}`;
          return ww.config.emulator ? Aw(ww.config, Kw) : `${ww.config.apiScheme}://${Kw}`
        }
        class Rw {
          constructor(ww) {
            this.auth = ww, this.timer = null, this.promise = new Promise(((ww, dw) => {
              this.timer = setTimeout((() => dw(Nw(this.auth, "network-request-failed"))), qw.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function zw(ww, dw, xw) {
          const sw = {
            appName: ww.name
          };
          xw.email && (sw.email = xw.email), xw.phoneNumber && (sw.phoneNumber = xw.phoneNumber);
          const Kw = Nw(ww, dw, sw);
          return Kw.customData._tokenResponse = xw, Kw
        }

        function ew(ww) {
          if (ww) try {
            const dw = new Date(Number(ww));
            if (!isNaN(dw.getTime())) return dw.toUTCString()
          } catch (dw) {}
        }

        function Gw(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, sw.N)(ww).getIdToken(dw)
        }
        async function Fw(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const xw = (0, sw.N)(ww),
            Kw = await xw.getIdToken(dw),
            ow = Xw(Kw);
          fw(ow && ow.exp && ow.auth_time && ow.iat, xw.auth, "internal-error");
          const vw = "object" === typeof ow.firebase ? ow.firebase : void 0,
            Ow = null === vw || void 0 === vw ? void 0 : vw.sign_in_provider;
          return {
            claims: ow,
            token: Kw,
            authTime: ew(Zw(ow.auth_time)),
            issuedAtTime: ew(Zw(ow.iat)),
            expirationTime: ew(Zw(ow.exp)),
            signInProvider: Ow || null,
            signInSecondFactor: (null === vw || void 0 === vw ? void 0 : vw.sign_in_second_factor) || null
          }
        }

        function Zw(ww) {
          return 1e3 * Number(ww)
        }

        function Xw(ww) {
          const [dw, xw, Kw] = ww.split(".");
          if (void 0 === dw || void 0 === xw || void 0 === Kw) return Vw("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ww = (0, sw.q)(xw);
            return ww ? JSON.parse(ww) : (Vw("Failed to decode base64 JWT payload"), null)
          } catch (ow) {
            return Vw("Caught error parsing JWT payload as JSON", null === ow || void 0 === ow ? void 0 : ow.toString()), null
          }
        }
        async function Bw(ww, dw) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return dw;
          try {
            return await dw
          } catch (xw) {
            throw xw instanceof sw.k && function(ww) {
              let {
                code: dw
              } = ww;
              return "auth/user-disabled" === dw || "auth/user-token-expired" === dw
            }(xw) && ww.auth.currentUser === ww && await ww.auth.signOut(), xw
          }
        }
        class Lw {
          constructor(ww) {
            this.user = ww, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(ww) {
            var dw;
            if (ww) {
              const ww = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ww
            } {
              this.errorBackoff = 3e4;
              const ww = (null !== (dw = this.user.stsTokenManager.expirationTime) && void 0 !== dw ? dw : 0) - Date.now() - 3e5;
              return Math.max(0, ww)
            }
          }
          schedule() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const dw = this.getInterval(ww);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), dw)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (ww) {
              return void("auth/network-request-failed" === (null === ww || void 0 === ww ? void 0 : ww.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class gw {
          constructor(ww, dw) {
            this.createdAt = ww, this.lastLoginAt = dw, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = ew(this.lastLoginAt), this.creationTime = ew(this.createdAt)
          }
          _copy(ww) {
            this.createdAt = ww.createdAt, this.lastLoginAt = ww.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function wd(ww) {
          var dw;
          const xw = ww.auth,
            sw = await ww.getIdToken(),
            Kw = await Bw(ww, async function(ww, dw) {
              return rw(ww, "POST", "/v1/accounts:lookup", dw)
            }(xw, {
              idToken: sw
            }));
          fw(null === Kw || void 0 === Kw ? void 0 : Kw.users.length, xw, "internal-error");
          const vw = Kw.users[0];
          ww._notifyReloadListener(vw);
          const Ow = (null === (dw = vw.providerUserInfo) || void 0 === dw ? void 0 : dw.length) ? vw.providerUserInfo.map((ww => {
            var {
              providerId: dw
            } = ww, xw = ow(ww, ["providerId"]);
            return {
              providerId: dw,
              uid: xw.rawId || "",
              displayName: xw.displayName || null,
              email: xw.email || null,
              phoneNumber: xw.phoneNumber || null,
              photoURL: xw.photoUrl || null
            }
          })) : [];
          const Ww = (Sw = ww.providerData, Cw = Ow, [...Sw.filter((ww => !Cw.some((dw => dw.providerId === ww.providerId)))), ...Cw]);
          var Sw, Cw;
          const Hw = ww.isAnonymous,
            bw = !(ww.email && vw.passwordHash) && !(null === Ww || void 0 === Ww ? void 0 : Ww.length),
            mw = !!Hw && bw,
            Dw = {
              uid: vw.localId,
              displayName: vw.displayName || null,
              photoURL: vw.photoUrl || null,
              email: vw.email || null,
              emailVerified: vw.emailVerified || !1,
              phoneNumber: vw.phoneNumber || null,
              tenantId: vw.tenantId || null,
              providerData: Ww,
              metadata: new gw(vw.createdAt, vw.lastLoginAt),
              isAnonymous: mw
            };
          Object.assign(ww, Dw)
        }
        async function dd(ww) {
          const dw = (0, sw.N)(ww);
          await wd(dw), await dw.auth._persistUserIfCurrent(dw), dw.auth._notifyListenersIfCurrent(dw)
        }
        class xd {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ww) {
            fw(ww.idToken, "internal-error"), fw("undefined" !== typeof ww.idToken, "internal-error"), fw("undefined" !== typeof ww.refreshToken, "internal-error");
            const dw = "expiresIn" in ww && "undefined" !== typeof ww.expiresIn ? Number(ww.expiresIn) : function(ww) {
              const dw = Xw(ww);
              return fw(dw, "internal-error"), fw("undefined" !== typeof dw.exp, "internal-error"), fw("undefined" !== typeof dw.iat, "internal-error"), Number(dw.exp) - Number(dw.iat)
            }(ww.idToken);
            this.updateTokensAndExpiration(ww.idToken, ww.refreshToken, dw)
          }
          async getToken(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return fw(!this.accessToken || this.refreshToken, ww, "user-token-expired"), dw || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ww, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ww, dw) {
            const {
              accessToken: xw,
              refreshToken: Kw,
              expiresIn: ow
            } = await async function(ww, dw) {
              const xw = await lw(ww, {}, (async () => {
                const xw = (0, sw.eb)({
                    grant_type: "refresh_token",
                    refresh_token: dw
                  }).slice(1),
                  {
                    tokenApiHost: Kw,
                    apiKey: ow
                  } = ww.config,
                  vw = Qw(ww, Kw, "/v1/token", `key=${ow}`),
                  Ow = await ww._getAdditionalHeaders();
                return Ow["Content-Type"] = "application/x-www-form-urlencoded", jw.fetch()(vw, {
                  method: "POST",
                  headers: Ow,
                  body: xw
                })
              }));
              return {
                accessToken: xw.access_token,
                expiresIn: xw.expires_in,
                refreshToken: xw.refresh_token
              }
            }(ww, dw);
            this.updateTokensAndExpiration(xw, Kw, Number(ow))
          }
          updateTokensAndExpiration(ww, dw, xw) {
            this.refreshToken = dw || null, this.accessToken = ww || null, this.expirationTime = Date.now() + 1e3 * xw
          }
          static fromJSON(ww, dw) {
            const {
              refreshToken: xw,
              accessToken: sw,
              expirationTime: Kw
            } = dw, ow = new xd;
            return xw && (fw("string" === typeof xw, "internal-error", {
              appName: ww
            }), ow.refreshToken = xw), sw && (fw("string" === typeof sw, "internal-error", {
              appName: ww
            }), ow.accessToken = sw), Kw && (fw("number" === typeof Kw, "internal-error", {
              appName: ww
            }), ow.expirationTime = Kw), ow
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(ww) {
            this.accessToken = ww.accessToken, this.refreshToken = ww.refreshToken, this.expirationTime = ww.expirationTime
          }
          _clone() {
            return Object.assign(new xd, this.toJSON())
          }
          _performRefresh() {
            return Jw("not implemented")
          }
        }

        function sd(ww, dw) {
          fw("string" === typeof ww || "undefined" === typeof ww, "internal-error", {
            appName: dw
          })
        }
        class Kd {
          constructor(ww) {
            var {
              uid: dw,
              auth: xw,
              stsTokenManager: sw
            } = ww, Kw = ow(ww, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Lw(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = dw, this.auth = xw, this.stsTokenManager = sw, this.accessToken = sw.accessToken, this.displayName = Kw.displayName || null, this.email = Kw.email || null, this.emailVerified = Kw.emailVerified || !1, this.phoneNumber = Kw.phoneNumber || null, this.photoURL = Kw.photoURL || null, this.isAnonymous = Kw.isAnonymous || !1, this.tenantId = Kw.tenantId || null, this.providerData = Kw.providerData ? [...Kw.providerData] : [], this.metadata = new gw(Kw.createdAt || void 0, Kw.lastLoginAt || void 0)
          }
          async getIdToken(ww) {
            const dw = await Bw(this, this.stsTokenManager.getToken(this.auth, ww));
            return fw(dw, this.auth, "internal-error"), this.accessToken !== dw && (this.accessToken = dw, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), dw
          }
          getIdTokenResult(ww) {
            return Fw(this, ww)
          }
          reload() {
            return dd(this)
          }
          _assign(ww) {
            this !== ww && (fw(this.uid === ww.uid, this.auth, "internal-error"), this.displayName = ww.displayName, this.photoURL = ww.photoURL, this.email = ww.email, this.emailVerified = ww.emailVerified, this.phoneNumber = ww.phoneNumber, this.isAnonymous = ww.isAnonymous, this.tenantId = ww.tenantId, this.providerData = ww.providerData.map((ww => Object.assign({}, ww))), this.metadata._copy(ww.metadata), this.stsTokenManager._assign(ww.stsTokenManager))
          }
          _clone(ww) {
            const dw = new Kd(Object.assign(Object.assign({}, this), {
              auth: ww,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return dw.metadata._copy(this.metadata), dw
          }
          _onReload(ww) {
            fw(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ww, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(ww) {
            this.reloadListener ? this.reloadListener(ww) : this.reloadUserInfo = ww
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              xw = !1;
            ww.idToken && ww.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ww), xw = !0), dw && await wd(this), await this.auth._persistUserIfCurrent(this), xw && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ww = await this.getIdToken();
            return await Bw(this, async function(ww, dw) {
              return rw(ww, "POST", "/v1/accounts:delete", dw)
            }(this.auth, {
              idToken: ww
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
              providerData: this.providerData.map((ww => Object.assign({}, ww))),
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
          static _fromJSON(ww, dw) {
            var xw, sw, Kw, ow, vw, Ow, Ww, Sw;
            const Cw = null !== (xw = dw.displayName) && void 0 !== xw ? xw : void 0,
              Hw = null !== (sw = dw.email) && void 0 !== sw ? sw : void 0,
              bw = null !== (Kw = dw.phoneNumber) && void 0 !== Kw ? Kw : void 0,
              mw = null !== (ow = dw.photoURL) && void 0 !== ow ? ow : void 0,
              Dw = null !== (vw = dw.tenantId) && void 0 !== vw ? vw : void 0,
              Yw = null !== (Ow = dw._redirectEventId) && void 0 !== Ow ? Ow : void 0,
              tw = null !== (Ww = dw.createdAt) && void 0 !== Ww ? Ww : void 0,
              Mw = null !== (Sw = dw.lastLoginAt) && void 0 !== Sw ? Sw : void 0,
              {
                uid: nw,
                emailVerified: Vw,
                isAnonymous: Iw,
                providerData: Nw,
                stsTokenManager: Pw
              } = dw;
            fw(nw && Pw, ww, "internal-error");
            const yw = xd.fromJSON(this.name, Pw);
            fw("string" === typeof nw, ww, "internal-error"), sd(Cw, ww.name), sd(Hw, ww.name), fw("boolean" === typeof Vw, ww, "internal-error"), fw("boolean" === typeof Iw, ww, "internal-error"), sd(bw, ww.name), sd(mw, ww.name), sd(Dw, ww.name), sd(Yw, ww.name), sd(tw, ww.name), sd(Mw, ww.name);
            const Ew = new Kd({
              uid: nw,
              auth: ww,
              email: Hw,
              emailVerified: Vw,
              displayName: Cw,
              isAnonymous: Iw,
              photoURL: mw,
              phoneNumber: bw,
              tenantId: Dw,
              stsTokenManager: yw,
              createdAt: tw,
              lastLoginAt: Mw
            });
            return Nw && Array.isArray(Nw) && (Ew.providerData = Nw.map((ww => Object.assign({}, ww)))), Yw && (Ew._redirectEventId = Yw), Ew
          }
          static async _fromIdTokenResponse(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const sw = new xd;
            sw.updateFromServerResponse(dw);
            const Kw = new Kd({
              uid: dw.localId,
              auth: ww,
              stsTokenManager: sw,
              isAnonymous: xw
            });
            return await wd(Kw), Kw
          }
        }
        const od = new Map;

        function vd(ww) {
          pw(ww instanceof Function, "Expected a class definition");
          let dw = od.get(ww);
          return dw ? (pw(dw instanceof ww, "Instance stored in cache mismatched with class"), dw) : (dw = new ww, od.set(ww, dw), dw)
        }
        class Od {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ww, dw) {
            this.storage[ww] = dw
          }
          async _get(ww) {
            const dw = this.storage[ww];
            return void 0 === dw ? null : dw
          }
          async _remove(ww) {
            delete this.storage[ww]
          }
          _addListener(ww, dw) {}
          _removeListener(ww, dw) {}
        }
        Od.type = "NONE";
        const Wd = Od;

        function Sd(ww, dw, xw) {
          return `firebase:${ww}:${dw}:${xw}`
        }
        class Cd {
          constructor(ww, dw, xw) {
            this.persistence = ww, this.auth = dw, this.userKey = xw;
            const {
              config: sw,
              name: Kw
            } = this.auth;
            this.fullUserKey = Sd(this.userKey, sw.apiKey, Kw), this.fullPersistenceKey = Sd("persistence", sw.apiKey, Kw), this.boundEventHandler = dw._onStorageEvent.bind(dw), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ww) {
            return this.persistence._set(this.fullUserKey, ww.toJSON())
          }
          async getCurrentUser() {
            const ww = await this.persistence._get(this.fullUserKey);
            return ww ? Kd._fromJSON(this.auth, ww) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ww) {
            if (this.persistence === ww) return;
            const dw = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ww, dw ? this.setCurrentUser(dw) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!dw.length) return new Cd(vd(Wd), ww, xw);
            const sw = (await Promise.all(dw.map((async ww => {
              if (await ww._isAvailable()) return ww
            })))).filter((ww => ww));
            let Kw = sw[0] || vd(Wd);
            const ow = Sd(xw, ww.config.apiKey, ww.name);
            let vw = null;
            for (const Sw of dw) try {
              const dw = await Sw._get(ow);
              if (dw) {
                const xw = Kd._fromJSON(ww, dw);
                Sw !== Kw && (vw = xw), Kw = Sw;
                break
              }
            } catch (Ww) {}
            const Ow = sw.filter((ww => ww._shouldAllowMigration));
            return Kw._shouldAllowMigration && Ow.length ? (Kw = Ow[0], vw && await Kw._set(ow, vw.toJSON()), await Promise.all(dw.map((async ww => {
              if (ww !== Kw) try {
                await ww._remove(ow)
              } catch (Ww) {}
            }))), new Cd(Kw, ww, xw)) : new Cd(Kw, ww, xw)
          }
        }

        function Hd(ww) {
          const dw = ww.toLowerCase();
          if (dw.includes("opera/") || dw.includes("opr/") || dw.includes("opios/")) return "Opera";
          if (Yd(dw)) return "IEMobile";
          if (dw.includes("msie") || dw.includes("trident/")) return "IE";
          if (dw.includes("edge/")) return "Edge";
          if (bd(dw)) return "Firefox";
          if (dw.includes("silk/")) return "Silk";
          if (cd(dw)) return "Blackberry";
          if (Md(dw)) return "Webos";
          if (md(dw)) return "Safari";
          if ((dw.includes("chrome/") || Dd(dw)) && !dw.includes("edge/")) return "Chrome";
          if (td(dw)) return "Android";
          {
            const dw = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              xw = ww.match(dw);
            if (2 === (null === xw || void 0 === xw ? void 0 : xw.length)) return xw[1]
          }
          return "Other"
        }

        function bd() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, sw.P)();
          return /firefox\//i.test(ww)
        }

        function md() {
          const ww = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, sw.P)()).toLowerCase();
          return ww.includes("safari/") && !ww.includes("chrome/") && !ww.includes("crios/") && !ww.includes("android")
        }

        function Dd() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, sw.P)();
          return /crios\//i.test(ww)
        }

        function Yd() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, sw.P)();
          return /iemobile/i.test(ww)
        }

        function td() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, sw.P)();
          return /android/i.test(ww)
        }

        function cd() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, sw.P)();
          return /blackberry/i.test(ww)
        }

        function Md() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, sw.P)();
          return /webos/i.test(ww)
        }

        function nd() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, sw.P)();
          return /iphone|ipad|ipod/i.test(ww) || /macintosh/i.test(ww) && /mobile/i.test(ww)
        }

        function Vd() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, sw.P)();
          return nd(ww) || td(ww) || Md(ww) || cd(ww) || /windows phone/i.test(ww) || Yd(ww)
        }

        function Id(ww) {
          let dw, xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ww) {
            case "Browser":
              dw = Hd((0, sw.P)());
              break;
            case "Worker":
              dw = `${Hd((0,sw.P)())}-${ww}`;
              break;
            default:
              dw = ww
          }
          const ow = xw.length ? xw.join(",") : "FirebaseCore-web";
          return `${dw}/JsCore/${Kw.h}/${ow}`
        }
        async function Nd(ww, dw) {
          return rw(ww, "GET", "/v2/recaptchaConfig", uw(ww, dw))
        }

        function Pd(ww) {
          return void 0 !== ww && void 0 !== ww.getResponse
        }

        function yd(ww) {
          return void 0 !== ww && void 0 !== ww.enterprise
        }
        class Ed {
          constructor(ww) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ww.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ww.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ww.recaptchaEnforcementState.some((ww => "EMAIL_PASSWORD_PROVIDER" === ww.provider && "OFF" !== ww.enforcementState))
          }
        }

        function fd(ww) {
          return new Promise(((dw, xw) => {
            const sw = document.createElement("script");
            sw.setAttribute("src", ww), sw.onload = dw, sw.onerror = ww => {
                const dw = Nw("internal-error");
                dw.customData = ww, xw(dw)
              }, sw.type = "text/javascript", sw.charset = "UTF-8",
              function() {
                var ww, dw;
                return null !== (dw = null === (ww = document.getElementsByTagName("head")) || void 0 === ww ? void 0 : ww[0]) && void 0 !== dw ? dw : document
              }().appendChild(sw)
          }))
        }

        function Jd(ww) {
          return `__${ww}${Math.floor(1e6*Math.random())}`
        }
        class pd {
          constructor(ww) {
            this.type = "recaptcha-enterprise", this.auth = jd(ww)
          }
          async verify() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function xw(dw, xw, sw) {
              const Kw = window.grecaptcha;
              yd(Kw) ? Kw.enterprise.ready((() => {
                Kw.enterprise.execute(dw, {
                  action: ww
                }).then((ww => {
                  xw(ww)
                })).catch((() => {
                  xw("NO_RECAPTCHA")
                }))
              })) : sw(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ww, sw) => {
              (async function(ww) {
                if (!dw) {
                  if (null == ww.tenantId && null != ww._agentRecaptchaConfig) return ww._agentRecaptchaConfig.siteKey;
                  if (null != ww.tenantId && void 0 !== ww._tenantRecaptchaConfigs[ww.tenantId]) return ww._tenantRecaptchaConfigs[ww.tenantId].siteKey
                }
                return new Promise((async (dw, xw) => {
                  Nd(ww, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((sw => {
                    if (void 0 !== sw.recaptchaKey) {
                      const xw = new Ed(sw);
                      return null == ww.tenantId ? ww._agentRecaptchaConfig = xw : ww._tenantRecaptchaConfigs[ww.tenantId] = xw, dw(xw.siteKey)
                    }
                    xw(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ww => {
                    xw(ww)
                  }))
                }))
              })(this.auth).then((Kw => {
                if (!dw && yd(window.grecaptcha)) xw(Kw, ww, sw);
                else {
                  if ("undefined" === typeof window) return void sw(new Error("RecaptchaVerifier is only supported in browser"));
                  fd("https://www.google.com/recaptcha/enterprise.js?render=" + Kw).then((() => {
                    xw(Kw, ww, sw)
                  })).catch((ww => {
                    sw(ww)
                  }))
                }
              })).catch((ww => {
                sw(ww)
              }))
            }))
          }
        }
        async function Td(ww, dw, xw) {
          let sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Kw = new pd(ww);
          let ow;
          try {
            ow = await Kw.verify(xw)
          } catch (Ow) {
            ow = await Kw.verify(xw, !0)
          }
          const vw = Object.assign({}, dw);
          return sw ? Object.assign(vw, {
            captchaResp: ow
          }) : Object.assign(vw, {
            captchaResponse: ow
          }), Object.assign(vw, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(vw, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), vw
        }
        class Ud {
          constructor(ww) {
            this.auth = ww, this.queue = []
          }
          pushCallback(ww, dw) {
            const xw = dw => new Promise(((xw, sw) => {
              try {
                xw(ww(dw))
              } catch (Kw) {
                sw(Kw)
              }
            }));
            xw.onAbort = dw, this.queue.push(xw);
            const sw = this.queue.length - 1;
            return () => {
              this.queue[sw] = () => Promise.resolve()
            }
          }
          async runMiddleware(ww) {
            if (this.auth.currentUser === ww) return;
            const dw = [];
            try {
              for (const xw of this.queue) await xw(ww), xw.onAbort && dw.push(xw.onAbort)
            } catch (xw) {
              dw.reverse();
              for (const ww of dw) try {
                ww()
              } catch (sw) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === xw || void 0 === xw ? void 0 : xw.message
              })
            }
          }
        }
        class Ad {
          constructor(ww, dw, xw, sw) {
            this.app = ww, this.heartbeatServiceProvider = dw, this.appCheckServiceProvider = xw, this.config = sw, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new hd(this), this.idTokenSubscription = new hd(this), this.beforeStateQueue = new Ud(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = tw, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ww.name, this.clientVersion = sw.sdkClientVersion
          }
          _initializeWithPersistence(ww, dw) {
            return dw && (this._popupRedirectResolver = vd(dw)), this._initializationPromise = this.queue((async () => {
              var xw, sw;
              if (!this._deleted && (this.persistenceManager = await Cd.create(this, ww), !this._deleted)) {
                if (null === (xw = this._popupRedirectResolver) || void 0 === xw ? void 0 : xw._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Kw) {}
                await this.initializeCurrentUser(dw), this.lastNotifiedUid = (null === (sw = this.currentUser) || void 0 === sw ? void 0 : sw.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ww = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ww ? this.currentUser && ww && this.currentUser.uid === ww.uid ? (this._currentUser._assign(ww), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ww, !0) : void 0
          }
          async initializeCurrentUser(ww) {
            var dw;
            const xw = await this.assertedPersistence.getCurrentUser();
            let sw = xw,
              Kw = !1;
            if (ww && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const xw = null === (dw = this.redirectUser) || void 0 === dw ? void 0 : dw._redirectEventId,
                ow = null === sw || void 0 === sw ? void 0 : sw._redirectEventId,
                vw = await this.tryRedirectSignIn(ww);
              xw && xw !== ow || !(null === vw || void 0 === vw ? void 0 : vw.user) || (sw = vw.user, Kw = !0)
            }
            if (!sw) return this.directlySetCurrentUser(null);
            if (!sw._redirectEventId) {
              if (Kw) try {
                await this.beforeStateQueue.runMiddleware(sw)
              } catch (ow) {
                sw = xw, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(ow)))
              }
              return sw ? this.reloadAndSetCurrentUserOrClear(sw) : this.directlySetCurrentUser(null)
            }
            return fw(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === sw._redirectEventId ? this.directlySetCurrentUser(sw) : this.reloadAndSetCurrentUserOrClear(sw)
          }
          async tryRedirectSignIn(ww) {
            let dw = null;
            try {
              dw = await this._popupRedirectResolver._completeRedirectFn(this, ww, !0)
            } catch (xw) {
              await this._setRedirectUser(null)
            }
            return dw
          }
          async reloadAndSetCurrentUserOrClear(ww) {
            try {
              await wd(ww)
            } catch (dw) {
              if ("auth/network-request-failed" !== (null === dw || void 0 === dw ? void 0 : dw.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(ww)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const ww = navigator;
              return ww.languages && ww.languages[0] || ww.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(ww) {
            const dw = ww ? (0, sw.N)(ww) : null;
            return dw && fw(dw.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(dw && dw._clone(this))
          }
          async _updateCurrentUser(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ww && fw(this.tenantId === ww.tenantId, this, "tenant-id-mismatch"), dw || await this.beforeStateQueue.runMiddleware(ww), this.queue((async () => {
              await this.directlySetCurrentUser(ww), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ww) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(vd(ww))
            }))
          }
          async initializeRecaptchaConfig() {
            const ww = await Nd(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              dw = new Ed(ww);
            if (null == this.tenantId ? this._agentRecaptchaConfig = dw : this._tenantRecaptchaConfigs[this.tenantId] = dw, dw.emailPasswordEnabled) {
              new pd(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ww) {
            this._errorFactory = new sw.g("auth", "Firebase", ww())
          }
          onAuthStateChanged(ww, dw, xw) {
            return this.registerStateListener(this.authStateSubscription, ww, dw, xw)
          }
          beforeAuthStateChanged(ww, dw) {
            return this.beforeStateQueue.pushCallback(ww, dw)
          }
          onIdTokenChanged(ww, dw, xw) {
            return this.registerStateListener(this.idTokenSubscription, ww, dw, xw)
          }
          toJSON() {
            var ww;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (ww = this._currentUser) || void 0 === ww ? void 0 : ww.toJSON()
            }
          }
          async _setRedirectUser(ww, dw) {
            const xw = await this.getOrInitRedirectPersistenceManager(dw);
            return null === ww ? xw.removeCurrentUser() : xw.setCurrentUser(ww)
          }
          async getOrInitRedirectPersistenceManager(ww) {
            if (!this.redirectPersistenceManager) {
              const dw = ww && vd(ww) || this._popupRedirectResolver;
              fw(dw, this, "argument-error"), this.redirectPersistenceManager = await Cd.create(this, [vd(dw._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ww) {
            var dw, xw;
            return this._isInitialized && await this.queue((async () => {})), (null === (dw = this._currentUser) || void 0 === dw ? void 0 : dw._redirectEventId) === ww ? this._currentUser : (null === (xw = this.redirectUser) || void 0 === xw ? void 0 : xw._redirectEventId) === ww ? this.redirectUser : null
          }
          async _persistUserIfCurrent(ww) {
            if (ww === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(ww)))
          }
          _notifyListenersIfCurrent(ww) {
            ww === this.currentUser && this.notifyAuthListeners()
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
            var ww, dw;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const xw = null !== (dw = null === (ww = this.currentUser) || void 0 === ww ? void 0 : ww.uid) && void 0 !== dw ? dw : null;
            this.lastNotifiedUid !== xw && (this.lastNotifiedUid = xw, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ww, dw, xw, sw) {
            if (this._deleted) return () => {};
            const Kw = "function" === typeof dw ? dw : dw.next.bind(dw),
              ow = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return fw(ow, this, "internal-error"), ow.then((() => Kw(this.currentUser))), "function" === typeof dw ? ww.addObserver(dw, xw, sw) : ww.addObserver(dw)
          }
          async directlySetCurrentUser(ww) {
            this.currentUser && this.currentUser !== ww && this._currentUser._stopProactiveRefresh(), ww && this.isProactiveRefreshEnabled && ww._startProactiveRefresh(), this.currentUser = ww, ww ? await this.assertedPersistence.setCurrentUser(ww) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ww) {
            return this.operations = this.operations.then(ww, ww), this.operations
          }
          get assertedPersistence() {
            return fw(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ww) {
            ww && !this.frameworks.includes(ww) && (this.frameworks.push(ww), this.frameworks.sort(), this.clientVersion = Id(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ww;
            const dw = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (dw["X-Firebase-gmpid"] = this.app.options.appId);
            const xw = await (null === (ww = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ww ? void 0 : ww.getHeartbeatsHeader());
            xw && (dw["X-Firebase-Client"] = xw);
            const sw = await this._getAppCheckToken();
            return sw && (dw["X-Firebase-AppCheck"] = sw), dw
          }
          async _getAppCheckToken() {
            var ww;
            const dw = await (null === (ww = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ww ? void 0 : ww.getToken());
            return (null === dw || void 0 === dw ? void 0 : dw.error) && function(ww) {
              if (nw.logLevel <= vw.b.WARN) {
                for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
                nw.warn(`Auth (${Kw.h}): ${ww}`, ...xw)
              }
            }(`Error while retrieving App Check token: ${dw.error}`), null === dw || void 0 === dw ? void 0 : dw.token
          }
        }

        function jd(ww) {
          return (0, sw.N)(ww)
        }
        class hd {
          constructor(ww) {
            this.auth = ww, this.observer = null, this.addObserver = (0, sw.z)((ww => this.observer = ww))
          }
          get next() {
            return fw(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function qd(ww, dw) {
          const xw = (0, Kw.B)(ww, "auth");
          if (xw.isInitialized()) {
            const ww = xw.getImmediate(),
              Kw = xw.getOptions();
            if ((0, sw.B)(Kw, null !== dw && void 0 !== dw ? dw : {})) return ww;
            Iw(ww, "already-initialized")
          }
          return xw.initialize({
            options: dw
          })
        }

        function ud(ww, dw, xw) {
          const sw = jd(ww);
          fw(sw._canInitEmulator, sw, "emulator-config-failed"), fw(/^https?:\/\//.test(dw), sw, "invalid-emulator-scheme");
          const Kw = !!(null === xw || void 0 === xw ? void 0 : xw.disableWarnings),
            ow = rd(dw),
            {
              host: vw,
              port: Ow
            } = function(ww) {
              const dw = rd(ww),
                xw = /(\/\/)?([^?#/]+)/.exec(ww.substr(dw.length));
              if (!xw) return {
                host: "",
                port: null
              };
              const sw = xw[2].split("@").pop() || "",
                Kw = /^(\[[^\]]+\])(:|$)/.exec(sw);
              if (Kw) {
                const ww = Kw[1];
                return {
                  host: ww,
                  port: ld(sw.substr(ww.length + 1))
                }
              } {
                const [ww, dw] = sw.split(":");
                return {
                  host: ww,
                  port: ld(dw)
                }
              }
            }(dw),
            Ww = null === Ow ? "" : `:${Ow}`;
          sw.config.emulator = {
            url: `${ow}//${vw}${Ww}/`
          }, sw.settings.appVerificationDisabledForTesting = !0, sw.emulatorConfig = Object.freeze({
            host: vw,
            port: Ow,
            protocol: ow.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Kw
            })
          }), Kw || function() {
            function ww() {
              const ww = document.createElement("p"),
                dw = ww.style;
              ww.innerText = "Running in emulator mode. Do not use with production credentials.", dw.position = "fixed", dw.width = "100%", dw.backgroundColor = "#ffffff", dw.border = ".1em solid #000000", dw.color = "#b50000", dw.bottom = "0px", dw.left = "0px", dw.margin = "0px", dw.zIndex = "10000", dw.textAlign = "center", ww.classList.add("firebase-emulator-warning"), document.body.appendChild(ww)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ww) : ww())
          }()
        }

        function rd(ww) {
          const dw = ww.indexOf(":");
          return dw < 0 ? "" : ww.substr(0, dw + 1)
        }

        function ld(ww) {
          if (!ww) return null;
          const dw = Number(ww);
          return isNaN(dw) ? null : dw
        }
        class kd {
          constructor(ww, dw) {
            this.providerId = ww, this.signInMethod = dw
          }
          toJSON() {
            return Jw("not implemented")
          }
          _getIdTokenResponse(ww) {
            return Jw("not implemented")
          }
          _linkToIdToken(ww, dw) {
            return Jw("not implemented")
          }
          _getReauthenticationResolver(ww) {
            return Jw("not implemented")
          }
        }
        async function Qd(ww, dw) {
          return rw(ww, "POST", "/v1/accounts:resetPassword", uw(ww, dw))
        }
        async function Rd(ww, dw) {
          return rw(ww, "POST", "/v1/accounts:update", dw)
        }
        async function zd(ww, dw) {
          return kw(ww, "POST", "/v1/accounts:signInWithPassword", uw(ww, dw))
        }
        async function ed(ww, dw) {
          return rw(ww, "POST", "/v1/accounts:sendOobCode", uw(ww, dw))
        }
        async function Gd(ww, dw) {
          return ed(ww, dw)
        }
        async function Fd(ww, dw) {
          return ed(ww, dw)
        }
        class Zd extends kd {
          constructor(ww, dw, xw) {
            let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", xw), this._email = ww, this._password = dw, this._tenantId = sw
          }
          static _fromEmailAndPassword(ww, dw) {
            return new Zd(ww, dw, "password")
          }
          static _fromEmailAndCode(ww, dw) {
            return new Zd(ww, dw, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(ww) {
            const dw = "string" === typeof ww ? JSON.parse(ww) : ww;
            if ((null === dw || void 0 === dw ? void 0 : dw.email) && (null === dw || void 0 === dw ? void 0 : dw.password)) {
              if ("password" === dw.signInMethod) return this._fromEmailAndPassword(dw.email, dw.password);
              if ("emailLink" === dw.signInMethod) return this._fromEmailAndCode(dw.email, dw.password, dw.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ww) {
            var dw;
            switch (this.signInMethod) {
              case "password":
                const xw = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (dw = ww._getRecaptchaConfig()) || void 0 === dw ? void 0 : dw.emailPasswordEnabled) {
                  const dw = await Td(ww, xw, "signInWithPassword");
                  return zd(ww, dw)
                }
                return zd(ww, xw).catch((async dw => {
                  if ("auth/missing-recaptcha-token" === dw.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const dw = await Td(ww, xw, "signInWithPassword");
                    return zd(ww, dw)
                  }
                  return Promise.reject(dw)
                }));
              case "emailLink":
                return async function(ww, dw) {
                  return kw(ww, "POST", "/v1/accounts:signInWithEmailLink", uw(ww, dw))
                }(ww, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Iw(ww, "internal-error")
            }
          }
          async _linkToIdToken(ww, dw) {
            switch (this.signInMethod) {
              case "password":
                return Rd(ww, {
                  idToken: dw,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ww, dw) {
                  return kw(ww, "POST", "/v1/accounts:signInWithEmailLink", uw(ww, dw))
                }(ww, {
                  idToken: dw,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Iw(ww, "internal-error")
            }
          }
          _getReauthenticationResolver(ww) {
            return this._getIdTokenResponse(ww)
          }
        }
        async function Xd(ww, dw) {
          return kw(ww, "POST", "/v1/accounts:signInWithIdp", uw(ww, dw))
        }
        class Bd extends kd {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ww) {
            const dw = new Bd(ww.providerId, ww.signInMethod);
            return ww.idToken || ww.accessToken ? (ww.idToken && (dw.idToken = ww.idToken), ww.accessToken && (dw.accessToken = ww.accessToken), ww.nonce && !ww.pendingToken && (dw.nonce = ww.nonce), ww.pendingToken && (dw.pendingToken = ww.pendingToken)) : ww.oauthToken && ww.oauthTokenSecret ? (dw.accessToken = ww.oauthToken, dw.secret = ww.oauthTokenSecret) : Iw("argument-error"), dw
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
          static fromJSON(ww) {
            const dw = "string" === typeof ww ? JSON.parse(ww) : ww,
              {
                providerId: xw,
                signInMethod: sw
              } = dw,
              Kw = ow(dw, ["providerId", "signInMethod"]);
            if (!xw || !sw) return null;
            const vw = new Bd(xw, sw);
            return vw.idToken = Kw.idToken || void 0, vw.accessToken = Kw.accessToken || void 0, vw.secret = Kw.secret, vw.nonce = Kw.nonce, vw.pendingToken = Kw.pendingToken || null, vw
          }
          _getIdTokenResponse(ww) {
            return Xd(ww, this.buildRequest())
          }
          _linkToIdToken(ww, dw) {
            const xw = this.buildRequest();
            return xw.idToken = dw, Xd(ww, xw)
          }
          _getReauthenticationResolver(ww) {
            const dw = this.buildRequest();
            return dw.autoCreate = !1, Xd(ww, dw)
          }
          buildRequest() {
            const ww = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ww.pendingToken = this.pendingToken;
            else {
              const dw = {};
              this.idToken && (dw.id_token = this.idToken), this.accessToken && (dw.access_token = this.accessToken), this.secret && (dw.oauth_token_secret = this.secret), dw.providerId = this.providerId, this.nonce && !this.pendingToken && (dw.nonce = this.nonce), ww.postBody = (0, sw.eb)(dw)
            }
            return ww
          }
        }
        const Ld = {
          USER_NOT_FOUND: "user-not-found"
        };
        class gd extends kd {
          constructor(ww) {
            super("phone", "phone"), this.params = ww
          }
          static _fromVerification(ww, dw) {
            return new gd({
              verificationId: ww,
              verificationCode: dw
            })
          }
          static _fromTokenResponse(ww, dw) {
            return new gd({
              phoneNumber: ww,
              temporaryProof: dw
            })
          }
          _getIdTokenResponse(ww) {
            return async function(ww, dw) {
              return kw(ww, "POST", "/v1/accounts:signInWithPhoneNumber", uw(ww, dw))
            }(ww, this._makeVerificationRequest())
          }
          _linkToIdToken(ww, dw) {
            return async function(ww, dw) {
              const xw = await kw(ww, "POST", "/v1/accounts:signInWithPhoneNumber", uw(ww, dw));
              if (xw.temporaryProof) throw zw(ww, "account-exists-with-different-credential", xw);
              return xw
            }(ww, Object.assign({
              idToken: dw
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ww) {
            return async function(ww, dw) {
              return kw(ww, "POST", "/v1/accounts:signInWithPhoneNumber", uw(ww, Object.assign(Object.assign({}, dw), {
                operation: "REAUTH"
              })), Ld)
            }(ww, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ww,
              phoneNumber: dw,
              verificationId: xw,
              verificationCode: sw
            } = this.params;
            return ww && dw ? {
              temporaryProof: ww,
              phoneNumber: dw
            } : {
              sessionInfo: xw,
              code: sw
            }
          }
          toJSON() {
            const ww = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (ww.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (ww.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (ww.verificationCode = this.params.verificationCode), this.params.verificationId && (ww.verificationId = this.params.verificationId), ww
          }
          static fromJSON(ww) {
            "string" === typeof ww && (ww = JSON.parse(ww));
            const {
              verificationId: dw,
              verificationCode: xw,
              phoneNumber: sw,
              temporaryProof: Kw
            } = ww;
            return xw || dw || sw || Kw ? new gd({
              verificationId: dw,
              verificationCode: xw,
              phoneNumber: sw,
              temporaryProof: Kw
            }) : null
          }
        }
        class wx {
          constructor(ww) {
            var dw, xw, Kw, ow, vw, Ow;
            const Ww = (0, sw.cb)((0, sw.D)(ww)),
              Sw = null !== (dw = Ww.apiKey) && void 0 !== dw ? dw : null,
              Cw = null !== (xw = Ww.oobCode) && void 0 !== xw ? xw : null,
              Hw = function(ww) {
                switch (ww) {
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
              }(null !== (Kw = Ww.mode) && void 0 !== Kw ? Kw : null);
            fw(Sw && Cw && Hw, "argument-error"), this.apiKey = Sw, this.operation = Hw, this.code = Cw, this.continueUrl = null !== (ow = Ww.continueUrl) && void 0 !== ow ? ow : null, this.languageCode = null !== (vw = Ww.languageCode) && void 0 !== vw ? vw : null, this.tenantId = null !== (Ow = Ww.tenantId) && void 0 !== Ow ? Ow : null
          }
          static parseLink(ww) {
            const dw = function(ww) {
              const dw = (0, sw.cb)((0, sw.D)(ww)).link,
                xw = dw ? (0, sw.cb)((0, sw.D)(dw)).deep_link_id : null,
                Kw = (0, sw.cb)((0, sw.D)(ww)).deep_link_id;
              return (Kw ? (0, sw.cb)((0, sw.D)(Kw)).link : null) || Kw || xw || dw || ww
            }(ww);
            try {
              return new wx(dw)
            } catch (xw) {
              return null
            }
          }
        }

        function dx(ww) {
          return wx.parseLink(ww)
        }
        class xx {
          constructor() {
            this.providerId = xx.PROVIDER_ID
          }
          static credential(ww, dw) {
            return Zd._fromEmailAndPassword(ww, dw)
          }
          static credentialWithLink(ww, dw) {
            const xw = wx.parseLink(dw);
            return fw(xw, "argument-error"), Zd._fromEmailAndCode(ww, xw.code, xw.tenantId)
          }
        }
        xx.PROVIDER_ID = "password", xx.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", xx.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class sx {
          constructor(ww) {
            this.providerId = ww, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(ww) {
            this.defaultLanguageCode = ww
          }
          setCustomParameters(ww) {
            return this.customParameters = ww, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Kx extends sx {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(ww) {
            return this.scopes.includes(ww) || this.scopes.push(ww), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class ox extends Kx {
          static credentialFromJSON(ww) {
            const dw = "string" === typeof ww ? JSON.parse(ww) : ww;
            return fw("providerId" in dw && "signInMethod" in dw, "argument-error"), Bd._fromParams(dw)
          }
          credential(ww) {
            return this._credential(Object.assign(Object.assign({}, ww), {
              nonce: ww.rawNonce
            }))
          }
          _credential(ww) {
            return fw(ww.idToken || ww.accessToken, "argument-error"), Bd._fromParams(Object.assign(Object.assign({}, ww), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ww) {
            return ox.oauthCredentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return ox.oauthCredentialFromTaggedObject(ww.customData || {})
          }
          static oauthCredentialFromTaggedObject(ww) {
            let {
              _tokenResponse: dw
            } = ww;
            if (!dw) return null;
            const {
              oauthIdToken: xw,
              oauthAccessToken: sw,
              oauthTokenSecret: Kw,
              pendingToken: ow,
              nonce: vw,
              providerId: Ow
            } = dw;
            if (!sw && !Kw && !xw && !ow) return null;
            if (!Ow) return null;
            try {
              return new ox(Ow)._credential({
                idToken: xw,
                accessToken: sw,
                nonce: vw,
                pendingToken: ow
              })
            } catch (Ww) {
              return null
            }
          }
        }
        class vx extends Kx {
          constructor() {
            super("facebook.com")
          }
          static credential(ww) {
            return Bd._fromParams({
              providerId: vx.PROVIDER_ID,
              signInMethod: vx.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ww
            })
          }
          static credentialFromResult(ww) {
            return vx.credentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return vx.credentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromTaggedObject(ww) {
            let {
              _tokenResponse: dw
            } = ww;
            if (!dw || !("oauthAccessToken" in dw)) return null;
            if (!dw.oauthAccessToken) return null;
            try {
              return vx.credential(dw.oauthAccessToken)
            } catch (xw) {
              return null
            }
          }
        }
        vx.FACEBOOK_SIGN_IN_METHOD = "facebook.com", vx.PROVIDER_ID = "facebook.com";
        class Ox extends Kx {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ww, dw) {
            return Bd._fromParams({
              providerId: Ox.PROVIDER_ID,
              signInMethod: Ox.GOOGLE_SIGN_IN_METHOD,
              idToken: ww,
              accessToken: dw
            })
          }
          static credentialFromResult(ww) {
            return Ox.credentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return Ox.credentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromTaggedObject(ww) {
            let {
              _tokenResponse: dw
            } = ww;
            if (!dw) return null;
            const {
              oauthIdToken: xw,
              oauthAccessToken: sw
            } = dw;
            if (!xw && !sw) return null;
            try {
              return Ox.credential(xw, sw)
            } catch (Kw) {
              return null
            }
          }
        }
        Ox.GOOGLE_SIGN_IN_METHOD = "google.com", Ox.PROVIDER_ID = "google.com";
        class Wx extends Kx {
          constructor() {
            super("github.com")
          }
          static credential(ww) {
            return Bd._fromParams({
              providerId: Wx.PROVIDER_ID,
              signInMethod: Wx.GITHUB_SIGN_IN_METHOD,
              accessToken: ww
            })
          }
          static credentialFromResult(ww) {
            return Wx.credentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return Wx.credentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromTaggedObject(ww) {
            let {
              _tokenResponse: dw
            } = ww;
            if (!dw || !("oauthAccessToken" in dw)) return null;
            if (!dw.oauthAccessToken) return null;
            try {
              return Wx.credential(dw.oauthAccessToken)
            } catch (xw) {
              return null
            }
          }
        }
        Wx.GITHUB_SIGN_IN_METHOD = "github.com", Wx.PROVIDER_ID = "github.com";
        class Sx extends kd {
          constructor(ww, dw) {
            super(ww, ww), this.pendingToken = dw
          }
          _getIdTokenResponse(ww) {
            return Xd(ww, this.buildRequest())
          }
          _linkToIdToken(ww, dw) {
            const xw = this.buildRequest();
            return xw.idToken = dw, Xd(ww, xw)
          }
          _getReauthenticationResolver(ww) {
            const dw = this.buildRequest();
            return dw.autoCreate = !1, Xd(ww, dw)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ww) {
            const dw = "string" === typeof ww ? JSON.parse(ww) : ww,
              {
                providerId: xw,
                signInMethod: sw,
                pendingToken: Kw
              } = dw;
            return xw && sw && Kw && xw === sw ? new Sx(xw, Kw) : null
          }
          static _create(ww, dw) {
            return new Sx(ww, dw)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class Cx extends sx {
          constructor(ww) {
            fw(ww.startsWith("saml."), "argument-error"), super(ww)
          }
          static credentialFromResult(ww) {
            return Cx.samlCredentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return Cx.samlCredentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromJSON(ww) {
            const dw = Sx.fromJSON(ww);
            return fw(dw, "argument-error"), dw
          }
          static samlCredentialFromTaggedObject(ww) {
            let {
              _tokenResponse: dw
            } = ww;
            if (!dw) return null;
            const {
              pendingToken: xw,
              providerId: sw
            } = dw;
            if (!xw || !sw) return null;
            try {
              return Sx._create(sw, xw)
            } catch (Kw) {
              return null
            }
          }
        }
        class Hx extends Kx {
          constructor() {
            super("twitter.com")
          }
          static credential(ww, dw) {
            return Bd._fromParams({
              providerId: Hx.PROVIDER_ID,
              signInMethod: Hx.TWITTER_SIGN_IN_METHOD,
              oauthToken: ww,
              oauthTokenSecret: dw
            })
          }
          static credentialFromResult(ww) {
            return Hx.credentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return Hx.credentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromTaggedObject(ww) {
            let {
              _tokenResponse: dw
            } = ww;
            if (!dw) return null;
            const {
              oauthAccessToken: xw,
              oauthTokenSecret: sw
            } = dw;
            if (!xw || !sw) return null;
            try {
              return Hx.credential(xw, sw)
            } catch (Kw) {
              return null
            }
          }
        }
        async function bx(ww, dw) {
          return kw(ww, "POST", "/v1/accounts:signUp", uw(ww, dw))
        }
        Hx.TWITTER_SIGN_IN_METHOD = "twitter.com", Hx.PROVIDER_ID = "twitter.com";
        class mx {
          constructor(ww) {
            this.user = ww.user, this.providerId = ww.providerId, this._tokenResponse = ww._tokenResponse, this.operationType = ww.operationType
          }
          static async _fromIdTokenResponse(ww, dw, xw) {
            let sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Kw = await Kd._fromIdTokenResponse(ww, xw, sw),
              ow = Dx(xw);
            return new mx({
              user: Kw,
              providerId: ow,
              _tokenResponse: xw,
              operationType: dw
            })
          }
          static async _forOperation(ww, dw, xw) {
            await ww._updateTokensIfNecessary(xw, !0);
            const sw = Dx(xw);
            return new mx({
              user: ww,
              providerId: sw,
              _tokenResponse: xw,
              operationType: dw
            })
          }
        }

        function Dx(ww) {
          return ww.providerId ? ww.providerId : "phoneNumber" in ww ? "phone" : null
        }
        async function Yx(ww) {
          var dw;
          const xw = jd(ww);
          if (await xw._initializationPromise, null === (dw = xw.currentUser) || void 0 === dw ? void 0 : dw.isAnonymous) return new mx({
            user: xw.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const sw = await bx(xw, {
              returnSecureToken: !0
            }),
            Kw = await mx._fromIdTokenResponse(xw, "signIn", sw, !0);
          return await xw._updateCurrentUser(Kw.user), Kw
        }
        class tx extends sw.k {
          constructor(ww, dw, xw, sw) {
            var Kw;
            super(dw.code, dw.message), this.operationType = xw, this.user = sw, Object.setPrototypeOf(this, tx.prototype), this.customData = {
              appName: ww.name,
              tenantId: null !== (Kw = ww.tenantId) && void 0 !== Kw ? Kw : void 0,
              _serverResponse: dw.customData._serverResponse,
              operationType: xw
            }
          }
          static _fromErrorAndOperation(ww, dw, xw, sw) {
            return new tx(ww, dw, xw, sw)
          }
        }

        function cx(ww, dw, xw, sw) {
          return ("reauthenticate" === dw ? xw._getReauthenticationResolver(ww) : xw._getIdTokenResponse(ww)).catch((xw => {
            if ("auth/multi-factor-auth-required" === xw.code) throw tx._fromErrorAndOperation(ww, xw, dw, sw);
            throw xw
          }))
        }

        function Mx(ww) {
          return new Set(ww.map((ww => {
            let {
              providerId: dw
            } = ww;
            return dw
          })).filter((ww => !!ww)))
        }
        async function nx(ww, dw) {
          const xw = (0, sw.N)(ww);
          await Ix(!0, xw, dw);
          const {
            providerUserInfo: Kw
          } = await async function(ww, dw) {
            return rw(ww, "POST", "/v1/accounts:update", dw)
          }(xw.auth, {
            idToken: await xw.getIdToken(),
            deleteProvider: [dw]
          }), ow = Mx(Kw || []);
          return xw.providerData = xw.providerData.filter((ww => ow.has(ww.providerId))), ow.has("phone") || (xw.phoneNumber = null), await xw.auth._persistUserIfCurrent(xw), xw
        }
        async function Vx(ww, dw) {
          let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const sw = await Bw(ww, dw._linkToIdToken(ww.auth, await ww.getIdToken()), xw);
          return mx._forOperation(ww, "link", sw)
        }
        async function Ix(ww, dw, xw) {
          await wd(dw);
          const sw = !1 === ww ? "provider-already-linked" : "no-such-provider";
          fw(Mx(dw.providerData).has(xw) === ww, dw.auth, sw)
        }
        async function Nx(ww, dw) {
          let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: sw
          } = ww, Kw = "reauthenticate";
          try {
            const ow = await Bw(ww, cx(sw, Kw, dw, ww), xw);
            fw(ow.idToken, sw, "internal-error");
            const vw = Xw(ow.idToken);
            fw(vw, sw, "internal-error");
            const {
              sub: Ow
            } = vw;
            return fw(ww.uid === Ow, sw, "user-mismatch"), mx._forOperation(ww, Kw, ow)
          } catch (ow) {
            throw "auth/user-not-found" === (null === ow || void 0 === ow ? void 0 : ow.code) && Iw(sw, "user-mismatch"), ow
          }
        }
        async function Px(ww, dw) {
          let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const sw = "signIn",
            Kw = await cx(ww, sw, dw),
            ow = await mx._fromIdTokenResponse(ww, sw, Kw);
          return xw || await ww._updateCurrentUser(ow.user), ow
        }
        async function yx(ww, dw) {
          return Px(jd(ww), dw)
        }
        async function Ex(ww, dw) {
          const xw = (0, sw.N)(ww);
          return await Ix(!1, xw, dw.providerId), Vx(xw, dw)
        }
        async function fx(ww, dw) {
          return Nx((0, sw.N)(ww), dw)
        }
        async function Jx(ww, dw) {
          const xw = jd(ww),
            sw = await async function(ww, dw) {
              return kw(ww, "POST", "/v1/accounts:signInWithCustomToken", uw(ww, dw))
            }(xw, {
              token: dw,
              returnSecureToken: !0
            }), Kw = await mx._fromIdTokenResponse(xw, "signIn", sw);
          return await xw._updateCurrentUser(Kw.user), Kw
        }
        class px {
          constructor(ww, dw) {
            this.factorId = ww, this.uid = dw.mfaEnrollmentId, this.enrollmentTime = new Date(dw.enrolledAt).toUTCString(), this.displayName = dw.displayName
          }
          static _fromServerResponse(ww, dw) {
            return "phoneInfo" in dw ? Tx._fromServerResponse(ww, dw) : "totpInfo" in dw ? Ux._fromServerResponse(ww, dw) : Iw(ww, "internal-error")
          }
        }
        class Tx extends px {
          constructor(ww) {
            super("phone", ww), this.phoneNumber = ww.phoneInfo
          }
          static _fromServerResponse(ww, dw) {
            return new Tx(dw)
          }
        }
        class Ux extends px {
          constructor(ww) {
            super("totp", ww)
          }
          static _fromServerResponse(ww, dw) {
            return new Ux(dw)
          }
        }

        function ix(ww, dw, xw) {
          var sw;
          fw((null === (sw = xw.url) || void 0 === sw ? void 0 : sw.length) > 0, ww, "invalid-continue-uri"), fw("undefined" === typeof xw.dynamicLinkDomain || xw.dynamicLinkDomain.length > 0, ww, "invalid-dynamic-link-domain"), dw.continueUrl = xw.url, dw.dynamicLinkDomain = xw.dynamicLinkDomain, dw.canHandleCodeInApp = xw.handleCodeInApp, xw.iOS && (fw(xw.iOS.bundleId.length > 0, ww, "missing-ios-bundle-id"), dw.iOSBundleId = xw.iOS.bundleId), xw.android && (fw(xw.android.packageName.length > 0, ww, "missing-android-pkg-name"), dw.androidInstallApp = xw.android.installApp, dw.androidMinimumVersionCode = xw.android.minimumVersion, dw.androidPackageName = xw.android.packageName)
        }
        async function ax(ww, dw, xw) {
          var sw;
          const Kw = jd(ww),
            ow = {
              requestType: "PASSWORD_RESET",
              email: dw,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (sw = Kw._getRecaptchaConfig()) || void 0 === sw ? void 0 : sw.emailPasswordEnabled) {
            const ww = await Td(Kw, ow, "getOobCode", !0);
            xw && ix(Kw, ww, xw), await Gd(Kw, ww)
          } else xw && ix(Kw, ow, xw), await Gd(Kw, ow).catch((async ww => {
            if ("auth/missing-recaptcha-token" !== ww.code) return Promise.reject(ww);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ww = await Td(Kw, ow, "getOobCode", !0);
              xw && ix(Kw, ww, xw), await Gd(Kw, ww)
            }
          }))
        }
        async function Ax(ww, dw, xw) {
          await Qd((0, sw.N)(ww), {
            oobCode: dw,
            newPassword: xw
          })
        }
        async function jx(ww, dw) {
          await async function(ww, dw) {
            return rw(ww, "POST", "/v1/accounts:update", uw(ww, dw))
          }((0, sw.N)(ww), {
            oobCode: dw
          })
        }
        async function hx(ww, dw) {
          const xw = (0, sw.N)(ww),
            Kw = await Qd(xw, {
              oobCode: dw
            }),
            ow = Kw.requestType;
          switch (fw(ow, xw, "internal-error"), ow) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              fw(Kw.newEmail, xw, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              fw(Kw.mfaInfo, xw, "internal-error");
            default:
              fw(Kw.email, xw, "internal-error")
          }
          let vw = null;
          return Kw.mfaInfo && (vw = px._fromServerResponse(jd(xw), Kw.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Kw.requestType ? Kw.newEmail : Kw.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Kw.requestType ? Kw.email : Kw.newEmail) || null,
              multiFactorInfo: vw
            },
            operation: ow
          }
        }
        async function qx(ww, dw) {
          const {
            data: xw
          } = await hx((0, sw.N)(ww), dw);
          return xw.email
        }
        async function ux(ww, dw, xw) {
          var sw;
          const Kw = jd(ww),
            ow = {
              returnSecureToken: !0,
              email: dw,
              password: xw,
              clientType: "CLIENT_TYPE_WEB"
            };
          let vw;
          if (null === (sw = Kw._getRecaptchaConfig()) || void 0 === sw ? void 0 : sw.emailPasswordEnabled) {
            const ww = await Td(Kw, ow, "signUpPassword");
            vw = bx(Kw, ww)
          } else vw = bx(Kw, ow).catch((async ww => {
            if ("auth/missing-recaptcha-token" === ww.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ww = await Td(Kw, ow, "signUpPassword");
              return bx(Kw, ww)
            }
            return Promise.reject(ww)
          }));
          const Ow = await vw.catch((ww => Promise.reject(ww))),
            Ww = await mx._fromIdTokenResponse(Kw, "signIn", Ow);
          return await Kw._updateCurrentUser(Ww.user), Ww
        }

        function rx(ww, dw, xw) {
          return yx((0, sw.N)(ww), xx.credential(dw, xw))
        }
        async function lx(ww, dw, xw) {
          var sw;
          const Kw = jd(ww),
            ow = {
              requestType: "EMAIL_SIGNIN",
              email: dw,
              clientType: "CLIENT_TYPE_WEB"
            };

          function vw(ww, dw) {
            fw(dw.handleCodeInApp, Kw, "argument-error"), dw && ix(Kw, ww, dw)
          }
          if (null === (sw = Kw._getRecaptchaConfig()) || void 0 === sw ? void 0 : sw.emailPasswordEnabled) {
            const ww = await Td(Kw, ow, "getOobCode", !0);
            vw(ww, xw), await Fd(Kw, ww)
          } else vw(ow, xw), await Fd(Kw, ow).catch((async ww => {
            if ("auth/missing-recaptcha-token" !== ww.code) return Promise.reject(ww);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ww = await Td(Kw, ow, "getOobCode", !0);
              vw(ww, xw), await Fd(Kw, ww)
            }
          }))
        }

        function kx(ww, dw) {
          const xw = wx.parseLink(dw);
          return "EMAIL_SIGNIN" === (null === xw || void 0 === xw ? void 0 : xw.operation)
        }
        async function Qx(ww, dw, xw) {
          const Kw = (0, sw.N)(ww),
            ow = xx.credentialWithLink(dw, xw || Tw());
          return fw(ow._tenantId === (Kw.tenantId || null), Kw, "tenant-id-mismatch"), yx(Kw, ow)
        }
        async function Rx(ww, dw) {
          const xw = {
              identifier: dw,
              continueUri: Uw() ? Tw() : "http://localhost"
            },
            {
              signinMethods: Kw
            } = await async function(ww, dw) {
              return rw(ww, "POST", "/v1/accounts:createAuthUri", uw(ww, dw))
            }((0, sw.N)(ww), xw);
          return Kw || []
        }
        async function zx(ww, dw) {
          const xw = (0, sw.N)(ww),
            Kw = {
              requestType: "VERIFY_EMAIL",
              idToken: await ww.getIdToken()
            };
          dw && ix(xw.auth, Kw, dw);
          const {
            email: ow
          } = await async function(ww, dw) {
            return ed(ww, dw)
          }(xw.auth, Kw);
          ow !== ww.email && await ww.reload()
        }
        async function ex(ww, dw, xw) {
          const Kw = (0, sw.N)(ww),
            ow = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ww.getIdToken(),
              newEmail: dw
            };
          xw && ix(Kw.auth, ow, xw);
          const {
            email: vw
          } = await async function(ww, dw) {
            return ed(ww, dw)
          }(Kw.auth, ow);
          vw !== ww.email && await ww.reload()
        }
        async function Gx(ww, dw) {
          let {
            displayName: xw,
            photoURL: Kw
          } = dw;
          if (void 0 === xw && void 0 === Kw) return;
          const ow = (0, sw.N)(ww),
            vw = {
              idToken: await ow.getIdToken(),
              displayName: xw,
              photoUrl: Kw,
              returnSecureToken: !0
            },
            Ow = await Bw(ow, async function(ww, dw) {
              return rw(ww, "POST", "/v1/accounts:update", dw)
            }(ow.auth, vw));
          ow.displayName = Ow.displayName || null, ow.photoURL = Ow.photoUrl || null;
          const Ww = ow.providerData.find((ww => {
            let {
              providerId: dw
            } = ww;
            return "password" === dw
          }));
          Ww && (Ww.displayName = ow.displayName, Ww.photoURL = ow.photoURL), await ow._updateTokensIfNecessary(Ow)
        }

        function Fx(ww, dw) {
          return Xx((0, sw.N)(ww), dw, null)
        }

        function Zx(ww, dw) {
          return Xx((0, sw.N)(ww), null, dw)
        }
        async function Xx(ww, dw, xw) {
          const {
            auth: sw
          } = ww, Kw = {
            idToken: await ww.getIdToken(),
            returnSecureToken: !0
          };
          dw && (Kw.email = dw), xw && (Kw.password = xw);
          const ow = await Bw(ww, Rd(sw, Kw));
          await ww._updateTokensIfNecessary(ow, !0)
        }
        class Bx {
          constructor(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ww, this.providerId = dw, this.profile = xw
          }
        }
        class Lx extends Bx {
          constructor(ww, dw, xw, sw) {
            super(ww, dw, xw), this.username = sw
          }
        }
        class gx extends Bx {
          constructor(ww, dw) {
            super(ww, "facebook.com", dw)
          }
        }
        class ws extends Lx {
          constructor(ww, dw) {
            super(ww, "github.com", dw, "string" === typeof(null === dw || void 0 === dw ? void 0 : dw.login) ? null === dw || void 0 === dw ? void 0 : dw.login : null)
          }
        }
        class ds extends Bx {
          constructor(ww, dw) {
            super(ww, "google.com", dw)
          }
        }
        class xs extends Lx {
          constructor(ww, dw, xw) {
            super(ww, "twitter.com", dw, xw)
          }
        }

        function ss(ww) {
          const {
            user: dw,
            _tokenResponse: xw
          } = ww;
          return dw.isAnonymous && !xw ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ww) {
            var dw, xw;
            if (!ww) return null;
            const {
              providerId: sw
            } = ww, Kw = ww.rawUserInfo ? JSON.parse(ww.rawUserInfo) : {}, ow = ww.isNewUser || "identitytoolkit#SignupNewUserResponse" === ww.kind;
            if (!sw && (null === ww || void 0 === ww ? void 0 : ww.idToken)) {
              const sw = null === (xw = null === (dw = Xw(ww.idToken)) || void 0 === dw ? void 0 : dw.firebase) || void 0 === xw ? void 0 : xw.sign_in_provider;
              if (sw) return new Bx(ow, "anonymous" !== sw && "custom" !== sw ? sw : null)
            }
            if (!sw) return null;
            switch (sw) {
              case "facebook.com":
                return new gx(ow, Kw);
              case "github.com":
                return new ws(ow, Kw);
              case "google.com":
                return new ds(ow, Kw);
              case "twitter.com":
                return new xs(ow, Kw, ww.screenName || null);
              case "custom":
              case "anonymous":
                return new Bx(ow, null);
              default:
                return new Bx(ow, sw, Kw)
            }
          }(xw)
        }

        function Ks(ww, dw) {
          return (0, sw.N)(ww).setPersistence(dw)
        }

        function os(ww) {
          return jd(ww).initializeRecaptchaConfig()
        }

        function vs(ww, dw, xw, Kw) {
          return (0, sw.N)(ww).onIdTokenChanged(dw, xw, Kw)
        }

        function Os(ww, dw, xw) {
          return (0, sw.N)(ww).beforeAuthStateChanged(dw, xw)
        }

        function Ws(ww, dw, xw, Kw) {
          return (0, sw.N)(ww).onAuthStateChanged(dw, xw, Kw)
        }

        function Ss(ww) {
          (0, sw.N)(ww).useDeviceLanguage()
        }

        function Cs(ww, dw) {
          return (0, sw.N)(ww).updateCurrentUser(dw)
        }

        function Hs(ww) {
          return (0, sw.N)(ww).signOut()
        }
        async function bs(ww) {
          return (0, sw.N)(ww).delete()
        }
        class ms {
          constructor(ww, dw, xw) {
            this.type = ww, this.credential = dw, this.auth = xw
          }
          static _fromIdtoken(ww, dw) {
            return new ms("enroll", ww, dw)
          }
          static _fromMfaPendingCredential(ww) {
            return new ms("signin", ww)
          }
          toJSON() {
            const ww = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [ww]: this.credential
              }
            }
          }
          static fromJSON(ww) {
            var dw, xw;
            if (null === ww || void 0 === ww ? void 0 : ww.multiFactorSession) {
              if (null === (dw = ww.multiFactorSession) || void 0 === dw ? void 0 : dw.pendingCredential) return ms._fromMfaPendingCredential(ww.multiFactorSession.pendingCredential);
              if (null === (xw = ww.multiFactorSession) || void 0 === xw ? void 0 : xw.idToken) return ms._fromIdtoken(ww.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Ds {
          constructor(ww, dw, xw) {
            this.session = ww, this.hints = dw, this.signInResolver = xw
          }
          static _fromError(ww, dw) {
            const xw = jd(ww),
              sw = dw.customData._serverResponse,
              Kw = (sw.mfaInfo || []).map((ww => px._fromServerResponse(xw, ww)));
            fw(sw.mfaPendingCredential, xw, "internal-error");
            const ow = ms._fromMfaPendingCredential(sw.mfaPendingCredential);
            return new Ds(ow, Kw, (async ww => {
              const Kw = await ww._process(xw, ow);
              delete sw.mfaInfo, delete sw.mfaPendingCredential;
              const vw = Object.assign(Object.assign({}, sw), {
                idToken: Kw.idToken,
                refreshToken: Kw.refreshToken
              });
              switch (dw.operationType) {
                case "signIn":
                  const ww = await mx._fromIdTokenResponse(xw, dw.operationType, vw);
                  return await xw._updateCurrentUser(ww.user), ww;
                case "reauthenticate":
                  return fw(dw.user, xw, "internal-error"), mx._forOperation(dw.user, dw.operationType, vw);
                default:
                  Iw(xw, "internal-error")
              }
            }))
          }
          async resolveSignIn(ww) {
            const dw = ww;
            return this.signInResolver(dw)
          }
        }

        function Ys(ww, dw) {
          var xw;
          const Kw = (0, sw.N)(ww),
            ow = dw;
          return fw(dw.customData.operationType, Kw, "argument-error"), fw(null === (xw = ow.customData._serverResponse) || void 0 === xw ? void 0 : xw.mfaPendingCredential, Kw, "argument-error"), Ds._fromError(Kw, ow)
        }
        class ts {
          constructor(ww) {
            this.user = ww, this.enrolledFactors = [], ww._onReload((dw => {
              dw.mfaInfo && (this.enrolledFactors = dw.mfaInfo.map((dw => px._fromServerResponse(ww.auth, dw))))
            }))
          }
          static _fromUser(ww) {
            return new ts(ww)
          }
          async getSession() {
            return ms._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ww, dw) {
            const xw = ww,
              sw = await this.getSession(),
              Kw = await Bw(this.user, xw._process(this.user.auth, sw, dw));
            return await this.user._updateTokensIfNecessary(Kw), this.user.reload()
          }
          async unenroll(ww) {
            const dw = "string" === typeof ww ? ww : ww.uid,
              xw = await this.user.getIdToken();
            try {
              const ww = await Bw(this.user, (sw = this.user.auth, Kw = {
                idToken: xw,
                mfaEnrollmentId: dw
              }, rw(sw, "POST", "/v2/accounts/mfaEnrollment:withdraw", uw(sw, Kw))));
              this.enrolledFactors = this.enrolledFactors.filter((ww => {
                let {
                  uid: xw
                } = ww;
                return xw !== dw
              })), await this.user._updateTokensIfNecessary(ww), await this.user.reload()
            } catch (ow) {
              throw ow
            }
            var sw, Kw
          }
        }
        const cs = new WeakMap;

        function Ms(ww) {
          const dw = (0, sw.N)(ww);
          return cs.has(dw) || cs.set(dw, ts._fromUser(dw)), cs.get(dw)
        }
        const ns = "__sak";
        class Vs {
          constructor(ww, dw) {
            this.storageRetriever = ww, this.type = dw
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(ns, "1"), this.storage.removeItem(ns), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ww) {
              return Promise.resolve(!1)
            }
          }
          _set(ww, dw) {
            return this.storage.setItem(ww, JSON.stringify(dw)), Promise.resolve()
          }
          _get(ww) {
            const dw = this.storage.getItem(ww);
            return Promise.resolve(dw ? JSON.parse(dw) : null)
          }
          _remove(ww) {
            return this.storage.removeItem(ww), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Is extends Vs {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ww, dw) => this.onStorageEvent(ww, dw), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ww = (0, sw.P)();
              return md(ww) || nd(ww)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ww) {
                return !1
              }
            }(), this.fallbackToPolling = Vd(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ww) {
            for (const dw of Object.keys(this.listeners)) {
              const xw = this.storage.getItem(dw),
                sw = this.localCache[dw];
              xw !== sw && ww(dw, sw, xw)
            }
          }
          onStorageEvent(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ww.key) return void this.forAllChangedKeys(((ww, dw, xw) => {
              this.notifyListeners(ww, xw)
            }));
            const xw = ww.key;
            if (dw ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const sw = this.storage.getItem(xw);
              if (ww.newValue !== sw) null !== ww.newValue ? this.storage.setItem(xw, ww.newValue) : this.storage.removeItem(xw);
              else if (this.localCache[xw] === ww.newValue && !dw) return
            }
            const Kw = () => {
                const ww = this.storage.getItem(xw);
                (dw || this.localCache[xw] !== ww) && this.notifyListeners(xw, ww)
              },
              ow = this.storage.getItem(xw);
            (0, sw.W)() && 10 === document.documentMode && ow !== ww.newValue && ww.newValue !== ww.oldValue ? setTimeout(Kw, 10) : Kw()
          }
          notifyListeners(ww, dw) {
            this.localCache[ww] = dw;
            const xw = this.listeners[ww];
            if (xw)
              for (const sw of Array.from(xw)) sw(dw ? JSON.parse(dw) : dw)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ww, dw, xw) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ww,
                  oldValue: dw,
                  newValue: xw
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
          _addListener(ww, dw) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ww] || (this.listeners[ww] = new Set, this.localCache[ww] = this.storage.getItem(ww)), this.listeners[ww].add(dw)
          }
          _removeListener(ww, dw) {
            this.listeners[ww] && (this.listeners[ww].delete(dw), 0 === this.listeners[ww].size && delete this.listeners[ww]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ww, dw) {
            await super._set(ww, dw), this.localCache[ww] = JSON.stringify(dw)
          }
          async _get(ww) {
            const dw = await super._get(ww);
            return this.localCache[ww] = JSON.stringify(dw), dw
          }
          async _remove(ww) {
            await super._remove(ww), delete this.localCache[ww]
          }
        }
        Is.type = "LOCAL";
        const Ns = Is;
        class Ps extends Vs {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ww, dw) {}
          _removeListener(ww, dw) {}
        }
        Ps.type = "SESSION";
        const ys = Ps;
        class Es {
          constructor(ww) {
            this.eventTarget = ww, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ww) {
            const dw = this.receivers.find((dw => dw.isListeningto(ww)));
            if (dw) return dw;
            const xw = new Es(ww);
            return this.receivers.push(xw), xw
          }
          isListeningto(ww) {
            return this.eventTarget === ww
          }
          async handleEvent(ww) {
            const dw = ww,
              {
                eventId: xw,
                eventType: sw,
                data: Kw
              } = dw.data,
              ow = this.handlersMap[sw];
            if (!(null === ow || void 0 === ow ? void 0 : ow.size)) return;
            dw.ports[0].postMessage({
              status: "ack",
              eventId: xw,
              eventType: sw
            });
            const vw = Array.from(ow).map((async ww => ww(dw.origin, Kw))),
              Ow = await
            function(ww) {
              return Promise.all(ww.map((async ww => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ww
                  }
                } catch (dw) {
                  return {
                    fulfilled: !1,
                    reason: dw
                  }
                }
              })))
            }(vw);
            dw.ports[0].postMessage({
              status: "done",
              eventId: xw,
              eventType: sw,
              response: Ow
            })
          }
          _subscribe(ww, dw) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ww] || (this.handlersMap[ww] = new Set), this.handlersMap[ww].add(dw)
          }
          _unsubscribe(ww, dw) {
            this.handlersMap[ww] && dw && this.handlersMap[ww].delete(dw), dw && 0 !== this.handlersMap[ww].size || delete this.handlersMap[ww], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function fs() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            xw = "";
          for (let sw = 0; sw < dw; sw++) xw += Math.floor(10 * Math.random());
          return ww + xw
        }
        Es.receivers = [];
        class ps {
          constructor(ww) {
            this.target = ww, this.handlers = new Set
          }
          removeMessageHandler(ww) {
            ww.messageChannel && (ww.messageChannel.port1.removeEventListener("message", ww.Gb), ww.messageChannel.port1.close()), this.handlers.delete(ww)
          }
          async _send(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const sw = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!sw) throw new Error("connection_unavailable");
            let Kw, ow;
            return new Promise(((vw, Ow) => {
              const Ww = fs("", 20);
              sw.port1.start();
              const Sw = setTimeout((() => {
                Ow(new Error("unsupported_event"))
              }), xw);
              ow = {
                messageChannel: sw,
                Gb(ww) {
                  const dw = ww;
                  if (dw.data.eventId === Ww) switch (dw.data.status) {
                    case "ack":
                      clearTimeout(Sw), Kw = setTimeout((() => {
                        Ow(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Kw), vw(dw.data.response);
                      break;
                    default:
                      clearTimeout(Sw), clearTimeout(Kw), Ow(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(ow), sw.port1.addEventListener("message", ow.Gb), this.target.postMessage({
                eventType: ww,
                eventId: Ww,
                data: dw
              }, [sw.port2])
            })).finally((() => {
              ow && this.removeMessageHandler(ow)
            }))
          }
        }

        function Ts() {
          return window
        }

        function Us() {
          return "undefined" !== typeof Ts().WorkerGlobalScope && "function" === typeof Ts().importScripts
        }
        const as = "firebaseLocalStorageDb",
          As = "firebaseLocalStorage",
          hs = "fbase_key";
        class qs {
          constructor(ww) {
            this.request = ww
          }
          toPromise() {
            return new Promise(((ww, dw) => {
              this.request.addEventListener("success", (() => {
                ww(this.request.result)
              })), this.request.addEventListener("error", (() => {
                dw(this.request.error)
              }))
            }))
          }
        }

        function us(ww, dw) {
          return ww.transaction([As], dw ? "readwrite" : "readonly").objectStore(As)
        }

        function rs() {
          const ww = indexedDB.open(as, 1);
          return new Promise(((dw, xw) => {
            ww.addEventListener("error", (() => {
              xw(ww.error)
            })), ww.addEventListener("upgradeneeded", (() => {
              const dw = ww.result;
              try {
                dw.createObjectStore(As, {
                  keyPath: hs
                })
              } catch (sw) {
                xw(sw)
              }
            })), ww.addEventListener("success", (async () => {
              const xw = ww.result;
              xw.objectStoreNames.contains(As) ? dw(xw) : (xw.close(), await
                function() {
                  const ww = indexedDB.deleteDatabase(as);
                  return new qs(ww).toPromise()
                }(), dw(await rs()))
            }))
          }))
        }
        async function ls(ww, dw, xw) {
          const sw = us(ww, !0).put({
            [hs]: dw,
            value: xw
          });
          return new qs(sw).toPromise()
        }

        function ks(ww, dw) {
          const xw = us(ww, !0).delete(dw);
          return new qs(xw).toPromise()
        }
        class Qs {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await rs()), this.db
          }
          async _withRetries(ww) {
            let dw = 0;
            for (;;) try {
              const dw = await this._openDb();
              return await ww(dw)
            } catch (xw) {
              if (dw++ > 3) throw xw;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Us() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Es._getInstance(Us() ? self : null), this.receiver._subscribe("keyChanged", (async (ww, dw) => ({
              keyProcessed: (await this._poll()).includes(dw.key)
            }))), this.receiver._subscribe("ping", (async (ww, dw) => ["keyChanged"]))
          }
          async initializeSender() {
            var ww, dw;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ww) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new ps(this.activeServiceWorker);
            const xw = await this.sender._send("ping", {}, 800);
            xw && (null === (ww = xw[0]) || void 0 === ww ? void 0 : ww.fulfilled) && (null === (dw = xw[0]) || void 0 === dw ? void 0 : dw.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ww) {
            if (this.sender && this.activeServiceWorker && function() {
                var ww;
                return (null === (ww = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ww ? void 0 : ww.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ww
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (dw) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ww = await rs();
              return await ls(ww, ns, "1"), await ks(ww, ns), !0
            } catch (ww) {}
            return !1
          }
          async _withPendingWrite(ww) {
            this.pendingWrites++;
            try {
              await ww()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(ww, dw) {
            return this._withPendingWrite((async () => (await this._withRetries((xw => ls(xw, ww, dw))), this.localCache[ww] = dw, this.notifyServiceWorker(ww))))
          }
          async _get(ww) {
            const dw = await this._withRetries((dw => async function(ww, dw) {
              const xw = us(ww, !1).get(dw),
                sw = await new qs(xw).toPromise();
              return void 0 === sw ? null : sw.value
            }(dw, ww)));
            return this.localCache[ww] = dw, dw
          }
          async _remove(ww) {
            return this._withPendingWrite((async () => (await this._withRetries((dw => ks(dw, ww))), delete this.localCache[ww], this.notifyServiceWorker(ww))))
          }
          async _poll() {
            const ww = await this._withRetries((ww => {
              const dw = us(ww, !1).getAll();
              return new qs(dw).toPromise()
            }));
            if (!ww) return [];
            if (0 !== this.pendingWrites) return [];
            const dw = [],
              xw = new Set;
            for (const {
                fbase_key: sw,
                value: Kw
              }
              of ww) xw.add(sw), JSON.stringify(this.localCache[sw]) !== JSON.stringify(Kw) && (this.notifyListeners(sw, Kw), dw.push(sw));
            for (const sw of Object.keys(this.localCache)) this.localCache[sw] && !xw.has(sw) && (this.notifyListeners(sw, null), dw.push(sw));
            return dw
          }
          notifyListeners(ww, dw) {
            this.localCache[ww] = dw;
            const xw = this.listeners[ww];
            if (xw)
              for (const sw of Array.from(xw)) sw(dw)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ww, dw) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ww] || (this.listeners[ww] = new Set, this._get(ww)), this.listeners[ww].add(dw)
          }
          _removeListener(ww, dw) {
            this.listeners[ww] && (this.listeners[ww].delete(dw), 0 === this.listeners[ww].size && delete this.listeners[ww]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Qs.type = "LOCAL";
        const Rs = Qs;
        const zs = 1e12;
        class es {
          constructor(ww) {
            this.auth = ww, this.counter = zs, this._widgets = new Map
          }
          render(ww, dw) {
            const xw = this.counter;
            return this._widgets.set(xw, new Gs(ww, this.auth.name, dw || {})), this.counter++, xw
          }
          reset(ww) {
            var dw;
            const xw = ww || zs;
            null === (dw = this._widgets.get(xw)) || void 0 === dw || dw.delete(), this._widgets.delete(xw)
          }
          getResponse(ww) {
            var dw;
            const xw = ww || zs;
            return (null === (dw = this._widgets.get(xw)) || void 0 === dw ? void 0 : dw.getResponse()) || ""
          }
          async execute(ww) {
            var dw;
            const xw = ww || zs;
            return null === (dw = this._widgets.get(xw)) || void 0 === dw || dw.execute(), ""
          }
        }
        class Gs {
          constructor(ww, dw, xw) {
            this.params = xw, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const sw = "string" === typeof ww ? document.getElementById(ww) : ww;
            fw(sw, "argument-error", {
              appName: dw
            }), this.container = sw, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(ww) {
                const dw = [],
                  xw = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let sw = 0; sw < ww; sw++) dw.push(xw.charAt(Math.floor(Math.random() * xw.length)));
                return dw.join("")
              }(50);
              const {
                callback: ww,
                "expired-callback": dw
              } = this.params;
              if (ww) try {
                ww(this.responseToken)
              } catch (xw) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, dw) try {
                  dw()
                } catch (xw) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Fs = Jd("rcb"),
          Zs = new aw(3e4, 6e4);
        class Xs {
          constructor() {
            var ww;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ww = Ts().grecaptcha) || void 0 === ww ? void 0 : ww.render)
          }
          load(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return fw(function(ww) {
              return ww.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ww)
            }(dw), ww, "argument-error"), this.shouldResolveImmediately(dw) && Pd(Ts().grecaptcha) ? Promise.resolve(Ts().grecaptcha) : new Promise(((xw, Kw) => {
              const ow = Ts().setTimeout((() => {
                Kw(Nw(ww, "network-request-failed"))
              }), Zs.get());
              Ts()[Fs] = () => {
                Ts().clearTimeout(ow), delete Ts()[Fs];
                const sw = Ts().grecaptcha;
                if (!sw || !Pd(sw)) return void Kw(Nw(ww, "internal-error"));
                const vw = sw.render;
                sw.render = (ww, dw) => {
                  const xw = vw(ww, dw);
                  return this.counter++, xw
                }, this.hostLanguage = dw, xw(sw)
              };
              fd(`https://www.google.com/recaptcha/api.js??${(0,sw.eb)({onload:Fs,render:"explicit",hl:dw})}`).catch((() => {
                clearTimeout(ow), Kw(Nw(ww, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ww) {
            var dw;
            return !!(null === (dw = Ts().grecaptcha) || void 0 === dw ? void 0 : dw.render) && (ww === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Bs {
          async load(ww) {
            return new es(ww)
          }
          clearedOneInstance() {}
        }
        const Ls = "recaptcha",
          gs = {
            theme: "light",
            type: "image"
          };
        class wK {
          constructor(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, gs),
              xw = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = dw, this.type = Ls, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = jd(xw), this.isInvisible = "invisible" === this.parameters.size, fw("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const sw = "string" === typeof ww ? document.getElementById(ww) : ww;
            fw(sw, this.auth, "argument-error"), this.container = sw, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Bs : new Xs, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ww = await this.render(),
              dw = this.getAssertedRecaptcha(),
              xw = dw.getResponse(ww);
            return xw || new Promise((xw => {
              const sw = ww => {
                ww && (this.tokenChangeListeners.delete(sw), xw(ww))
              };
              this.tokenChangeListeners.add(sw), this.isInvisible && dw.execute(ww)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (ww) {
              return Promise.reject(ww)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((ww => {
              throw this.renderPromise = null, ww
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((ww => {
              this.container.removeChild(ww)
            }))
          }
          validateStartingState() {
            fw(!this.parameters.sitekey, this.auth, "argument-error"), fw(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), fw("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ww) {
            return dw => {
              if (this.tokenChangeListeners.forEach((ww => ww(dw))), "function" === typeof ww) ww(dw);
              else if ("string" === typeof ww) {
                const xw = Ts()[ww];
                "function" === typeof xw && xw(dw)
              }
            }
          }
          assertNotDestroyed() {
            fw(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ww = this.container;
              if (!this.isInvisible) {
                const dw = document.createElement("div");
                ww.appendChild(dw), ww = dw
              }
              this.widgetId = this.getAssertedRecaptcha().render(ww, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            fw(Uw() && !Us(), this.auth, "internal-error"), await
            function() {
              let ww = null;
              return new Promise((dw => {
                "complete" !== document.readyState ? (ww = () => dw(), window.addEventListener("load", ww)) : dw()
              })).catch((dw => {
                throw ww && window.removeEventListener("load", ww), dw
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ww = await async function(ww) {
              return (await rw(ww, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            fw(ww, this.auth, "internal-error"), this.parameters.sitekey = ww
          }
          getAssertedRecaptcha() {
            return fw(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class dK {
          constructor(ww, dw) {
            this.verificationId = ww, this.onConfirmation = dw
          }
          confirm(ww) {
            const dw = gd._fromVerification(this.verificationId, ww);
            return this.onConfirmation(dw)
          }
        }
        async function xK(ww, dw, xw) {
          const Kw = jd(ww),
            ow = await oK(Kw, dw, (0, sw.N)(xw));
          return new dK(ow, (ww => yx(Kw, ww)))
        }
        async function sK(ww, dw, xw) {
          const Kw = (0, sw.N)(ww);
          await Ix(!1, Kw, "phone");
          const ow = await oK(Kw.auth, dw, (0, sw.N)(xw));
          return new dK(ow, (ww => Ex(Kw, ww)))
        }
        async function KK(ww, dw, xw) {
          const Kw = (0, sw.N)(ww),
            ow = await oK(Kw.auth, dw, (0, sw.N)(xw));
          return new dK(ow, (ww => fx(Kw, ww)))
        }
        async function oK(ww, dw, xw) {
          var sw;
          const Kw = await xw.verify();
          try {
            let ow;
            if (fw("string" === typeof Kw, ww, "argument-error"), fw(xw.type === Ls, ww, "argument-error"), ow = "string" === typeof dw ? {
                phoneNumber: dw
              } : dw, "session" in ow) {
              const dw = ow.session;
              if ("phoneNumber" in ow) {
                fw("enroll" === dw.type, ww, "internal-error");
                const xw = await
                function(ww, dw) {
                  return rw(ww, "POST", "/v2/accounts/mfaEnrollment:start", uw(ww, dw))
                }(ww, {
                  idToken: dw.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: ow.phoneNumber,
                    recaptchaToken: Kw
                  }
                });
                return xw.phoneSessionInfo.sessionInfo
              } {
                fw("signin" === dw.type, ww, "internal-error");
                const xw = (null === (sw = ow.multiFactorHint) || void 0 === sw ? void 0 : sw.uid) || ow.multiFactorUid;
                fw(xw, ww, "missing-multi-factor-info");
                const vw = await
                function(ww, dw) {
                  return rw(ww, "POST", "/v2/accounts/mfaSignIn:start", uw(ww, dw))
                }(ww, {
                  mfaPendingCredential: dw.credential,
                  mfaEnrollmentId: xw,
                  phoneSignInInfo: {
                    recaptchaToken: Kw
                  }
                });
                return vw.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: dw
              } = await async function(ww, dw) {
                return rw(ww, "POST", "/v1/accounts:sendVerificationCode", uw(ww, dw))
              }(ww, {
                phoneNumber: ow.phoneNumber,
                recaptchaToken: Kw
              });
              return dw
            }
          } finally {
            xw._reset()
          }
        }
        async function vK(ww, dw) {
          await Vx((0, sw.N)(ww), dw)
        }
        class OK {
          constructor(ww) {
            this.providerId = OK.PROVIDER_ID, this.auth = jd(ww)
          }
          verifyPhoneNumber(ww, dw) {
            return oK(this.auth, ww, (0, sw.N)(dw))
          }
          static credential(ww, dw) {
            return gd._fromVerification(ww, dw)
          }
          static credentialFromResult(ww) {
            const dw = ww;
            return OK.credentialFromTaggedObject(dw)
          }
          static credentialFromError(ww) {
            return OK.credentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromTaggedObject(ww) {
            let {
              _tokenResponse: dw
            } = ww;
            if (!dw) return null;
            const {
              phoneNumber: xw,
              temporaryProof: sw
            } = dw;
            return xw && sw ? gd._fromTokenResponse(xw, sw) : null
          }
        }

        function WK(ww, dw) {
          return dw ? vd(dw) : (fw(ww._popupRedirectResolver, ww, "argument-error"), ww._popupRedirectResolver)
        }
        OK.PROVIDER_ID = "phone", OK.PHONE_SIGN_IN_METHOD = "phone";
        class SK extends kd {
          constructor(ww) {
            super("custom", "custom"), this.params = ww
          }
          _getIdTokenResponse(ww) {
            return Xd(ww, this._buildIdpRequest())
          }
          _linkToIdToken(ww, dw) {
            return Xd(ww, this._buildIdpRequest(dw))
          }
          _getReauthenticationResolver(ww) {
            return Xd(ww, this._buildIdpRequest())
          }
          _buildIdpRequest(ww) {
            const dw = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ww && (dw.idToken = ww), dw
          }
        }

        function CK(ww) {
          return Px(ww.auth, new SK(ww), ww.bypassAuthState)
        }

        function HK(ww) {
          const {
            auth: dw,
            user: xw
          } = ww;
          return fw(xw, dw, "internal-error"), Nx(xw, new SK(ww), ww.bypassAuthState)
        }
        async function bK(ww) {
          const {
            auth: dw,
            user: xw
          } = ww;
          return fw(xw, dw, "internal-error"), Vx(xw, new SK(ww), ww.bypassAuthState)
        }
        class mK {
          constructor(ww, dw, xw, sw) {
            let Kw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ww, this.resolver = xw, this.user = sw, this.bypassAuthState = Kw, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(dw) ? dw : [dw]
          }
          execute() {
            return new Promise((async (ww, dw) => {
              this.pendingPromise = {
                resolve: ww,
                reject: dw
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (xw) {
                this.reject(xw)
              }
            }))
          }
          async onAuthEvent(ww) {
            const {
              urlResponse: dw,
              sessionId: xw,
              postBody: sw,
              tenantId: Kw,
              error: ow,
              type: vw
            } = ww;
            if (ow) return void this.reject(ow);
            const Ow = {
              auth: this.auth,
              requestUri: dw,
              sessionId: xw,
              tenantId: Kw || void 0,
              postBody: sw || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(vw)(Ow))
            } catch (Ww) {
              this.reject(Ww)
            }
          }
          onError(ww) {
            this.reject(ww)
          }
          getIdpTask(ww) {
            switch (ww) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return CK;
              case "linkViaPopup":
              case "linkViaRedirect":
                return bK;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return HK;
              default:
                Iw(this.auth, "internal-error")
            }
          }
          resolve(ww) {
            pw(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ww), this.unregisterAndCleanUp()
          }
          reject(ww) {
            pw(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ww), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const DK = new aw(2e3, 1e4);
        async function YK(ww, dw, xw) {
          const sw = jd(ww);
          yw(ww, dw, sx);
          const Kw = WK(sw, xw);
          return new MK(sw, "signInViaPopup", dw, Kw).executeNotNull()
        }
        async function tK(ww, dw, xw) {
          const Kw = (0, sw.N)(ww);
          yw(Kw.auth, dw, sx);
          const ow = WK(Kw.auth, xw);
          return new MK(Kw.auth, "reauthViaPopup", dw, ow, Kw).executeNotNull()
        }
        async function cK(ww, dw, xw) {
          const Kw = (0, sw.N)(ww);
          yw(Kw.auth, dw, sx);
          const ow = WK(Kw.auth, xw);
          return new MK(Kw.auth, "linkViaPopup", dw, ow, Kw).executeNotNull()
        }
        class MK extends mK {
          constructor(ww, dw, xw, sw, Kw) {
            super(ww, dw, sw, Kw), this.provider = xw, this.authWindow = null, this.pollId = null, MK.currentPopupAction && MK.currentPopupAction.cancel(), MK.currentPopupAction = this
          }
          async executeNotNull() {
            const ww = await this.execute();
            return fw(ww, this.auth, "internal-error"), ww
          }
          async onExecution() {
            pw(1 === this.filter.length, "Popup operations only handle one event");
            const ww = fs();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ww), this.authWindow.associatedEvent = ww, this.resolver._originValidation(this.auth).catch((ww => {
              this.reject(ww)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ww => {
              ww || this.reject(Nw(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ww;
            return (null === (ww = this.authWindow) || void 0 === ww ? void 0 : ww.associatedEvent) || null
          }
          cancel() {
            this.reject(Nw(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, MK.currentPopupAction = null
          }
          pollUserCancellation() {
            const ww = () => {
              var dw, xw;
              (null === (xw = null === (dw = this.authWindow) || void 0 === dw ? void 0 : dw.window) || void 0 === xw ? void 0 : xw.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Nw(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ww, DK.get())
            };
            ww()
          }
        }
        MK.currentPopupAction = null;
        const nK = "pendingRedirect",
          VK = new Map;
        class IK extends mK {
          constructor(ww, dw) {
            super(ww, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], dw, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ww = VK.get(this.auth._key());
            if (!ww) {
              try {
                const dw = await async function(ww, dw) {
                  const xw = EK(dw),
                    sw = yK(ww);
                  if (!await sw._isAvailable()) return !1;
                  const Kw = "true" === await sw._get(xw);
                  return await sw._remove(xw), Kw
                }(this.resolver, this.auth) ? await super.execute() : null;
                ww = () => Promise.resolve(dw)
              } catch (dw) {
                ww = () => Promise.reject(dw)
              }
              VK.set(this.auth._key(), ww)
            }
            return this.bypassAuthState || VK.set(this.auth._key(), (() => Promise.resolve(null))), ww()
          }
          async onAuthEvent(ww) {
            if ("signInViaRedirect" === ww.type) return super.onAuthEvent(ww);
            if ("unknown" !== ww.type) {
              if (ww.eventId) {
                const dw = await this.auth._redirectUserForId(ww.eventId);
                if (dw) return this.user = dw, super.onAuthEvent(ww);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function NK(ww, dw) {
          return yK(ww)._set(EK(dw), "true")
        }

        function PK(ww, dw) {
          VK.set(ww._key(), dw)
        }

        function yK(ww) {
          return vd(ww._redirectPersistence)
        }

        function EK(ww) {
          return Sd(nK, ww.config.apiKey, ww.name)
        }

        function fK(ww, dw, xw) {
          return async function(ww, dw, xw) {
            const sw = jd(ww);
            yw(ww, dw, sx), await sw._initializationPromise;
            const Kw = WK(sw, xw);
            return await NK(Kw, sw), Kw._openRedirect(sw, dw, "signInViaRedirect")
          }(ww, dw, xw)
        }

        function JK(ww, dw, xw) {
          return async function(ww, dw, xw) {
            const Kw = (0, sw.N)(ww);
            yw(Kw.auth, dw, sx), await Kw.auth._initializationPromise;
            const ow = WK(Kw.auth, xw);
            await NK(ow, Kw.auth);
            const vw = await iK(Kw);
            return ow._openRedirect(Kw.auth, dw, "reauthViaRedirect", vw)
          }(ww, dw, xw)
        }

        function pK(ww, dw, xw) {
          return async function(ww, dw, xw) {
            const Kw = (0, sw.N)(ww);
            yw(Kw.auth, dw, sx), await Kw.auth._initializationPromise;
            const ow = WK(Kw.auth, xw);
            await Ix(!1, Kw, dw.providerId), await NK(ow, Kw.auth);
            const vw = await iK(Kw);
            return ow._openRedirect(Kw.auth, dw, "linkViaRedirect", vw)
          }(ww, dw, xw)
        }
        async function TK(ww, dw) {
          return await jd(ww)._initializationPromise, UK(ww, dw, !1)
        }
        async function UK(ww, dw) {
          let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const sw = jd(ww),
            Kw = WK(sw, dw),
            ow = new IK(sw, Kw, xw),
            vw = await ow.execute();
          return vw && !xw && (delete vw.user._redirectEventId, await sw._persistUserIfCurrent(vw.user), await sw._setRedirectUser(null, dw)), vw
        }
        async function iK(ww) {
          const dw = fs(`${ww.uid}:::`);
          return ww._redirectEventId = dw, await ww.auth._setRedirectUser(ww), await ww.auth._persistUserIfCurrent(ww), dw
        }
        class aK {
          constructor(ww) {
            this.auth = ww, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(ww) {
            this.consumers.add(ww), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, ww) && (this.sendToConsumer(this.queuedRedirectEvent, ww), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(ww) {
            this.consumers.delete(ww)
          }
          onEvent(ww) {
            if (this.hasEventBeenHandled(ww)) return !1;
            let dw = !1;
            return this.consumers.forEach((xw => {
              this.isEventForConsumer(ww, xw) && (dw = !0, this.sendToConsumer(ww, xw), this.saveEventToCache(ww))
            })), this.hasHandledPotentialRedirect || ! function(ww) {
              switch (ww.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return jK(ww);
                default:
                  return !1
              }
            }(ww) || (this.hasHandledPotentialRedirect = !0, dw || (this.queuedRedirectEvent = ww, dw = !0)), dw
          }
          sendToConsumer(ww, dw) {
            var xw;
            if (ww.error && !jK(ww)) {
              const sw = (null === (xw = ww.error.code) || void 0 === xw ? void 0 : xw.split("auth/")[1]) || "internal-error";
              dw.onError(Nw(this.auth, sw))
            } else dw.onAuthEvent(ww)
          }
          isEventForConsumer(ww, dw) {
            const xw = null === dw.eventId || !!ww.eventId && ww.eventId === dw.eventId;
            return dw.filter.includes(ww.type) && xw
          }
          hasEventBeenHandled(ww) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(AK(ww))
          }
          saveEventToCache(ww) {
            this.cachedEventUids.add(AK(ww)), this.lastProcessedEventTime = Date.now()
          }
        }

        function AK(ww) {
          return [ww.type, ww.eventId, ww.sessionId, ww.tenantId].filter((ww => ww)).join("-")
        }

        function jK(ww) {
          let {
            type: dw,
            error: xw
          } = ww;
          return "unknown" === dw && "auth/no-auth-event" === (null === xw || void 0 === xw ? void 0 : xw.code)
        }
        const hK = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          qK = /^https?/;
        async function uK(ww) {
          if (ww.config.emulator) return;
          const {
            authorizedDomains: dw
          } = await async function(ww) {
            return rw(ww, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ww);
          for (const sw of dw) try {
            if (rK(sw)) return
          } catch (xw) {}
          Iw(ww, "unauthorized-domain")
        }

        function rK(ww) {
          const dw = Tw(),
            {
              protocol: xw,
              hostname: sw
            } = new URL(dw);
          if (ww.startsWith("chrome-extension://")) {
            const Kw = new URL(ww);
            return "" === Kw.hostname && "" === sw ? "chrome-extension:" === xw && ww.replace("chrome-extension://", "") === dw.replace("chrome-extension://", "") : "chrome-extension:" === xw && Kw.hostname === sw
          }
          if (!qK.test(xw)) return !1;
          if (hK.test(ww)) return sw === ww;
          const Kw = ww.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Kw + "|" + Kw + ")$", "i").test(sw)
        }
        const lK = new aw(3e4, 6e4);

        function kK() {
          const ww = Ts().___jsl;
          if (null === ww || void 0 === ww ? void 0 : ww.H)
            for (const dw of Object.keys(ww.H))
              if (ww.H[dw].r = ww.H[dw].r || [], ww.H[dw].L = ww.H[dw].L || [], ww.H[dw].r = [...ww.H[dw].L], ww.CP)
                for (let xw = 0; xw < ww.CP.length; xw++) ww.CP[xw] = null
        }
        let QK = null;

        function RK(ww) {
          return QK = QK || function(ww) {
            return new Promise(((dw, xw) => {
              var sw, Kw, ow;

              function vw() {
                kK(), gapi.load("gapi.iframes", {
                  callback: () => {
                    dw(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    kK(), xw(Nw(ww, "network-request-failed"))
                  },
                  timeout: lK.get()
                })
              }
              if (null === (Kw = null === (sw = Ts().gapi) || void 0 === sw ? void 0 : sw.iframes) || void 0 === Kw ? void 0 : Kw.Iframe) dw(gapi.iframes.getContext());
              else {
                if (!(null === (ow = Ts().gapi) || void 0 === ow ? void 0 : ow.load)) {
                  const dw = Jd("iframefcb");
                  return Ts()[dw] = () => {
                    gapi.load ? vw() : xw(Nw(ww, "network-request-failed"))
                  }, fd(`https://apis.google.com/js/api.js?onload=${dw}`).catch((ww => xw(ww)))
                }
                vw()
              }
            })).catch((ww => {
              throw QK = null, ww
            }))
          }(ww), QK
        }
        const zK = new aw(5e3, 15e3),
          eK = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          GK = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function FK(ww) {
          const dw = ww.config;
          fw(dw.authDomain, ww, "auth-domain-config-required");
          const xw = dw.emulator ? Aw(dw, "emulator/auth/iframe") : `https://${ww.config.authDomain}/__/auth/iframe`,
            ow = {
              apiKey: dw.apiKey,
              appName: ww.name,
              v: Kw.h
            },
            vw = GK.get(ww.config.apiHost);
          vw && (ow.eid = vw);
          const Ow = ww._getFrameworks();
          return Ow.length && (ow.fw = Ow.join(",")), `${xw}?${(0,sw.eb)(ow).slice(1)}`
        }
        const ZK = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class XK {
          constructor(ww) {
            this.window = ww, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ww) {}
          }
        }

        function BK(ww, dw, xw) {
          let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const vw = Math.max((window.screen.availHeight - ow) / 2, 0).toString(),
            Ow = Math.max((window.screen.availWidth - Kw) / 2, 0).toString();
          let Ww = "";
          const Sw = Object.assign(Object.assign({}, ZK), {
              width: Kw.toString(),
              height: ow.toString(),
              top: vw,
              left: Ow
            }),
            Cw = (0, sw.P)().toLowerCase();
          xw && (Ww = Dd(Cw) ? "_blank" : xw), bd(Cw) && (dw = dw || "http://localhost", Sw.scrollbars = "yes");
          const Hw = Object.entries(Sw).reduce(((ww, dw) => {
            let [xw, sw] = dw;
            return `${ww}${xw}=${sw},`
          }), "");
          if (function() {
              var ww;
              return nd(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, sw.P)()) && !!(null === (ww = window.navigator) || void 0 === ww ? void 0 : ww.standalone)
            }(Cw) && "_self" !== Ww) return function(ww, dw) {
            const xw = document.createElement("a");
            xw.href = ww, xw.target = dw;
            const sw = document.createEvent("MouseEvent");
            sw.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), xw.dispatchEvent(sw)
          }(dw || "", Ww), new XK(null);
          const bw = window.open(dw || "", Ww, Hw);
          fw(bw, ww, "popup-blocked");
          try {
            bw.focus()
          } catch (mw) {}
          return new XK(bw)
        }
        const LK = "__/auth/handler",
          gK = "emulator/auth/handler",
          wo = encodeURIComponent("fac");
        async function xo(ww, dw, xw, ow, vw, Ow) {
            fw(ww.config.authDomain, ww, "auth-domain-config-required"), fw(ww.config.apiKey, ww, "invalid-api-key");
            const Ww = {
              apiKey: ww.config.apiKey,
              appName: ww.name,
              authType: xw,
              redirectUrl: ow,
              v: Kw.h,
              eventId: vw
            };
            if (dw instanceof sx) {
              dw.setDefaultLanguage(ww.languageCode), Ww.providerId = dw.providerId || "", (0, sw.T)(dw.getCustomParameters()) || (Ww.customParameters = JSON.stringify(dw.getCustomParameters()));
              for (const [ww, dw] of Object.entries(Ow || {})) Ww[ww] = dw
            }
            if (dw instanceof Kx) {
              const ww = dw.getScopes().filter((ww => "" !== ww));
              ww.length > 0 && (Ww.scopes = ww.join(","))
            }
            ww.tenantId && (Ww.tid = ww.tenantId);
            const Sw = Ww;
            for (const sw of Object.keys(Sw)) void 0 === Sw[sw] && delete Sw[sw];
            const Cw = await ww._getAppCheckToken(),
              Hw = Cw ? `#${wo}=${encodeURIComponent(Cw)}` : "";
            return `${function(ww){let{config:dw}=ww;if(!dw.emulator)return`
            https: //${dw.authDomain}/${LK}`;return Aw(dw,gK)}(ww)}?${(0,sw.eb)(Sw).slice(1)}${Hw}`}const so="webStorageSupport";const Ko=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ys,this._completeRedirectFn=UK,this._overrideRedirectResult=PK}async _openPopup(ww,dw,xw,sw){var Kw;pw(null===(Kw=this.eventManagers[ww._key()])||void 0===Kw?void 0:Kw.manager,"_initialize() not called before _openPopup()");return BK(ww,await xo(ww,dw,xw,Tw(),sw),fs())}async _openRedirect(ww,dw,xw,sw){await this._originValidation(ww);return function(ww){Ts().location.href=ww}(await xo(ww,dw,xw,Tw(),sw)),new Promise((()=>{}))}_initialize(ww){const dw=ww._key();if(this.eventManagers[dw]){const{manager:ww,promise:xw}=this.eventManagers[dw];return ww?Promise.resolve(ww):(pw(xw,"If manager is not set, promise should be"),xw)}const xw=this.initAndGetManager(ww);return this.eventManagers[dw]={promise:xw},xw.catch((()=>{delete this.eventManagers[dw]})),xw}async initAndGetManager(ww){const dw=await async function(ww){const dw=await RK(ww),xw=Ts().gapi;return fw(xw,ww,"internal-error"),dw.open({where:document.body,url:FK(ww),messageHandlersFilter:xw.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:eK,dontclear:!0},(dw=>new Promise((async(xw,sw)=>{await dw.restyle({setHideOnLeave:!1});const Kw=Nw(ww,"network-request-failed"),ow=Ts().setTimeout((()=>{sw(Kw)}),zK.get());function vw(){Ts().clearTimeout(ow),xw(dw)}dw.ping(vw).then(vw,(()=>{sw(Kw)}))}))))}(ww),xw=new aK(ww);return dw.register("authEvent",(dw=>{fw(null===dw||void 0===dw?void 0:dw.authEvent,ww,"invalid-auth-event");return{status:xw.onEvent(dw.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ww._key()]={manager:xw},this.iframes[ww._key()]=dw,xw}_isIframeWebStorageSupported(ww,dw){this.iframes[ww._key()].send(so,{type:so},(xw=>{var sw;const Kw=null===(sw=null===xw||void 0===xw?void 0:xw[0])||void 0===sw?void 0:sw[so];void 0!==Kw&&dw(!!Kw),Iw(ww,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ww){const dw=ww._key();return this.originValidationPromises[dw]||(this.originValidationPromises[dw]=uK(ww)),this.originValidationPromises[dw]}get _shouldInitProactively(){return Vd()||md()||nd()}};class oo{constructor(ww){this.factorId=ww}_process(ww,dw,xw){switch(dw.type){case"enroll":return this._finalizeEnroll(ww,dw.credential,xw);case"signin":return this._finalizeSignIn(ww,dw.credential);default:return Jw("unexpected MultiFactorSessionType")}}}class vo extends oo{constructor(ww){super("phone"),this.credential=ww}static _fromCredential(ww){return new vo(ww)}_finalizeEnroll(ww,dw,xw){return function(ww,dw){return rw(ww,"POST","/v2/accounts/mfaEnrollment:finalize",uw(ww,dw))}(ww,{idToken:dw,displayName:xw,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ww,dw){return function(ww,dw){return rw(ww,"POST","/v2/accounts/mfaSignIn:finalize",uw(ww,dw))}(ww,{mfaPendingCredential:dw,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Oo{constructor(){}static assertion(ww){return vo._fromCredential(ww)}}Oo.FACTOR_ID="phone";class Wo{static assertionForEnrollment(ww,dw){return So._fromSecret(ww,dw)}static assertionForSignIn(ww,dw){return So._fromEnrollmentId(ww,dw)}static async generateSecret(ww){const dw=ww;fw("undefined"!==typeof dw.auth,"internal-error");const xw=await(sw=dw.auth,Kw={idToken:dw.credential,totpEnrollmentInfo:{}},rw(sw,"POST","/v2/accounts/mfaEnrollment:start",uw(sw,Kw)));var sw,Kw;return Co._fromStartTotpMfaEnrollmentResponse(xw,dw.auth)}}Wo.FACTOR_ID="totp";class So extends oo{constructor(ww,dw,xw){super("totp"),this.otp=ww,this.enrollmentId=dw,this.secret=xw}static _fromSecret(ww,dw){return new So(dw,void 0,ww)}static _fromEnrollmentId(ww,dw){return new So(dw,ww)}async _finalizeEnroll(ww,dw,xw){return fw("undefined"!==typeof this.secret,ww,"argument-error"),function(ww,dw){return rw(ww,"POST","/v2/accounts/mfaEnrollment:finalize",uw(ww,dw))}(ww,{idToken:dw,displayName:xw,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ww,dw){fw(void 0!==this.enrollmentId&&void 0!==this.otp,ww,"argument-error");const xw={verificationCode:this.otp};return function(ww,dw){return rw(ww,"POST","/v2/accounts/mfaSignIn:finalize",uw(ww,dw))}(ww,{mfaPendingCredential:dw,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:xw})}}class Co{constructor(ww,dw,xw,sw,Kw,ow,vw){this.sessionInfo=ow,this.auth=vw,this.secretKey=ww,this.hashingAlgorithm=dw,this.codeLength=xw,this.codeIntervalSeconds=sw,this.enrollmentCompletionDeadline=Kw}static _fromStartTotpMfaEnrollmentResponse(ww,dw){return new Co(ww.totpSessionInfo.sharedSecretKey,ww.totpSessionInfo.hashingAlgorithm,ww.totpSessionInfo.verificationCodeLength,ww.totpSessionInfo.periodSec,new Date(ww.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ww.totpSessionInfo.sessionInfo,dw)}_makeTotpVerificationInfo(ww){return{sessionInfo:this.sessionInfo,verificationCode:ww}}generateQrCodeUrl(ww,dw){var xw;let sw=!1;return(Ho(ww)||Ho(dw))&&(sw=!0),sw&&(Ho(ww)&&(ww=(null===(xw=this.auth.currentUser)||void 0===xw?void 0:xw.email)||"unknownuser"),Ho(dw)&&(dw=this.auth.name)),`otpauth://totp/${dw}:${ww}?secret=${this.secretKey}&issuer=${dw}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Ho(ww){return"undefined"===typeof ww||0===(null===ww||void 0===ww?void 0:ww.length)}var bo="@firebase/auth",mo="0.23.2";class Do{constructor(ww){this.auth=ww,this.internalListeners=new Map}getUid(){var ww;return this.assertAuthConfigured(),(null===(ww=this.auth.currentUser)||void 0===ww?void 0:ww.uid)||null}async getToken(ww){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ww)}}addAuthTokenListener(ww){if(this.assertAuthConfigured(),this.internalListeners.has(ww))return;const dw=this.auth.onIdTokenChanged((dw=>{ww((null===dw||void 0===dw?void 0:dw.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ww,dw),this.updateProactiveRefresh()}removeAuthTokenListener(ww){this.assertAuthConfigured();const dw=this.internalListeners.get(ww);dw&&(this.internalListeners.delete(ww),dw(),this.updateProactiveRefresh())}assertAuthConfigured(){fw(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Yo=(0,sw.L)("authIdTokenMaxAge")||300;let to=null;const co=ww=>async dw=>{const xw=dw&&await dw.getIdTokenResult(),sw=xw&&((new Date).getTime()-Date.parse(xw.issuedAtTime))/1e3;if(sw&&sw>Yo)return;const Kw=null===xw||void 0===xw?void 0:xw.token;to!==Kw&&(to=Kw,await fetch(ww,{method:Kw?"POST":"DELETE",headers:Kw?{Authorization:`Bearer ${Kw}`}:{}}))};function Mo(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Kw.O)();const dw=(0,Kw.B)(ww,"auth");if(dw.isInitialized())return dw.getImmediate();const xw=qd(ww,{popupRedirectResolver:Ko,persistence:[Rs,Ns,ys]}),ow=(0,sw.L)("authTokenSyncURL");if(ow){const ww=co(ow);Os(xw,ww,(()=>ww(xw.currentUser))),vs(xw,(dw=>ww(dw)))}const vw=(0,sw.J)("auth");return vw&&ud(xw,`http://${vw}`),xw}var no;no="Browser",(0,Kw.E)(new Ow.f("auth",((ww,dw)=>{let{options:xw}=dw;const sw=ww.getProvider("app").getImmediate(),Kw=ww.getProvider("heartbeat"),ow=ww.getProvider("app-check-internal"),{apiKey:vw,authDomain:Ow}=sw.options;fw(vw&&!vw.includes(":"),"invalid-api-key",{appName:sw.name});const Ww={apiKey:vw,authDomain:Ow,clientPlatform:no,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Id(no)},Sw=new Ad(sw,Kw,ow,Ww);return function(ww,dw){const xw=(null===dw||void 0===dw?void 0:dw.persistence)||[],sw=(Array.isArray(xw)?xw:[xw]).map(vd);(null===dw||void 0===dw?void 0:dw.errorMap)&&ww._updateErrorMap(dw.errorMap),ww._initializeWithPersistence(sw,null===dw||void 0===dw?void 0:dw.popupRedirectResolver)}(Sw,xw),Sw}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ww,dw,xw)=>{ww.getProvider("auth-internal").initialize()}))),(0,Kw.E)(new Ow.f("auth-internal",(ww=>(ww=>new Do(ww))(jd(ww.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Kw.U)(bo,mo,function(ww){switch(ww){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(no)),(0,Kw.U)(bo,mo,"esm2017")}};Object.freeze(modules);for(const ww in modules)Object.freeze(modules[ww]);
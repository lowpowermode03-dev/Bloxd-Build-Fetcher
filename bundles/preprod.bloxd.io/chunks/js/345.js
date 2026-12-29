/*! For license information please see vzkonn.345.126c96d5.chunk.js.LICENSE.txt */
export const id = 345;
export const ids = [345];
export const modules = {
    44367: (hh, bh, Bh) => {
        Bh.r(bh), Bh.d(bh, {
          ActionCodeOperation: () => Wh,
          ActionCodeURL: () => Mb,
          AuthCredential: () => qb,
          AuthErrorCodes: () => Xh,
          EmailAuthCredential: () => yb,
          EmailAuthProvider: () => ub,
          FacebookAuthProvider: () => xB,
          FactorId: () => Zh,
          GithubAuthProvider: () => kB,
          GoogleAuthProvider: () => VB,
          OAuthCredential: () => rb,
          OAuthProvider: () => BB,
          OperationType: () => oh,
          PhoneAuthCredential: () => Ab,
          PhoneAuthProvider: () => bV,
          PhoneMultiFactorGenerator: () => hk,
          ProviderId: () => Rh,
          RecaptchaVerifier: () => rx,
          SAMLAuthProvider: () => vB,
          SignInMethod: () => nh,
          TotpMultiFactorGenerator: () => bk,
          TotpSecret: () => xk,
          TwitterAuthProvider: () => ZB,
          applyActionCode: () => SB,
          beforeAuthStateChanged: () => Vx,
          browserLocalPersistence: () => mx,
          browserPopupRedirectResolver: () => MV,
          browserSessionPersistence: () => lx,
          checkActionCode: () => aB,
          confirmPasswordReset: () => JB,
          connectAuthEmulator: () => gb,
          createUserWithEmailAndPassword: () => gB,
          debugErrorMap: () => Hh,
          deleteUser: () => Rx,
          fetchSignInMethodsForEmail: () => cB,
          getAdditionalUserInfo: () => hx,
          getAuth: () => Wk,
          getIdToken: () => yh,
          getIdTokenResult: () => Ph,
          getMultiFactorResolver: () => Wx,
          getRedirectResult: () => iV,
          inMemoryPersistence: () => vb,
          indexedDBLocalPersistence: () => sx,
          initializeAuth: () => Nb,
          initializeRecaptchaConfig: () => Bx,
          isSignInWithEmailLink: () => qB,
          linkWithCredential: () => CB,
          linkWithPhoneNumber: () => Mx,
          linkWithPopup: () => oV,
          linkWithRedirect: () => CV,
          multiFactor: () => tx,
          onAuthStateChanged: () => kx,
          onIdTokenChanged: () => xx,
          parseActionCodeURL: () => Eb,
          prodErrorMap: () => th,
          reauthenticateWithCredential: () => iB,
          reauthenticateWithPhoneNumber: () => Ex,
          reauthenticateWithPopup: () => nV,
          reauthenticateWithRedirect: () => lV,
          reload: () => hb,
          sendEmailVerification: () => DB,
          sendPasswordResetEmail: () => IB,
          sendSignInLinkToEmail: () => sB,
          setPersistence: () => bx,
          signInAnonymously: () => WB,
          signInWithCredential: () => lB,
          signInWithCustomToken: () => YB,
          signInWithEmailAndPassword: () => FB,
          signInWithEmailLink: () => zB,
          signInWithPhoneNumber: () => Ax,
          signInWithPopup: () => RV,
          signInWithRedirect: () => wV,
          signOut: () => Zx,
          unlink: () => fB,
          updateCurrentUser: () => vx,
          updateEmail: () => GB,
          updatePassword: () => yB,
          updatePhoneNumber: () => hV,
          updateProfile: () => eB,
          useDeviceLanguage: () => Ox,
          verifyBeforeUpdateEmail: () => jB,
          verifyPasswordResetCode: () => NB
        });
        var xh = Bh(44351),
          Vh = Bh(44341);

        function kh(hh, bh) {
          var Bh = {};
          for (var xh in hh) Object.prototype.hasOwnProperty.call(hh, xh) && bh.indexOf(xh) < 0 && (Bh[xh] = hh[xh]);
          if (null != hh && "function" === typeof Object.getOwnPropertySymbols) {
            var Vh = 0;
            for (xh = Object.getOwnPropertySymbols(hh); Vh < xh.length; Vh++) bh.indexOf(xh[Vh]) < 0 && Object.prototype.propertyIsEnumerable.call(hh, xh[Vh]) && (Bh[xh[Vh]] = hh[xh[Vh]])
          }
          return Bh
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Oh = Bh(44359),
          vh = Bh(44348);
        const Zh = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Rh = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          nh = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          oh = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          Wh = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Th() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Hh = function() {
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
          th = Th,
          fh = new xh.e("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          Xh = {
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
          Kh = new Oh.f("@firebase/auth");

        function mh(hh) {
          if (Kh.logLevel <= Oh.d.ERROR) {
            for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
            Kh.error(`Auth (${Vh.h}): ${hh}`, ...Bh)
          }
        }

        function wh(hh) {
          for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
          throw Yh(hh, ...Bh)
        }

        function lh(hh) {
          for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
          return Yh(hh, ...Bh)
        }

        function Ch(hh, bh, Bh) {
          const Vh = Object.assign(Object.assign({}, th()), {
            [bh]: Bh
          });
          return new xh.e("auth", "Firebase", Vh).create(bh, {
            appName: hh.name
          })
        }

        function ih(hh, bh, Bh) {
          if (!(bh instanceof Bh)) throw Bh.name !== bh.constructor.name && wh(hh, "argument-error"), Ch(hh, "argument-error", `Type of ${bh.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Yh(hh) {
          for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
          if ("string" !== typeof hh) {
            const bh = Bh[0],
              xh = [...Bh.slice(1)];
            return xh[0] && (xh[0].appName = hh.name), hh._errorFactory.create(bh, ...xh)
          }
          return fh.create(hh, ...Bh)
        }

        function Qh(hh, bh) {
          if (!hh) {
            for (var Bh = arguments.length, xh = new Array(Bh > 2 ? Bh - 2 : 0), Vh = 2; Vh < Bh; Vh++) xh[Vh - 2] = arguments[Vh];
            throw Yh(bh, ...xh)
          }
        }

        function Lh(hh) {
          const bh = "INTERNAL ASSERTION FAILED: " + hh;
          throw mh(bh), new Error(bh)
        }

        function ph(hh, bh) {
          hh || Lh(bh)
        }

        function dh() {
          var hh;
          return "undefined" !== typeof self && (null === (hh = self.location) || void 0 === hh ? void 0 : hh.href) || ""
        }

        function Ih() {
          return "http:" === Jh() || "https:" === Jh()
        }

        function Jh() {
          var hh;
          return "undefined" !== typeof self && (null === (hh = self.location) || void 0 === hh ? void 0 : hh.protocol) || null
        }
        class Sh {
          constructor(hh, bh) {
            this.shortDelay = hh, this.longDelay = bh, ph(bh > hh, "Short delay should be less than long delay!"), this.isMobile = (0, xh.db)() || (0, xh.eb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Ih() || (0, xh.T)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function ah(hh, bh) {
          ph(hh.emulator, "Emulator should always be set here");
          const {
            url: Bh
          } = hh.emulator;
          return bh ? `${Bh}${bh.startsWith("/")?bh.slice(1):bh}` : Bh
        }
        class Nh {
          static initialize(hh, bh, Bh) {
            this.fetchImpl = hh, bh && (this.headersImpl = bh), Bh && (this.responseImpl = Bh)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Lh("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Lh("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Lh("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const gh = {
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
          Fh = new Sh(3e4, 6e4);

        function sh(hh, bh) {
          return hh.tenantId && !bh.tenantId ? Object.assign(Object.assign({}, bh), {
            tenantId: hh.tenantId
          }) : bh
        }
        async function qh(hh, bh, Bh, Vh) {
          return zh(hh, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let kh = {},
              Oh = {};
            Vh && ("GET" === bh ? Oh = Vh : kh = {
              body: JSON.stringify(Vh)
            });
            const vh = (0, xh.lb)(Object.assign({
                key: hh.config.apiKey
              }, Oh)).slice(1),
              Zh = await hh._getAdditionalHeaders();
            return Zh["Content-Type"] = "application/json", hh.languageCode && (Zh["X-Firebase-Locale"] = hh.languageCode), Nh.fetch()(Dh(hh, hh.config.apiHost, Bh, vh), Object.assign({
              method: bh,
              headers: Zh,
              referrerPolicy: "no-referrer"
            }, kh))
          }))
        }
        async function zh(hh, bh, Bh) {
          hh._canInitEmulator = !1;
          const Vh = Object.assign(Object.assign({}, gh), bh);
          try {
            const bh = new jh(hh),
              xh = await Promise.race([Bh(), bh.promise]);
            bh.clearNetworkTimeout();
            const kh = await xh.json();
            if ("needConfirmation" in kh) throw eh(hh, "account-exists-with-different-credential", kh);
            if (xh.ok && !("errorMessage" in kh)) return kh;
            {
              const bh = xh.ok ? kh.errorMessage : kh.error.message,
                [Bh, Oh] = bh.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Bh) throw eh(hh, "credential-already-in-use", kh);
              if ("EMAIL_EXISTS" === Bh) throw eh(hh, "email-already-in-use", kh);
              if ("USER_DISABLED" === Bh) throw eh(hh, "user-disabled", kh);
              const vh = Vh[Bh] || Bh.toLowerCase().replace(/[_\s]+/g, "-");
              if (Oh) throw Ch(hh, vh, Oh);
              wh(hh, vh)
            }
          } catch (kh) {
            if (kh instanceof xh.i) throw kh;
            wh(hh, "network-request-failed", {
              message: String(kh)
            })
          }
        }
        async function ch(hh, bh, Bh, xh) {
          let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const kh = await qh(hh, bh, Bh, xh, Vh);
          return "mfaPendingCredential" in kh && wh(hh, "multi-factor-auth-required", {
            _serverResponse: kh
          }), kh
        }

        function Dh(hh, bh, Bh, xh) {
          const Vh = `${bh}${Bh}?${xh}`;
          return hh.config.emulator ? ah(hh.config, Vh) : `${hh.config.apiScheme}://${Vh}`
        }
        class jh {
          constructor(hh) {
            this.auth = hh, this.timer = null, this.promise = new Promise(((hh, bh) => {
              this.timer = setTimeout((() => bh(lh(this.auth, "network-request-failed"))), Fh.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function eh(hh, bh, Bh) {
          const xh = {
            appName: hh.name
          };
          Bh.email && (xh.email = Bh.email), Bh.phoneNumber && (xh.phoneNumber = Bh.phoneNumber);
          const Vh = lh(hh, bh, xh);
          return Vh.customData._tokenResponse = Bh, Vh
        }

        function Gh(hh) {
          if (hh) try {
            const bh = new Date(Number(hh));
            if (!isNaN(bh.getTime())) return bh.toUTCString()
          } catch (bh) {}
        }

        function yh(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, xh.P)(hh).getIdToken(bh)
        }
        async function Ph(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Bh = (0, xh.P)(hh),
            Vh = await Bh.getIdToken(bh),
            kh = Uh(Vh);
          Qh(kh && kh.exp && kh.auth_time && kh.iat, Bh.auth, "internal-error");
          const Oh = "object" === typeof kh.firebase ? kh.firebase : void 0,
            vh = null === Oh || void 0 === Oh ? void 0 : Oh.sign_in_provider;
          return {
            claims: kh,
            token: Vh,
            authTime: Gh(rh(kh.auth_time)),
            issuedAtTime: Gh(rh(kh.iat)),
            expirationTime: Gh(rh(kh.exp)),
            signInProvider: vh || null,
            signInSecondFactor: (null === Oh || void 0 === Oh ? void 0 : Oh.sign_in_second_factor) || null
          }
        }

        function rh(hh) {
          return 1e3 * Number(hh)
        }

        function Uh(hh) {
          const [bh, Bh, Vh] = hh.split(".");
          if (void 0 === bh || void 0 === Bh || void 0 === Vh) return mh("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const hh = (0, xh.q)(Bh);
            return hh ? JSON.parse(hh) : (mh("Failed to decode base64 JWT payload"), null)
          } catch (kh) {
            return mh("Caught error parsing JWT payload as JSON", null === kh || void 0 === kh ? void 0 : kh.toString()), null
          }
        }
        async function Ah(hh, bh) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return bh;
          try {
            return await bh
          } catch (Bh) {
            throw Bh instanceof xh.i && function(hh) {
              let {
                code: bh
              } = hh;
              return "auth/user-disabled" === bh || "auth/user-token-expired" === bh
            }(Bh) && hh.auth.currentUser === hh && await hh.auth.signOut(), Bh
          }
        }
        class Mh {
          constructor(hh) {
            this.user = hh, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(hh) {
            var bh;
            if (hh) {
              const hh = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), hh
            } {
              this.errorBackoff = 3e4;
              const hh = (null !== (bh = this.user.stsTokenManager.expirationTime) && void 0 !== bh ? bh : 0) - Date.now() - 3e5;
              return Math.max(0, hh)
            }
          }
          schedule() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const bh = this.getInterval(hh);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), bh)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (hh) {
              return void("auth/network-request-failed" === (null === hh || void 0 === hh ? void 0 : hh.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class Eh {
          constructor(hh, bh) {
            this.createdAt = hh, this.lastLoginAt = bh, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Gh(this.lastLoginAt), this.creationTime = Gh(this.createdAt)
          }
          _copy(hh) {
            this.createdAt = hh.createdAt, this.lastLoginAt = hh.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function uh(hh) {
          var bh;
          const Bh = hh.auth,
            xh = await hh.getIdToken(),
            Vh = await Ah(hh, async function(hh, bh) {
              return qh(hh, "POST", "/v1/accounts:lookup", bh)
            }(Bh, {
              idToken: xh
            }));
          Qh(null === Vh || void 0 === Vh ? void 0 : Vh.users.length, Bh, "internal-error");
          const Oh = Vh.users[0];
          hh._notifyReloadListener(Oh);
          const vh = (null === (bh = Oh.providerUserInfo) || void 0 === bh ? void 0 : bh.length) ? Oh.providerUserInfo.map((hh => {
            var {
              providerId: bh
            } = hh, Bh = kh(hh, ["providerId"]);
            return {
              providerId: bh,
              uid: Bh.rawId || "",
              displayName: Bh.displayName || null,
              email: Bh.email || null,
              phoneNumber: Bh.phoneNumber || null,
              photoURL: Bh.photoUrl || null
            }
          })) : [];
          const Zh = (Rh = hh.providerData, nh = vh, [...Rh.filter((hh => !nh.some((bh => bh.providerId === hh.providerId)))), ...nh]);
          var Rh, nh;
          const oh = hh.isAnonymous,
            Wh = !(hh.email && Oh.passwordHash) && !(null === Zh || void 0 === Zh ? void 0 : Zh.length),
            Th = !!oh && Wh,
            Hh = {
              uid: Oh.localId,
              displayName: Oh.displayName || null,
              photoURL: Oh.photoUrl || null,
              email: Oh.email || null,
              emailVerified: Oh.emailVerified || !1,
              phoneNumber: Oh.phoneNumber || null,
              tenantId: Oh.tenantId || null,
              providerData: Zh,
              metadata: new Eh(Oh.createdAt, Oh.lastLoginAt),
              isAnonymous: Th
            };
          Object.assign(hh, Hh)
        }
        async function hb(hh) {
          const bh = (0, xh.P)(hh);
          await uh(bh), await bh.auth._persistUserIfCurrent(bh), bh.auth._notifyListenersIfCurrent(bh)
        }
        class bb {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(hh) {
            Qh(hh.idToken, "internal-error"), Qh("undefined" !== typeof hh.idToken, "internal-error"), Qh("undefined" !== typeof hh.refreshToken, "internal-error");
            const bh = "expiresIn" in hh && "undefined" !== typeof hh.expiresIn ? Number(hh.expiresIn) : function(hh) {
              const bh = Uh(hh);
              return Qh(bh, "internal-error"), Qh("undefined" !== typeof bh.exp, "internal-error"), Qh("undefined" !== typeof bh.iat, "internal-error"), Number(bh.exp) - Number(bh.iat)
            }(hh.idToken);
            this.updateTokensAndExpiration(hh.idToken, hh.refreshToken, bh)
          }
          async getToken(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return Qh(!this.accessToken || this.refreshToken, hh, "user-token-expired"), bh || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(hh, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(hh, bh) {
            const {
              accessToken: Bh,
              refreshToken: Vh,
              expiresIn: kh
            } = await async function(hh, bh) {
              const Bh = await zh(hh, {}, (async () => {
                const Bh = (0, xh.lb)({
                    grant_type: "refresh_token",
                    refresh_token: bh
                  }).slice(1),
                  {
                    tokenApiHost: Vh,
                    apiKey: kh
                  } = hh.config,
                  Oh = Dh(hh, Vh, "/v1/token", `key=${kh}`),
                  vh = await hh._getAdditionalHeaders();
                return vh["Content-Type"] = "application/x-www-form-urlencoded", Nh.fetch()(Oh, {
                  method: "POST",
                  headers: vh,
                  body: Bh
                })
              }));
              return {
                accessToken: Bh.access_token,
                expiresIn: Bh.expires_in,
                refreshToken: Bh.refresh_token
              }
            }(hh, bh);
            this.updateTokensAndExpiration(Bh, Vh, Number(kh))
          }
          updateTokensAndExpiration(hh, bh, Bh) {
            this.refreshToken = bh || null, this.accessToken = hh || null, this.expirationTime = Date.now() + 1e3 * Bh
          }
          static fromJSON(hh, bh) {
            const {
              refreshToken: Bh,
              accessToken: xh,
              expirationTime: Vh
            } = bh, kh = new bb;
            return Bh && (Qh("string" === typeof Bh, "internal-error", {
              appName: hh
            }), kh.refreshToken = Bh), xh && (Qh("string" === typeof xh, "internal-error", {
              appName: hh
            }), kh.accessToken = xh), Vh && (Qh("number" === typeof Vh, "internal-error", {
              appName: hh
            }), kh.expirationTime = Vh), kh
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(hh) {
            this.accessToken = hh.accessToken, this.refreshToken = hh.refreshToken, this.expirationTime = hh.expirationTime
          }
          _clone() {
            return Object.assign(new bb, this.toJSON())
          }
          _performRefresh() {
            return Lh("not implemented")
          }
        }

        function Bb(hh, bh) {
          Qh("string" === typeof hh || "undefined" === typeof hh, "internal-error", {
            appName: bh
          })
        }
        class xb {
          constructor(hh) {
            var {
              uid: bh,
              auth: Bh,
              stsTokenManager: xh
            } = hh, Vh = kh(hh, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Mh(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = bh, this.auth = Bh, this.stsTokenManager = xh, this.accessToken = xh.accessToken, this.displayName = Vh.displayName || null, this.email = Vh.email || null, this.emailVerified = Vh.emailVerified || !1, this.phoneNumber = Vh.phoneNumber || null, this.photoURL = Vh.photoURL || null, this.isAnonymous = Vh.isAnonymous || !1, this.tenantId = Vh.tenantId || null, this.providerData = Vh.providerData ? [...Vh.providerData] : [], this.metadata = new Eh(Vh.createdAt || void 0, Vh.lastLoginAt || void 0)
          }
          async getIdToken(hh) {
            const bh = await Ah(this, this.stsTokenManager.getToken(this.auth, hh));
            return Qh(bh, this.auth, "internal-error"), this.accessToken !== bh && (this.accessToken = bh, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), bh
          }
          getIdTokenResult(hh) {
            return Ph(this, hh)
          }
          reload() {
            return hb(this)
          }
          _assign(hh) {
            this !== hh && (Qh(this.uid === hh.uid, this.auth, "internal-error"), this.displayName = hh.displayName, this.photoURL = hh.photoURL, this.email = hh.email, this.emailVerified = hh.emailVerified, this.phoneNumber = hh.phoneNumber, this.isAnonymous = hh.isAnonymous, this.tenantId = hh.tenantId, this.providerData = hh.providerData.map((hh => Object.assign({}, hh))), this.metadata._copy(hh.metadata), this.stsTokenManager._assign(hh.stsTokenManager))
          }
          _clone(hh) {
            const bh = new xb(Object.assign(Object.assign({}, this), {
              auth: hh,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return bh.metadata._copy(this.metadata), bh
          }
          _onReload(hh) {
            Qh(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = hh, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(hh) {
            this.reloadListener ? this.reloadListener(hh) : this.reloadUserInfo = hh
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Bh = !1;
            hh.idToken && hh.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(hh), Bh = !0), bh && await uh(this), await this.auth._persistUserIfCurrent(this), Bh && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const hh = await this.getIdToken();
            return await Ah(this, async function(hh, bh) {
              return qh(hh, "POST", "/v1/accounts:delete", bh)
            }(this.auth, {
              idToken: hh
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
              providerData: this.providerData.map((hh => Object.assign({}, hh))),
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
          static _fromJSON(hh, bh) {
            var Bh, xh, Vh, kh, Oh, vh, Zh, Rh;
            const nh = null !== (Bh = bh.displayName) && void 0 !== Bh ? Bh : void 0,
              oh = null !== (xh = bh.email) && void 0 !== xh ? xh : void 0,
              Wh = null !== (Vh = bh.phoneNumber) && void 0 !== Vh ? Vh : void 0,
              Th = null !== (kh = bh.photoURL) && void 0 !== kh ? kh : void 0,
              Hh = null !== (Oh = bh.tenantId) && void 0 !== Oh ? Oh : void 0,
              th = null !== (vh = bh._redirectEventId) && void 0 !== vh ? vh : void 0,
              fh = null !== (Zh = bh.createdAt) && void 0 !== Zh ? Zh : void 0,
              Xh = null !== (Rh = bh.lastLoginAt) && void 0 !== Rh ? Rh : void 0,
              {
                uid: Kh,
                emailVerified: mh,
                isAnonymous: wh,
                providerData: lh,
                stsTokenManager: Ch
              } = bh;
            Qh(Kh && Ch, hh, "internal-error");
            const ih = bb.fromJSON(this.name, Ch);
            Qh("string" === typeof Kh, hh, "internal-error"), Bb(nh, hh.name), Bb(oh, hh.name), Qh("boolean" === typeof mh, hh, "internal-error"), Qh("boolean" === typeof wh, hh, "internal-error"), Bb(Wh, hh.name), Bb(Th, hh.name), Bb(Hh, hh.name), Bb(th, hh.name), Bb(fh, hh.name), Bb(Xh, hh.name);
            const Yh = new xb({
              uid: Kh,
              auth: hh,
              email: oh,
              emailVerified: mh,
              displayName: nh,
              isAnonymous: wh,
              photoURL: Th,
              phoneNumber: Wh,
              tenantId: Hh,
              stsTokenManager: ih,
              createdAt: fh,
              lastLoginAt: Xh
            });
            return lh && Array.isArray(lh) && (Yh.providerData = lh.map((hh => Object.assign({}, hh)))), th && (Yh._redirectEventId = th), Yh
          }
          static async _fromIdTokenResponse(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const xh = new bb;
            xh.updateFromServerResponse(bh);
            const Vh = new xb({
              uid: bh.localId,
              auth: hh,
              stsTokenManager: xh,
              isAnonymous: Bh
            });
            return await uh(Vh), Vh
          }
        }
        const Vb = new Map;

        function kb(hh) {
          ph(hh instanceof Function, "Expected a class definition");
          let bh = Vb.get(hh);
          return bh ? (ph(bh instanceof hh, "Instance stored in cache mismatched with class"), bh) : (bh = new hh, Vb.set(hh, bh), bh)
        }
        class Ob {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(hh, bh) {
            this.storage[hh] = bh
          }
          async _get(hh) {
            const bh = this.storage[hh];
            return void 0 === bh ? null : bh
          }
          async _remove(hh) {
            delete this.storage[hh]
          }
          _addListener(hh, bh) {}
          _removeListener(hh, bh) {}
        }
        Ob.type = "NONE";
        const vb = Ob;

        function Zb(hh, bh, Bh) {
          return `firebase:${hh}:${bh}:${Bh}`
        }
        class Rb {
          constructor(hh, bh, Bh) {
            this.persistence = hh, this.auth = bh, this.userKey = Bh;
            const {
              config: xh,
              name: Vh
            } = this.auth;
            this.fullUserKey = Zb(this.userKey, xh.apiKey, Vh), this.fullPersistenceKey = Zb("persistence", xh.apiKey, Vh), this.boundEventHandler = bh._onStorageEvent.bind(bh), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(hh) {
            return this.persistence._set(this.fullUserKey, hh.toJSON())
          }
          async getCurrentUser() {
            const hh = await this.persistence._get(this.fullUserKey);
            return hh ? xb._fromJSON(this.auth, hh) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(hh) {
            if (this.persistence === hh) return;
            const bh = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = hh, bh ? this.setCurrentUser(bh) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!bh.length) return new Rb(kb(vb), hh, Bh);
            const xh = (await Promise.all(bh.map((async hh => {
              if (await hh._isAvailable()) return hh
            })))).filter((hh => hh));
            let Vh = xh[0] || kb(vb);
            const kh = Zb(Bh, hh.config.apiKey, hh.name);
            let Oh = null;
            for (const Rh of bh) try {
              const bh = await Rh._get(kh);
              if (bh) {
                const Bh = xb._fromJSON(hh, bh);
                Rh !== Vh && (Oh = Bh), Vh = Rh;
                break
              }
            } catch (Zh) {}
            const vh = xh.filter((hh => hh._shouldAllowMigration));
            return Vh._shouldAllowMigration && vh.length ? (Vh = vh[0], Oh && await Vh._set(kh, Oh.toJSON()), await Promise.all(bh.map((async hh => {
              if (hh !== Vh) try {
                await hh._remove(kh)
              } catch (Zh) {}
            }))), new Rb(Vh, hh, Bh)) : new Rb(Vh, hh, Bh)
          }
        }

        function nb(hh) {
          const bh = hh.toLowerCase();
          if (bh.includes("opera/") || bh.includes("opr/") || bh.includes("opios/")) return "Opera";
          if (Hb(bh)) return "IEMobile";
          if (bh.includes("msie") || bh.includes("trident/")) return "IE";
          if (bh.includes("edge/")) return "Edge";
          if (ob(bh)) return "Firefox";
          if (bh.includes("silk/")) return "Silk";
          if (fb(bh)) return "Blackberry";
          if (Xb(bh)) return "Webos";
          if (Wb(bh)) return "Safari";
          if ((bh.includes("chrome/") || Tb(bh)) && !bh.includes("edge/")) return "Chrome";
          if (tb(bh)) return "Android";
          {
            const bh = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Bh = hh.match(bh);
            if (2 === (null === Bh || void 0 === Bh ? void 0 : Bh.length)) return Bh[1]
          }
          return "Other"
        }

        function ob() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.R)();
          return /firefox\//i.test(hh)
        }

        function Wb() {
          const hh = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.R)()).toLowerCase();
          return hh.includes("safari/") && !hh.includes("chrome/") && !hh.includes("crios/") && !hh.includes("android")
        }

        function Tb() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.R)();
          return /crios\//i.test(hh)
        }

        function Hb() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.R)();
          return /iemobile/i.test(hh)
        }

        function tb() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.R)();
          return /android/i.test(hh)
        }

        function fb() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.R)();
          return /blackberry/i.test(hh)
        }

        function Xb() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.R)();
          return /webos/i.test(hh)
        }

        function Kb() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.R)();
          return /iphone|ipad|ipod/i.test(hh) || /macintosh/i.test(hh) && /mobile/i.test(hh)
        }

        function mb() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.R)();
          return Kb(hh) || tb(hh) || Xb(hh) || fb(hh) || /windows phone/i.test(hh) || Hb(hh)
        }

        function wb(hh) {
          let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (hh) {
            case "Browser":
              bh = nb((0, xh.R)());
              break;
            case "Worker":
              bh = `${nb((0,xh.R)())}-${hh}`;
              break;
            default:
              bh = hh
          }
          const kh = Bh.length ? Bh.join(",") : "FirebaseCore-web";
          return `${bh}/JsCore/${Vh.h}/${kh}`
        }
        async function lb(hh, bh) {
          return qh(hh, "GET", "/v2/recaptchaConfig", sh(hh, bh))
        }

        function Cb(hh) {
          return void 0 !== hh && void 0 !== hh.getResponse
        }

        function ib(hh) {
          return void 0 !== hh && void 0 !== hh.enterprise
        }
        class Yb {
          constructor(hh) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === hh.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = hh.recaptchaKey.split("/")[3], this.emailPasswordEnabled = hh.recaptchaEnforcementState.some((hh => "EMAIL_PASSWORD_PROVIDER" === hh.provider && "OFF" !== hh.enforcementState))
          }
        }

        function Qb(hh) {
          return new Promise(((bh, Bh) => {
            const xh = document.createElement("script");
            xh.setAttribute("src", hh), xh.onload = bh, xh.onerror = hh => {
                const bh = lh("internal-error");
                bh.customData = hh, Bh(bh)
              }, xh.type = "text/javascript", xh.charset = "UTF-8",
              function() {
                var hh, bh;
                return null !== (bh = null === (hh = document.getElementsByTagName("head")) || void 0 === hh ? void 0 : hh[0]) && void 0 !== bh ? bh : document
              }().appendChild(xh)
          }))
        }

        function Lb(hh) {
          return `__${hh}${Math.floor(1e6*Math.random())}`
        }
        class pb {
          constructor(hh) {
            this.type = "recaptcha-enterprise", this.auth = Sb(hh)
          }
          async verify() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Bh(bh, Bh, xh) {
              const Vh = window.grecaptcha;
              ib(Vh) ? Vh.enterprise.ready((() => {
                Vh.enterprise.execute(bh, {
                  action: hh
                }).then((hh => {
                  Bh(hh)
                })).catch((() => {
                  Bh("NO_RECAPTCHA")
                }))
              })) : xh(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((hh, xh) => {
              (async function(hh) {
                if (!bh) {
                  if (null == hh.tenantId && null != hh._agentRecaptchaConfig) return hh._agentRecaptchaConfig.siteKey;
                  if (null != hh.tenantId && void 0 !== hh._tenantRecaptchaConfigs[hh.tenantId]) return hh._tenantRecaptchaConfigs[hh.tenantId].siteKey
                }
                return new Promise((async (bh, Bh) => {
                  lb(hh, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((xh => {
                    if (void 0 !== xh.recaptchaKey) {
                      const Bh = new Yb(xh);
                      return null == hh.tenantId ? hh._agentRecaptchaConfig = Bh : hh._tenantRecaptchaConfigs[hh.tenantId] = Bh, bh(Bh.siteKey)
                    }
                    Bh(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((hh => {
                    Bh(hh)
                  }))
                }))
              })(this.auth).then((Vh => {
                if (!bh && ib(window.grecaptcha)) Bh(Vh, hh, xh);
                else {
                  if ("undefined" === typeof window) return void xh(new Error("RecaptchaVerifier is only supported in browser"));
                  Qb("https://www.google.com/recaptcha/enterprise.js?render=" + Vh).then((() => {
                    Bh(Vh, hh, xh)
                  })).catch((hh => {
                    xh(hh)
                  }))
                }
              })).catch((hh => {
                xh(hh)
              }))
            }))
          }
        }
        async function db(hh, bh, Bh) {
          let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Vh = new pb(hh);
          let kh;
          try {
            kh = await Vh.verify(Bh)
          } catch (vh) {
            kh = await Vh.verify(Bh, !0)
          }
          const Oh = Object.assign({}, bh);
          return xh ? Object.assign(Oh, {
            captchaResp: kh
          }) : Object.assign(Oh, {
            captchaResponse: kh
          }), Object.assign(Oh, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Oh, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Oh
        }
        class Ib {
          constructor(hh) {
            this.auth = hh, this.queue = []
          }
          pushCallback(hh, bh) {
            const Bh = bh => new Promise(((Bh, xh) => {
              try {
                Bh(hh(bh))
              } catch (Vh) {
                xh(Vh)
              }
            }));
            Bh.onAbort = bh, this.queue.push(Bh);
            const xh = this.queue.length - 1;
            return () => {
              this.queue[xh] = () => Promise.resolve()
            }
          }
          async runMiddleware(hh) {
            if (this.auth.currentUser === hh) return;
            const bh = [];
            try {
              for (const Bh of this.queue) await Bh(hh), Bh.onAbort && bh.push(Bh.onAbort)
            } catch (Bh) {
              bh.reverse();
              for (const hh of bh) try {
                hh()
              } catch (xh) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Bh || void 0 === Bh ? void 0 : Bh.message
              })
            }
          }
        }
        class Jb {
          constructor(hh, bh, Bh, xh) {
            this.app = hh, this.heartbeatServiceProvider = bh, this.appCheckServiceProvider = Bh, this.config = xh, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new ab(this), this.idTokenSubscription = new ab(this), this.beforeStateQueue = new Ib(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = fh, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = hh.name, this.clientVersion = xh.sdkClientVersion
          }
          _initializeWithPersistence(hh, bh) {
            return bh && (this._popupRedirectResolver = kb(bh)), this._initializationPromise = this.queue((async () => {
              var Bh, xh;
              if (!this._deleted && (this.persistenceManager = await Rb.create(this, hh), !this._deleted)) {
                if (null === (Bh = this._popupRedirectResolver) || void 0 === Bh ? void 0 : Bh._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Vh) {}
                await this.initializeCurrentUser(bh), this.lastNotifiedUid = (null === (xh = this.currentUser) || void 0 === xh ? void 0 : xh.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const hh = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || hh ? this.currentUser && hh && this.currentUser.uid === hh.uid ? (this._currentUser._assign(hh), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(hh, !0) : void 0
          }
          async initializeCurrentUser(hh) {
            var bh;
            const Bh = await this.assertedPersistence.getCurrentUser();
            let xh = Bh,
              Vh = !1;
            if (hh && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Bh = null === (bh = this.redirectUser) || void 0 === bh ? void 0 : bh._redirectEventId,
                kh = null === xh || void 0 === xh ? void 0 : xh._redirectEventId,
                Oh = await this.tryRedirectSignIn(hh);
              Bh && Bh !== kh || !(null === Oh || void 0 === Oh ? void 0 : Oh.user) || (xh = Oh.user, Vh = !0)
            }
            if (!xh) return this.directlySetCurrentUser(null);
            if (!xh._redirectEventId) {
              if (Vh) try {
                await this.beforeStateQueue.runMiddleware(xh)
              } catch (kh) {
                xh = Bh, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(kh)))
              }
              return xh ? this.reloadAndSetCurrentUserOrClear(xh) : this.directlySetCurrentUser(null)
            }
            return Qh(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === xh._redirectEventId ? this.directlySetCurrentUser(xh) : this.reloadAndSetCurrentUserOrClear(xh)
          }
          async tryRedirectSignIn(hh) {
            let bh = null;
            try {
              bh = await this._popupRedirectResolver._completeRedirectFn(this, hh, !0)
            } catch (Bh) {
              await this._setRedirectUser(null)
            }
            return bh
          }
          async reloadAndSetCurrentUserOrClear(hh) {
            try {
              await uh(hh)
            } catch (bh) {
              if ("auth/network-request-failed" !== (null === bh || void 0 === bh ? void 0 : bh.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(hh)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const hh = navigator;
              return hh.languages && hh.languages[0] || hh.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(hh) {
            const bh = hh ? (0, xh.P)(hh) : null;
            return bh && Qh(bh.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(bh && bh._clone(this))
          }
          async _updateCurrentUser(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return hh && Qh(this.tenantId === hh.tenantId, this, "tenant-id-mismatch"), bh || await this.beforeStateQueue.runMiddleware(hh), this.queue((async () => {
              await this.directlySetCurrentUser(hh), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(hh) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(kb(hh))
            }))
          }
          async initializeRecaptchaConfig() {
            const hh = await lb(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              bh = new Yb(hh);
            if (null == this.tenantId ? this._agentRecaptchaConfig = bh : this._tenantRecaptchaConfigs[this.tenantId] = bh, bh.emailPasswordEnabled) {
              new pb(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(hh) {
            this._errorFactory = new xh.e("auth", "Firebase", hh())
          }
          onAuthStateChanged(hh, bh, Bh) {
            return this.registerStateListener(this.authStateSubscription, hh, bh, Bh)
          }
          beforeAuthStateChanged(hh, bh) {
            return this.beforeStateQueue.pushCallback(hh, bh)
          }
          onIdTokenChanged(hh, bh, Bh) {
            return this.registerStateListener(this.idTokenSubscription, hh, bh, Bh)
          }
          toJSON() {
            var hh;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (hh = this._currentUser) || void 0 === hh ? void 0 : hh.toJSON()
            }
          }
          async _setRedirectUser(hh, bh) {
            const Bh = await this.getOrInitRedirectPersistenceManager(bh);
            return null === hh ? Bh.removeCurrentUser() : Bh.setCurrentUser(hh)
          }
          async getOrInitRedirectPersistenceManager(hh) {
            if (!this.redirectPersistenceManager) {
              const bh = hh && kb(hh) || this._popupRedirectResolver;
              Qh(bh, this, "argument-error"), this.redirectPersistenceManager = await Rb.create(this, [kb(bh._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(hh) {
            var bh, Bh;
            return this._isInitialized && await this.queue((async () => {})), (null === (bh = this._currentUser) || void 0 === bh ? void 0 : bh._redirectEventId) === hh ? this._currentUser : (null === (Bh = this.redirectUser) || void 0 === Bh ? void 0 : Bh._redirectEventId) === hh ? this.redirectUser : null
          }
          async _persistUserIfCurrent(hh) {
            if (hh === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(hh)))
          }
          _notifyListenersIfCurrent(hh) {
            hh === this.currentUser && this.notifyAuthListeners()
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
            var hh, bh;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Bh = null !== (bh = null === (hh = this.currentUser) || void 0 === hh ? void 0 : hh.uid) && void 0 !== bh ? bh : null;
            this.lastNotifiedUid !== Bh && (this.lastNotifiedUid = Bh, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(hh, bh, Bh, xh) {
            if (this._deleted) return () => {};
            const Vh = "function" === typeof bh ? bh : bh.next.bind(bh),
              kh = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return Qh(kh, this, "internal-error"), kh.then((() => Vh(this.currentUser))), "function" === typeof bh ? hh.addObserver(bh, Bh, xh) : hh.addObserver(bh)
          }
          async directlySetCurrentUser(hh) {
            this.currentUser && this.currentUser !== hh && this._currentUser._stopProactiveRefresh(), hh && this.isProactiveRefreshEnabled && hh._startProactiveRefresh(), this.currentUser = hh, hh ? await this.assertedPersistence.setCurrentUser(hh) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(hh) {
            return this.operations = this.operations.then(hh, hh), this.operations
          }
          get assertedPersistence() {
            return Qh(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(hh) {
            hh && !this.frameworks.includes(hh) && (this.frameworks.push(hh), this.frameworks.sort(), this.clientVersion = wb(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var hh;
            const bh = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (bh["X-Firebase-gmpid"] = this.app.options.appId);
            const Bh = await (null === (hh = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === hh ? void 0 : hh.getHeartbeatsHeader());
            Bh && (bh["X-Firebase-Client"] = Bh);
            const xh = await this._getAppCheckToken();
            return xh && (bh["X-Firebase-AppCheck"] = xh), bh
          }
          async _getAppCheckToken() {
            var hh;
            const bh = await (null === (hh = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === hh ? void 0 : hh.getToken());
            return (null === bh || void 0 === bh ? void 0 : bh.error) && function(hh) {
              if (Kh.logLevel <= Oh.d.WARN) {
                for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
                Kh.warn(`Auth (${Vh.h}): ${hh}`, ...Bh)
              }
            }(`Error while retrieving App Check token: ${bh.error}`), null === bh || void 0 === bh ? void 0 : bh.token
          }
        }

        function Sb(hh) {
          return (0, xh.P)(hh)
        }
        class ab {
          constructor(hh) {
            this.auth = hh, this.observer = null, this.addObserver = (0, xh.A)((hh => this.observer = hh))
          }
          get next() {
            return Qh(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function Nb(hh, bh) {
          const Bh = (0, Vh.D)(hh, "auth");
          if (Bh.isInitialized()) {
            const hh = Bh.getImmediate(),
              Vh = Bh.getOptions();
            if ((0, xh.D)(Vh, null !== bh && void 0 !== bh ? bh : {})) return hh;
            wh(hh, "already-initialized")
          }
          return Bh.initialize({
            options: bh
          })
        }

        function gb(hh, bh, Bh) {
          const xh = Sb(hh);
          Qh(xh._canInitEmulator, xh, "emulator-config-failed"), Qh(/^https?:\/\//.test(bh), xh, "invalid-emulator-scheme");
          const Vh = !!(null === Bh || void 0 === Bh ? void 0 : Bh.disableWarnings),
            kh = Fb(bh),
            {
              host: Oh,
              port: vh
            } = function(hh) {
              const bh = Fb(hh),
                Bh = /(\/\/)?([^?#/]+)/.exec(hh.substr(bh.length));
              if (!Bh) return {
                host: "",
                port: null
              };
              const xh = Bh[2].split("@").pop() || "",
                Vh = /^(\[[^\]]+\])(:|$)/.exec(xh);
              if (Vh) {
                const hh = Vh[1];
                return {
                  host: hh,
                  port: sb(xh.substr(hh.length + 1))
                }
              } {
                const [hh, bh] = xh.split(":");
                return {
                  host: hh,
                  port: sb(bh)
                }
              }
            }(bh),
            Zh = null === vh ? "" : `:${vh}`;
          xh.config.emulator = {
            url: `${kh}//${Oh}${Zh}/`
          }, xh.settings.appVerificationDisabledForTesting = !0, xh.emulatorConfig = Object.freeze({
            host: Oh,
            port: vh,
            protocol: kh.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Vh
            })
          }), Vh || function() {
            function hh() {
              const hh = document.createElement("p"),
                bh = hh.style;
              hh.innerText = "Running in emulator mode. Do not use with production credentials.", bh.position = "fixed", bh.width = "100%", bh.backgroundColor = "#ffffff", bh.border = ".1em solid #000000", bh.color = "#b50000", bh.bottom = "0px", bh.left = "0px", bh.margin = "0px", bh.zIndex = "10000", bh.textAlign = "center", hh.classList.add("firebase-emulator-warning"), document.body.appendChild(hh)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", hh) : hh())
          }()
        }

        function Fb(hh) {
          const bh = hh.indexOf(":");
          return bh < 0 ? "" : hh.substr(0, bh + 1)
        }

        function sb(hh) {
          if (!hh) return null;
          const bh = Number(hh);
          return isNaN(bh) ? null : bh
        }
        class qb {
          constructor(hh, bh) {
            this.providerId = hh, this.signInMethod = bh
          }
          toJSON() {
            return Lh("not implemented")
          }
          _getIdTokenResponse(hh) {
            return Lh("not implemented")
          }
          _linkToIdToken(hh, bh) {
            return Lh("not implemented")
          }
          _getReauthenticationResolver(hh) {
            return Lh("not implemented")
          }
        }
        async function zb(hh, bh) {
          return qh(hh, "POST", "/v1/accounts:resetPassword", sh(hh, bh))
        }
        async function cb(hh, bh) {
          return qh(hh, "POST", "/v1/accounts:update", bh)
        }
        async function Db(hh, bh) {
          return ch(hh, "POST", "/v1/accounts:signInWithPassword", sh(hh, bh))
        }
        async function jb(hh, bh) {
          return qh(hh, "POST", "/v1/accounts:sendOobCode", sh(hh, bh))
        }
        async function eb(hh, bh) {
          return jb(hh, bh)
        }
        async function Gb(hh, bh) {
          return jb(hh, bh)
        }
        class yb extends qb {
          constructor(hh, bh, Bh) {
            let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Bh), this._email = hh, this._password = bh, this._tenantId = xh
          }
          static _fromEmailAndPassword(hh, bh) {
            return new yb(hh, bh, "password")
          }
          static _fromEmailAndCode(hh, bh) {
            return new yb(hh, bh, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(hh) {
            const bh = "string" === typeof hh ? JSON.parse(hh) : hh;
            if ((null === bh || void 0 === bh ? void 0 : bh.email) && (null === bh || void 0 === bh ? void 0 : bh.password)) {
              if ("password" === bh.signInMethod) return this._fromEmailAndPassword(bh.email, bh.password);
              if ("emailLink" === bh.signInMethod) return this._fromEmailAndCode(bh.email, bh.password, bh.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(hh) {
            var bh;
            switch (this.signInMethod) {
              case "password":
                const Bh = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (bh = hh._getRecaptchaConfig()) || void 0 === bh ? void 0 : bh.emailPasswordEnabled) {
                  const bh = await db(hh, Bh, "signInWithPassword");
                  return Db(hh, bh)
                }
                return Db(hh, Bh).catch((async bh => {
                  if ("auth/missing-recaptcha-token" === bh.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const bh = await db(hh, Bh, "signInWithPassword");
                    return Db(hh, bh)
                  }
                  return Promise.reject(bh)
                }));
              case "emailLink":
                return async function(hh, bh) {
                  return ch(hh, "POST", "/v1/accounts:signInWithEmailLink", sh(hh, bh))
                }(hh, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                wh(hh, "internal-error")
            }
          }
          async _linkToIdToken(hh, bh) {
            switch (this.signInMethod) {
              case "password":
                return cb(hh, {
                  idToken: bh,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(hh, bh) {
                  return ch(hh, "POST", "/v1/accounts:signInWithEmailLink", sh(hh, bh))
                }(hh, {
                  idToken: bh,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                wh(hh, "internal-error")
            }
          }
          _getReauthenticationResolver(hh) {
            return this._getIdTokenResponse(hh)
          }
        }
        async function Pb(hh, bh) {
          return ch(hh, "POST", "/v1/accounts:signInWithIdp", sh(hh, bh))
        }
        class rb extends qb {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(hh) {
            const bh = new rb(hh.providerId, hh.signInMethod);
            return hh.idToken || hh.accessToken ? (hh.idToken && (bh.idToken = hh.idToken), hh.accessToken && (bh.accessToken = hh.accessToken), hh.nonce && !hh.pendingToken && (bh.nonce = hh.nonce), hh.pendingToken && (bh.pendingToken = hh.pendingToken)) : hh.oauthToken && hh.oauthTokenSecret ? (bh.accessToken = hh.oauthToken, bh.secret = hh.oauthTokenSecret) : wh("argument-error"), bh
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
          static fromJSON(hh) {
            const bh = "string" === typeof hh ? JSON.parse(hh) : hh,
              {
                providerId: Bh,
                signInMethod: xh
              } = bh,
              Vh = kh(bh, ["providerId", "signInMethod"]);
            if (!Bh || !xh) return null;
            const Oh = new rb(Bh, xh);
            return Oh.idToken = Vh.idToken || void 0, Oh.accessToken = Vh.accessToken || void 0, Oh.secret = Vh.secret, Oh.nonce = Vh.nonce, Oh.pendingToken = Vh.pendingToken || null, Oh
          }
          _getIdTokenResponse(hh) {
            return Pb(hh, this.buildRequest())
          }
          _linkToIdToken(hh, bh) {
            const Bh = this.buildRequest();
            return Bh.idToken = bh, Pb(hh, Bh)
          }
          _getReauthenticationResolver(hh) {
            const bh = this.buildRequest();
            return bh.autoCreate = !1, Pb(hh, bh)
          }
          buildRequest() {
            const hh = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) hh.pendingToken = this.pendingToken;
            else {
              const bh = {};
              this.idToken && (bh.id_token = this.idToken), this.accessToken && (bh.access_token = this.accessToken), this.secret && (bh.oauth_token_secret = this.secret), bh.providerId = this.providerId, this.nonce && !this.pendingToken && (bh.nonce = this.nonce), hh.postBody = (0, xh.lb)(bh)
            }
            return hh
          }
        }
        const Ub = {
          USER_NOT_FOUND: "user-not-found"
        };
        class Ab extends qb {
          constructor(hh) {
            super("phone", "phone"), this.params = hh
          }
          static _fromVerification(hh, bh) {
            return new Ab({
              verificationId: hh,
              verificationCode: bh
            })
          }
          static _fromTokenResponse(hh, bh) {
            return new Ab({
              phoneNumber: hh,
              temporaryProof: bh
            })
          }
          _getIdTokenResponse(hh) {
            return async function(hh, bh) {
              return ch(hh, "POST", "/v1/accounts:signInWithPhoneNumber", sh(hh, bh))
            }(hh, this._makeVerificationRequest())
          }
          _linkToIdToken(hh, bh) {
            return async function(hh, bh) {
              const Bh = await ch(hh, "POST", "/v1/accounts:signInWithPhoneNumber", sh(hh, bh));
              if (Bh.temporaryProof) throw eh(hh, "account-exists-with-different-credential", Bh);
              return Bh
            }(hh, Object.assign({
              idToken: bh
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(hh) {
            return async function(hh, bh) {
              return ch(hh, "POST", "/v1/accounts:signInWithPhoneNumber", sh(hh, Object.assign(Object.assign({}, bh), {
                operation: "REAUTH"
              })), Ub)
            }(hh, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: hh,
              phoneNumber: bh,
              verificationId: Bh,
              verificationCode: xh
            } = this.params;
            return hh && bh ? {
              temporaryProof: hh,
              phoneNumber: bh
            } : {
              sessionInfo: Bh,
              code: xh
            }
          }
          toJSON() {
            const hh = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (hh.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (hh.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (hh.verificationCode = this.params.verificationCode), this.params.verificationId && (hh.verificationId = this.params.verificationId), hh
          }
          static fromJSON(hh) {
            "string" === typeof hh && (hh = JSON.parse(hh));
            const {
              verificationId: bh,
              verificationCode: Bh,
              phoneNumber: xh,
              temporaryProof: Vh
            } = hh;
            return Bh || bh || xh || Vh ? new Ab({
              verificationId: bh,
              verificationCode: Bh,
              phoneNumber: xh,
              temporaryProof: Vh
            }) : null
          }
        }
        class Mb {
          constructor(hh) {
            var bh, Bh, Vh, kh, Oh, vh;
            const Zh = (0, xh.hb)((0, xh.F)(hh)),
              Rh = null !== (bh = Zh.apiKey) && void 0 !== bh ? bh : null,
              nh = null !== (Bh = Zh.oobCode) && void 0 !== Bh ? Bh : null,
              oh = function(hh) {
                switch (hh) {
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
              }(null !== (Vh = Zh.mode) && void 0 !== Vh ? Vh : null);
            Qh(Rh && nh && oh, "argument-error"), this.apiKey = Rh, this.operation = oh, this.code = nh, this.continueUrl = null !== (kh = Zh.continueUrl) && void 0 !== kh ? kh : null, this.languageCode = null !== (Oh = Zh.languageCode) && void 0 !== Oh ? Oh : null, this.tenantId = null !== (vh = Zh.tenantId) && void 0 !== vh ? vh : null
          }
          static parseLink(hh) {
            const bh = function(hh) {
              const bh = (0, xh.hb)((0, xh.F)(hh)).link,
                Bh = bh ? (0, xh.hb)((0, xh.F)(bh)).deep_link_id : null,
                Vh = (0, xh.hb)((0, xh.F)(hh)).deep_link_id;
              return (Vh ? (0, xh.hb)((0, xh.F)(Vh)).link : null) || Vh || Bh || bh || hh
            }(hh);
            try {
              return new Mb(bh)
            } catch (Bh) {
              return null
            }
          }
        }

        function Eb(hh) {
          return Mb.parseLink(hh)
        }
        class ub {
          constructor() {
            this.providerId = ub.PROVIDER_ID
          }
          static credential(hh, bh) {
            return yb._fromEmailAndPassword(hh, bh)
          }
          static credentialWithLink(hh, bh) {
            const Bh = Mb.parseLink(bh);
            return Qh(Bh, "argument-error"), yb._fromEmailAndCode(hh, Bh.code, Bh.tenantId)
          }
        }
        ub.PROVIDER_ID = "password", ub.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", ub.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class hB {
          constructor(hh) {
            this.providerId = hh, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(hh) {
            this.defaultLanguageCode = hh
          }
          setCustomParameters(hh) {
            return this.customParameters = hh, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class bB extends hB {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(hh) {
            return this.scopes.includes(hh) || this.scopes.push(hh), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class BB extends bB {
          static credentialFromJSON(hh) {
            const bh = "string" === typeof hh ? JSON.parse(hh) : hh;
            return Qh("providerId" in bh && "signInMethod" in bh, "argument-error"), rb._fromParams(bh)
          }
          credential(hh) {
            return this._credential(Object.assign(Object.assign({}, hh), {
              nonce: hh.rawNonce
            }))
          }
          _credential(hh) {
            return Qh(hh.idToken || hh.accessToken, "argument-error"), rb._fromParams(Object.assign(Object.assign({}, hh), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(hh) {
            return BB.oauthCredentialFromTaggedObject(hh)
          }
          static credentialFromError(hh) {
            return BB.oauthCredentialFromTaggedObject(hh.customData || {})
          }
          static oauthCredentialFromTaggedObject(hh) {
            let {
              _tokenResponse: bh
            } = hh;
            if (!bh) return null;
            const {
              oauthIdToken: Bh,
              oauthAccessToken: xh,
              oauthTokenSecret: Vh,
              pendingToken: kh,
              nonce: Oh,
              providerId: vh
            } = bh;
            if (!xh && !Vh && !Bh && !kh) return null;
            if (!vh) return null;
            try {
              return new BB(vh)._credential({
                idToken: Bh,
                accessToken: xh,
                nonce: Oh,
                pendingToken: kh
              })
            } catch (Zh) {
              return null
            }
          }
        }
        class xB extends bB {
          constructor() {
            super("facebook.com")
          }
          static credential(hh) {
            return rb._fromParams({
              providerId: xB.PROVIDER_ID,
              signInMethod: xB.FACEBOOK_SIGN_IN_METHOD,
              accessToken: hh
            })
          }
          static credentialFromResult(hh) {
            return xB.credentialFromTaggedObject(hh)
          }
          static credentialFromError(hh) {
            return xB.credentialFromTaggedObject(hh.customData || {})
          }
          static credentialFromTaggedObject(hh) {
            let {
              _tokenResponse: bh
            } = hh;
            if (!bh || !("oauthAccessToken" in bh)) return null;
            if (!bh.oauthAccessToken) return null;
            try {
              return xB.credential(bh.oauthAccessToken)
            } catch (Bh) {
              return null
            }
          }
        }
        xB.FACEBOOK_SIGN_IN_METHOD = "facebook.com", xB.PROVIDER_ID = "facebook.com";
        class VB extends bB {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(hh, bh) {
            return rb._fromParams({
              providerId: VB.PROVIDER_ID,
              signInMethod: VB.GOOGLE_SIGN_IN_METHOD,
              idToken: hh,
              accessToken: bh
            })
          }
          static credentialFromResult(hh) {
            return VB.credentialFromTaggedObject(hh)
          }
          static credentialFromError(hh) {
            return VB.credentialFromTaggedObject(hh.customData || {})
          }
          static credentialFromTaggedObject(hh) {
            let {
              _tokenResponse: bh
            } = hh;
            if (!bh) return null;
            const {
              oauthIdToken: Bh,
              oauthAccessToken: xh
            } = bh;
            if (!Bh && !xh) return null;
            try {
              return VB.credential(Bh, xh)
            } catch (Vh) {
              return null
            }
          }
        }
        VB.GOOGLE_SIGN_IN_METHOD = "google.com", VB.PROVIDER_ID = "google.com";
        class kB extends bB {
          constructor() {
            super("github.com")
          }
          static credential(hh) {
            return rb._fromParams({
              providerId: kB.PROVIDER_ID,
              signInMethod: kB.GITHUB_SIGN_IN_METHOD,
              accessToken: hh
            })
          }
          static credentialFromResult(hh) {
            return kB.credentialFromTaggedObject(hh)
          }
          static credentialFromError(hh) {
            return kB.credentialFromTaggedObject(hh.customData || {})
          }
          static credentialFromTaggedObject(hh) {
            let {
              _tokenResponse: bh
            } = hh;
            if (!bh || !("oauthAccessToken" in bh)) return null;
            if (!bh.oauthAccessToken) return null;
            try {
              return kB.credential(bh.oauthAccessToken)
            } catch (Bh) {
              return null
            }
          }
        }
        kB.GITHUB_SIGN_IN_METHOD = "github.com", kB.PROVIDER_ID = "github.com";
        class OB extends qb {
          constructor(hh, bh) {
            super(hh, hh), this.pendingToken = bh
          }
          _getIdTokenResponse(hh) {
            return Pb(hh, this.buildRequest())
          }
          _linkToIdToken(hh, bh) {
            const Bh = this.buildRequest();
            return Bh.idToken = bh, Pb(hh, Bh)
          }
          _getReauthenticationResolver(hh) {
            const bh = this.buildRequest();
            return bh.autoCreate = !1, Pb(hh, bh)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(hh) {
            const bh = "string" === typeof hh ? JSON.parse(hh) : hh,
              {
                providerId: Bh,
                signInMethod: xh,
                pendingToken: Vh
              } = bh;
            return Bh && xh && Vh && Bh === xh ? new OB(Bh, Vh) : null
          }
          static _create(hh, bh) {
            return new OB(hh, bh)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class vB extends hB {
          constructor(hh) {
            Qh(hh.startsWith("saml."), "argument-error"), super(hh)
          }
          static credentialFromResult(hh) {
            return vB.samlCredentialFromTaggedObject(hh)
          }
          static credentialFromError(hh) {
            return vB.samlCredentialFromTaggedObject(hh.customData || {})
          }
          static credentialFromJSON(hh) {
            const bh = OB.fromJSON(hh);
            return Qh(bh, "argument-error"), bh
          }
          static samlCredentialFromTaggedObject(hh) {
            let {
              _tokenResponse: bh
            } = hh;
            if (!bh) return null;
            const {
              pendingToken: Bh,
              providerId: xh
            } = bh;
            if (!Bh || !xh) return null;
            try {
              return OB._create(xh, Bh)
            } catch (Vh) {
              return null
            }
          }
        }
        class ZB extends bB {
          constructor() {
            super("twitter.com")
          }
          static credential(hh, bh) {
            return rb._fromParams({
              providerId: ZB.PROVIDER_ID,
              signInMethod: ZB.TWITTER_SIGN_IN_METHOD,
              oauthToken: hh,
              oauthTokenSecret: bh
            })
          }
          static credentialFromResult(hh) {
            return ZB.credentialFromTaggedObject(hh)
          }
          static credentialFromError(hh) {
            return ZB.credentialFromTaggedObject(hh.customData || {})
          }
          static credentialFromTaggedObject(hh) {
            let {
              _tokenResponse: bh
            } = hh;
            if (!bh) return null;
            const {
              oauthAccessToken: Bh,
              oauthTokenSecret: xh
            } = bh;
            if (!Bh || !xh) return null;
            try {
              return ZB.credential(Bh, xh)
            } catch (Vh) {
              return null
            }
          }
        }
        async function RB(hh, bh) {
          return ch(hh, "POST", "/v1/accounts:signUp", sh(hh, bh))
        }
        ZB.TWITTER_SIGN_IN_METHOD = "twitter.com", ZB.PROVIDER_ID = "twitter.com";
        class nB {
          constructor(hh) {
            this.user = hh.user, this.providerId = hh.providerId, this._tokenResponse = hh._tokenResponse, this.operationType = hh.operationType
          }
          static async _fromIdTokenResponse(hh, bh, Bh) {
            let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Vh = await xb._fromIdTokenResponse(hh, Bh, xh),
              kh = oB(Bh);
            return new nB({
              user: Vh,
              providerId: kh,
              _tokenResponse: Bh,
              operationType: bh
            })
          }
          static async _forOperation(hh, bh, Bh) {
            await hh._updateTokensIfNecessary(Bh, !0);
            const xh = oB(Bh);
            return new nB({
              user: hh,
              providerId: xh,
              _tokenResponse: Bh,
              operationType: bh
            })
          }
        }

        function oB(hh) {
          return hh.providerId ? hh.providerId : "phoneNumber" in hh ? "phone" : null
        }
        async function WB(hh) {
          var bh;
          const Bh = Sb(hh);
          if (await Bh._initializationPromise, null === (bh = Bh.currentUser) || void 0 === bh ? void 0 : bh.isAnonymous) return new nB({
            user: Bh.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const xh = await RB(Bh, {
              returnSecureToken: !0
            }),
            Vh = await nB._fromIdTokenResponse(Bh, "signIn", xh, !0);
          return await Bh._updateCurrentUser(Vh.user), Vh
        }
        class TB extends xh.i {
          constructor(hh, bh, Bh, xh) {
            var Vh;
            super(bh.code, bh.message), this.operationType = Bh, this.user = xh, Object.setPrototypeOf(this, TB.prototype), this.customData = {
              appName: hh.name,
              tenantId: null !== (Vh = hh.tenantId) && void 0 !== Vh ? Vh : void 0,
              _serverResponse: bh.customData._serverResponse,
              operationType: Bh
            }
          }
          static _fromErrorAndOperation(hh, bh, Bh, xh) {
            return new TB(hh, bh, Bh, xh)
          }
        }

        function HB(hh, bh, Bh, xh) {
          return ("reauthenticate" === bh ? Bh._getReauthenticationResolver(hh) : Bh._getIdTokenResponse(hh)).catch((Bh => {
            if ("auth/multi-factor-auth-required" === Bh.code) throw TB._fromErrorAndOperation(hh, Bh, bh, xh);
            throw Bh
          }))
        }

        function tB(hh) {
          return new Set(hh.map((hh => {
            let {
              providerId: bh
            } = hh;
            return bh
          })).filter((hh => !!hh)))
        }
        async function fB(hh, bh) {
          const Bh = (0, xh.P)(hh);
          await KB(!0, Bh, bh);
          const {
            providerUserInfo: Vh
          } = await async function(hh, bh) {
            return qh(hh, "POST", "/v1/accounts:update", bh)
          }(Bh.auth, {
            idToken: await Bh.getIdToken(),
            deleteProvider: [bh]
          }), kh = tB(Vh || []);
          return Bh.providerData = Bh.providerData.filter((hh => kh.has(hh.providerId))), kh.has("phone") || (Bh.phoneNumber = null), await Bh.auth._persistUserIfCurrent(Bh), Bh
        }
        async function XB(hh, bh) {
          let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const xh = await Ah(hh, bh._linkToIdToken(hh.auth, await hh.getIdToken()), Bh);
          return nB._forOperation(hh, "link", xh)
        }
        async function KB(hh, bh, Bh) {
          await uh(bh);
          const xh = !1 === hh ? "provider-already-linked" : "no-such-provider";
          Qh(tB(bh.providerData).has(Bh) === hh, bh.auth, xh)
        }
        async function mB(hh, bh) {
          let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: xh
          } = hh, Vh = "reauthenticate";
          try {
            const kh = await Ah(hh, HB(xh, Vh, bh, hh), Bh);
            Qh(kh.idToken, xh, "internal-error");
            const Oh = Uh(kh.idToken);
            Qh(Oh, xh, "internal-error");
            const {
              sub: vh
            } = Oh;
            return Qh(hh.uid === vh, xh, "user-mismatch"), nB._forOperation(hh, Vh, kh)
          } catch (kh) {
            throw "auth/user-not-found" === (null === kh || void 0 === kh ? void 0 : kh.code) && wh(xh, "user-mismatch"), kh
          }
        }
        async function wB(hh, bh) {
          let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const xh = "signIn",
            Vh = await HB(hh, xh, bh),
            kh = await nB._fromIdTokenResponse(hh, xh, Vh);
          return Bh || await hh._updateCurrentUser(kh.user), kh
        }
        async function lB(hh, bh) {
          return wB(Sb(hh), bh)
        }
        async function CB(hh, bh) {
          const Bh = (0, xh.P)(hh);
          return await KB(!1, Bh, bh.providerId), XB(Bh, bh)
        }
        async function iB(hh, bh) {
          return mB((0, xh.P)(hh), bh)
        }
        async function YB(hh, bh) {
          const Bh = Sb(hh),
            xh = await async function(hh, bh) {
              return ch(hh, "POST", "/v1/accounts:signInWithCustomToken", sh(hh, bh))
            }(Bh, {
              token: bh,
              returnSecureToken: !0
            }), Vh = await nB._fromIdTokenResponse(Bh, "signIn", xh);
          return await Bh._updateCurrentUser(Vh.user), Vh
        }
        class QB {
          constructor(hh, bh) {
            this.factorId = hh, this.uid = bh.mfaEnrollmentId, this.enrollmentTime = new Date(bh.enrolledAt).toUTCString(), this.displayName = bh.displayName
          }
          static _fromServerResponse(hh, bh) {
            return "phoneInfo" in bh ? LB._fromServerResponse(hh, bh) : "totpInfo" in bh ? pB._fromServerResponse(hh, bh) : wh(hh, "internal-error")
          }
        }
        class LB extends QB {
          constructor(hh) {
            super("phone", hh), this.phoneNumber = hh.phoneInfo
          }
          static _fromServerResponse(hh, bh) {
            return new LB(bh)
          }
        }
        class pB extends QB {
          constructor(hh) {
            super("totp", hh)
          }
          static _fromServerResponse(hh, bh) {
            return new pB(bh)
          }
        }

        function dB(hh, bh, Bh) {
          var xh;
          Qh((null === (xh = Bh.url) || void 0 === xh ? void 0 : xh.length) > 0, hh, "invalid-continue-uri"), Qh("undefined" === typeof Bh.dynamicLinkDomain || Bh.dynamicLinkDomain.length > 0, hh, "invalid-dynamic-link-domain"), bh.continueUrl = Bh.url, bh.dynamicLinkDomain = Bh.dynamicLinkDomain, bh.canHandleCodeInApp = Bh.handleCodeInApp, Bh.iOS && (Qh(Bh.iOS.bundleId.length > 0, hh, "missing-ios-bundle-id"), bh.iOSBundleId = Bh.iOS.bundleId), Bh.android && (Qh(Bh.android.packageName.length > 0, hh, "missing-android-pkg-name"), bh.androidInstallApp = Bh.android.installApp, bh.androidMinimumVersionCode = Bh.android.minimumVersion, bh.androidPackageName = Bh.android.packageName)
        }
        async function IB(hh, bh, Bh) {
          var xh;
          const Vh = Sb(hh),
            kh = {
              requestType: "PASSWORD_RESET",
              email: bh,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (xh = Vh._getRecaptchaConfig()) || void 0 === xh ? void 0 : xh.emailPasswordEnabled) {
            const hh = await db(Vh, kh, "getOobCode", !0);
            Bh && dB(Vh, hh, Bh), await eb(Vh, hh)
          } else Bh && dB(Vh, kh, Bh), await eb(Vh, kh).catch((async hh => {
            if ("auth/missing-recaptcha-token" !== hh.code) return Promise.reject(hh);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const hh = await db(Vh, kh, "getOobCode", !0);
              Bh && dB(Vh, hh, Bh), await eb(Vh, hh)
            }
          }))
        }
        async function JB(hh, bh, Bh) {
          await zb((0, xh.P)(hh), {
            oobCode: bh,
            newPassword: Bh
          })
        }
        async function SB(hh, bh) {
          await async function(hh, bh) {
            return qh(hh, "POST", "/v1/accounts:update", sh(hh, bh))
          }((0, xh.P)(hh), {
            oobCode: bh
          })
        }
        async function aB(hh, bh) {
          const Bh = (0, xh.P)(hh),
            Vh = await zb(Bh, {
              oobCode: bh
            }),
            kh = Vh.requestType;
          switch (Qh(kh, Bh, "internal-error"), kh) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              Qh(Vh.newEmail, Bh, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              Qh(Vh.mfaInfo, Bh, "internal-error");
            default:
              Qh(Vh.email, Bh, "internal-error")
          }
          let Oh = null;
          return Vh.mfaInfo && (Oh = QB._fromServerResponse(Sb(Bh), Vh.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Vh.requestType ? Vh.newEmail : Vh.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Vh.requestType ? Vh.email : Vh.newEmail) || null,
              multiFactorInfo: Oh
            },
            operation: kh
          }
        }
        async function NB(hh, bh) {
          const {
            data: Bh
          } = await aB((0, xh.P)(hh), bh);
          return Bh.email
        }
        async function gB(hh, bh, Bh) {
          var xh;
          const Vh = Sb(hh),
            kh = {
              returnSecureToken: !0,
              email: bh,
              password: Bh,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Oh;
          if (null === (xh = Vh._getRecaptchaConfig()) || void 0 === xh ? void 0 : xh.emailPasswordEnabled) {
            const hh = await db(Vh, kh, "signUpPassword");
            Oh = RB(Vh, hh)
          } else Oh = RB(Vh, kh).catch((async hh => {
            if ("auth/missing-recaptcha-token" === hh.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const hh = await db(Vh, kh, "signUpPassword");
              return RB(Vh, hh)
            }
            return Promise.reject(hh)
          }));
          const vh = await Oh.catch((hh => Promise.reject(hh))),
            Zh = await nB._fromIdTokenResponse(Vh, "signIn", vh);
          return await Vh._updateCurrentUser(Zh.user), Zh
        }

        function FB(hh, bh, Bh) {
          return lB((0, xh.P)(hh), ub.credential(bh, Bh))
        }
        async function sB(hh, bh, Bh) {
          var xh;
          const Vh = Sb(hh),
            kh = {
              requestType: "EMAIL_SIGNIN",
              email: bh,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Oh(hh, bh) {
            Qh(bh.handleCodeInApp, Vh, "argument-error"), bh && dB(Vh, hh, bh)
          }
          if (null === (xh = Vh._getRecaptchaConfig()) || void 0 === xh ? void 0 : xh.emailPasswordEnabled) {
            const hh = await db(Vh, kh, "getOobCode", !0);
            Oh(hh, Bh), await Gb(Vh, hh)
          } else Oh(kh, Bh), await Gb(Vh, kh).catch((async hh => {
            if ("auth/missing-recaptcha-token" !== hh.code) return Promise.reject(hh);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const hh = await db(Vh, kh, "getOobCode", !0);
              Oh(hh, Bh), await Gb(Vh, hh)
            }
          }))
        }

        function qB(hh, bh) {
          const Bh = Mb.parseLink(bh);
          return "EMAIL_SIGNIN" === (null === Bh || void 0 === Bh ? void 0 : Bh.operation)
        }
        async function zB(hh, bh, Bh) {
          const Vh = (0, xh.P)(hh),
            kh = ub.credentialWithLink(bh, Bh || dh());
          return Qh(kh._tenantId === (Vh.tenantId || null), Vh, "tenant-id-mismatch"), lB(Vh, kh)
        }
        async function cB(hh, bh) {
          const Bh = {
              identifier: bh,
              continueUri: Ih() ? dh() : "http://localhost"
            },
            {
              signinMethods: Vh
            } = await async function(hh, bh) {
              return qh(hh, "POST", "/v1/accounts:createAuthUri", sh(hh, bh))
            }((0, xh.P)(hh), Bh);
          return Vh || []
        }
        async function DB(hh, bh) {
          const Bh = (0, xh.P)(hh),
            Vh = {
              requestType: "VERIFY_EMAIL",
              idToken: await hh.getIdToken()
            };
          bh && dB(Bh.auth, Vh, bh);
          const {
            email: kh
          } = await async function(hh, bh) {
            return jb(hh, bh)
          }(Bh.auth, Vh);
          kh !== hh.email && await hh.reload()
        }
        async function jB(hh, bh, Bh) {
          const Vh = (0, xh.P)(hh),
            kh = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await hh.getIdToken(),
              newEmail: bh
            };
          Bh && dB(Vh.auth, kh, Bh);
          const {
            email: Oh
          } = await async function(hh, bh) {
            return jb(hh, bh)
          }(Vh.auth, kh);
          Oh !== hh.email && await hh.reload()
        }
        async function eB(hh, bh) {
          let {
            displayName: Bh,
            photoURL: Vh
          } = bh;
          if (void 0 === Bh && void 0 === Vh) return;
          const kh = (0, xh.P)(hh),
            Oh = {
              idToken: await kh.getIdToken(),
              displayName: Bh,
              photoUrl: Vh,
              returnSecureToken: !0
            },
            vh = await Ah(kh, async function(hh, bh) {
              return qh(hh, "POST", "/v1/accounts:update", bh)
            }(kh.auth, Oh));
          kh.displayName = vh.displayName || null, kh.photoURL = vh.photoUrl || null;
          const Zh = kh.providerData.find((hh => {
            let {
              providerId: bh
            } = hh;
            return "password" === bh
          }));
          Zh && (Zh.displayName = kh.displayName, Zh.photoURL = kh.photoURL), await kh._updateTokensIfNecessary(vh)
        }

        function GB(hh, bh) {
          return PB((0, xh.P)(hh), bh, null)
        }

        function yB(hh, bh) {
          return PB((0, xh.P)(hh), null, bh)
        }
        async function PB(hh, bh, Bh) {
          const {
            auth: xh
          } = hh, Vh = {
            idToken: await hh.getIdToken(),
            returnSecureToken: !0
          };
          bh && (Vh.email = bh), Bh && (Vh.password = Bh);
          const kh = await Ah(hh, cb(xh, Vh));
          await hh._updateTokensIfNecessary(kh, !0)
        }
        class rB {
          constructor(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = hh, this.providerId = bh, this.profile = Bh
          }
        }
        class UB extends rB {
          constructor(hh, bh, Bh, xh) {
            super(hh, bh, Bh), this.username = xh
          }
        }
        class AB extends rB {
          constructor(hh, bh) {
            super(hh, "facebook.com", bh)
          }
        }
        class MB extends UB {
          constructor(hh, bh) {
            super(hh, "github.com", bh, "string" === typeof(null === bh || void 0 === bh ? void 0 : bh.login) ? null === bh || void 0 === bh ? void 0 : bh.login : null)
          }
        }
        class EB extends rB {
          constructor(hh, bh) {
            super(hh, "google.com", bh)
          }
        }
        class uB extends UB {
          constructor(hh, bh, Bh) {
            super(hh, "twitter.com", bh, Bh)
          }
        }

        function hx(hh) {
          const {
            user: bh,
            _tokenResponse: Bh
          } = hh;
          return bh.isAnonymous && !Bh ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(hh) {
            var bh, Bh;
            if (!hh) return null;
            const {
              providerId: xh
            } = hh, Vh = hh.rawUserInfo ? JSON.parse(hh.rawUserInfo) : {}, kh = hh.isNewUser || "identitytoolkit#SignupNewUserResponse" === hh.kind;
            if (!xh && (null === hh || void 0 === hh ? void 0 : hh.idToken)) {
              const xh = null === (Bh = null === (bh = Uh(hh.idToken)) || void 0 === bh ? void 0 : bh.firebase) || void 0 === Bh ? void 0 : Bh.sign_in_provider;
              if (xh) return new rB(kh, "anonymous" !== xh && "custom" !== xh ? xh : null)
            }
            if (!xh) return null;
            switch (xh) {
              case "facebook.com":
                return new AB(kh, Vh);
              case "github.com":
                return new MB(kh, Vh);
              case "google.com":
                return new EB(kh, Vh);
              case "twitter.com":
                return new uB(kh, Vh, hh.screenName || null);
              case "custom":
              case "anonymous":
                return new rB(kh, null);
              default:
                return new rB(kh, xh, Vh)
            }
          }(Bh)
        }

        function bx(hh, bh) {
          return (0, xh.P)(hh).setPersistence(bh)
        }

        function Bx(hh) {
          return Sb(hh).initializeRecaptchaConfig()
        }

        function xx(hh, bh, Bh, Vh) {
          return (0, xh.P)(hh).onIdTokenChanged(bh, Bh, Vh)
        }

        function Vx(hh, bh, Bh) {
          return (0, xh.P)(hh).beforeAuthStateChanged(bh, Bh)
        }

        function kx(hh, bh, Bh, Vh) {
          return (0, xh.P)(hh).onAuthStateChanged(bh, Bh, Vh)
        }

        function Ox(hh) {
          (0, xh.P)(hh).useDeviceLanguage()
        }

        function vx(hh, bh) {
          return (0, xh.P)(hh).updateCurrentUser(bh)
        }

        function Zx(hh) {
          return (0, xh.P)(hh).signOut()
        }
        async function Rx(hh) {
          return (0, xh.P)(hh).delete()
        }
        class nx {
          constructor(hh, bh, Bh) {
            this.type = hh, this.credential = bh, this.auth = Bh
          }
          static _fromIdtoken(hh, bh) {
            return new nx("enroll", hh, bh)
          }
          static _fromMfaPendingCredential(hh) {
            return new nx("signin", hh)
          }
          toJSON() {
            const hh = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [hh]: this.credential
              }
            }
          }
          static fromJSON(hh) {
            var bh, Bh;
            if (null === hh || void 0 === hh ? void 0 : hh.multiFactorSession) {
              if (null === (bh = hh.multiFactorSession) || void 0 === bh ? void 0 : bh.pendingCredential) return nx._fromMfaPendingCredential(hh.multiFactorSession.pendingCredential);
              if (null === (Bh = hh.multiFactorSession) || void 0 === Bh ? void 0 : Bh.idToken) return nx._fromIdtoken(hh.multiFactorSession.idToken)
            }
            return null
          }
        }
        class ox {
          constructor(hh, bh, Bh) {
            this.session = hh, this.hints = bh, this.signInResolver = Bh
          }
          static _fromError(hh, bh) {
            const Bh = Sb(hh),
              xh = bh.customData._serverResponse,
              Vh = (xh.mfaInfo || []).map((hh => QB._fromServerResponse(Bh, hh)));
            Qh(xh.mfaPendingCredential, Bh, "internal-error");
            const kh = nx._fromMfaPendingCredential(xh.mfaPendingCredential);
            return new ox(kh, Vh, (async hh => {
              const Vh = await hh._process(Bh, kh);
              delete xh.mfaInfo, delete xh.mfaPendingCredential;
              const Oh = Object.assign(Object.assign({}, xh), {
                idToken: Vh.idToken,
                refreshToken: Vh.refreshToken
              });
              switch (bh.operationType) {
                case "signIn":
                  const hh = await nB._fromIdTokenResponse(Bh, bh.operationType, Oh);
                  return await Bh._updateCurrentUser(hh.user), hh;
                case "reauthenticate":
                  return Qh(bh.user, Bh, "internal-error"), nB._forOperation(bh.user, bh.operationType, Oh);
                default:
                  wh(Bh, "internal-error")
              }
            }))
          }
          async resolveSignIn(hh) {
            const bh = hh;
            return this.signInResolver(bh)
          }
        }

        function Wx(hh, bh) {
          var Bh;
          const Vh = (0, xh.P)(hh),
            kh = bh;
          return Qh(bh.customData.operationType, Vh, "argument-error"), Qh(null === (Bh = kh.customData._serverResponse) || void 0 === Bh ? void 0 : Bh.mfaPendingCredential, Vh, "argument-error"), ox._fromError(Vh, kh)
        }
        class Tx {
          constructor(hh) {
            this.user = hh, this.enrolledFactors = [], hh._onReload((bh => {
              bh.mfaInfo && (this.enrolledFactors = bh.mfaInfo.map((bh => QB._fromServerResponse(hh.auth, bh))))
            }))
          }
          static _fromUser(hh) {
            return new Tx(hh)
          }
          async getSession() {
            return nx._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(hh, bh) {
            const Bh = hh,
              xh = await this.getSession(),
              Vh = await Ah(this.user, Bh._process(this.user.auth, xh, bh));
            return await this.user._updateTokensIfNecessary(Vh), this.user.reload()
          }
          async unenroll(hh) {
            const bh = "string" === typeof hh ? hh : hh.uid,
              Bh = await this.user.getIdToken();
            try {
              const hh = await Ah(this.user, (xh = this.user.auth, Vh = {
                idToken: Bh,
                mfaEnrollmentId: bh
              }, qh(xh, "POST", "/v2/accounts/mfaEnrollment:withdraw", sh(xh, Vh))));
              this.enrolledFactors = this.enrolledFactors.filter((hh => {
                let {
                  uid: Bh
                } = hh;
                return Bh !== bh
              })), await this.user._updateTokensIfNecessary(hh), await this.user.reload()
            } catch (kh) {
              throw kh
            }
            var xh, Vh
          }
        }
        const Hx = new WeakMap;

        function tx(hh) {
          const bh = (0, xh.P)(hh);
          return Hx.has(bh) || Hx.set(bh, Tx._fromUser(bh)), Hx.get(bh)
        }
        const fx = "__sak";
        class Xx {
          constructor(hh, bh) {
            this.storageRetriever = hh, this.type = bh
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(fx, "1"), this.storage.removeItem(fx), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (hh) {
              return Promise.resolve(!1)
            }
          }
          _set(hh, bh) {
            return this.storage.setItem(hh, JSON.stringify(bh)), Promise.resolve()
          }
          _get(hh) {
            const bh = this.storage.getItem(hh);
            return Promise.resolve(bh ? JSON.parse(bh) : null)
          }
          _remove(hh) {
            return this.storage.removeItem(hh), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Kx extends Xx {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (hh, bh) => this.onStorageEvent(hh, bh), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const hh = (0, xh.R)();
              return Wb(hh) || Kb(hh)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (hh) {
                return !1
              }
            }(), this.fallbackToPolling = mb(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(hh) {
            for (const bh of Object.keys(this.listeners)) {
              const Bh = this.storage.getItem(bh),
                xh = this.localCache[bh];
              Bh !== xh && hh(bh, xh, Bh)
            }
          }
          onStorageEvent(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!hh.key) return void this.forAllChangedKeys(((hh, bh, Bh) => {
              this.notifyListeners(hh, Bh)
            }));
            const Bh = hh.key;
            if (bh ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const xh = this.storage.getItem(Bh);
              if (hh.newValue !== xh) null !== hh.newValue ? this.storage.setItem(Bh, hh.newValue) : this.storage.removeItem(Bh);
              else if (this.localCache[Bh] === hh.newValue && !bh) return
            }
            const Vh = () => {
                const hh = this.storage.getItem(Bh);
                (bh || this.localCache[Bh] !== hh) && this.notifyListeners(Bh, hh)
              },
              kh = this.storage.getItem(Bh);
            (0, xh.Z)() && 10 === document.documentMode && kh !== hh.newValue && hh.newValue !== hh.oldValue ? setTimeout(Vh, 10) : Vh()
          }
          notifyListeners(hh, bh) {
            this.localCache[hh] = bh;
            const Bh = this.listeners[hh];
            if (Bh)
              for (const xh of Array.from(Bh)) xh(bh ? JSON.parse(bh) : bh)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((hh, bh, Bh) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: hh,
                  oldValue: bh,
                  newValue: Bh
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
          _addListener(hh, bh) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[hh] || (this.listeners[hh] = new Set, this.localCache[hh] = this.storage.getItem(hh)), this.listeners[hh].add(bh)
          }
          _removeListener(hh, bh) {
            this.listeners[hh] && (this.listeners[hh].delete(bh), 0 === this.listeners[hh].size && delete this.listeners[hh]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(hh, bh) {
            await super._set(hh, bh), this.localCache[hh] = JSON.stringify(bh)
          }
          async _get(hh) {
            const bh = await super._get(hh);
            return this.localCache[hh] = JSON.stringify(bh), bh
          }
          async _remove(hh) {
            await super._remove(hh), delete this.localCache[hh]
          }
        }
        Kx.type = "LOCAL";
        const mx = Kx;
        class wx extends Xx {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(hh, bh) {}
          _removeListener(hh, bh) {}
        }
        wx.type = "SESSION";
        const lx = wx;
        class Cx {
          constructor(hh) {
            this.eventTarget = hh, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(hh) {
            const bh = this.receivers.find((bh => bh.isListeningto(hh)));
            if (bh) return bh;
            const Bh = new Cx(hh);
            return this.receivers.push(Bh), Bh
          }
          isListeningto(hh) {
            return this.eventTarget === hh
          }
          async handleEvent(hh) {
            const bh = hh,
              {
                eventId: Bh,
                eventType: xh,
                data: Vh
              } = bh.data,
              kh = this.handlersMap[xh];
            if (!(null === kh || void 0 === kh ? void 0 : kh.size)) return;
            bh.ports[0].postMessage({
              status: "ack",
              eventId: Bh,
              eventType: xh
            });
            const Oh = Array.from(kh).map((async hh => hh(bh.origin, Vh))),
              vh = await
            function(hh) {
              return Promise.all(hh.map((async hh => {
                try {
                  return {
                    fulfilled: !0,
                    value: await hh
                  }
                } catch (bh) {
                  return {
                    fulfilled: !1,
                    reason: bh
                  }
                }
              })))
            }(Oh);
            bh.ports[0].postMessage({
              status: "done",
              eventId: Bh,
              eventType: xh,
              response: vh
            })
          }
          _subscribe(hh, bh) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[hh] || (this.handlersMap[hh] = new Set), this.handlersMap[hh].add(bh)
          }
          _unsubscribe(hh, bh) {
            this.handlersMap[hh] && bh && this.handlersMap[hh].delete(bh), bh && 0 !== this.handlersMap[hh].size || delete this.handlersMap[hh], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function ix() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Bh = "";
          for (let xh = 0; xh < bh; xh++) Bh += Math.floor(10 * Math.random());
          return hh + Bh
        }
        Cx.receivers = [];
        class Yx {
          constructor(hh) {
            this.target = hh, this.handlers = new Set
          }
          removeMessageHandler(hh) {
            hh.messageChannel && (hh.messageChannel.port1.removeEventListener("message", hh.jW), hh.messageChannel.port1.close()), this.handlers.delete(hh)
          }
          async _send(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const xh = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!xh) throw new Error("connection_unavailable");
            let Vh, kh;
            return new Promise(((Oh, vh) => {
              const Zh = ix("", 20);
              xh.port1.start();
              const Rh = setTimeout((() => {
                vh(new Error("unsupported_event"))
              }), Bh);
              kh = {
                messageChannel: xh,
                jW(hh) {
                  const bh = hh;
                  if (bh.data.eventId === Zh) switch (bh.data.status) {
                    case "ack":
                      clearTimeout(Rh), Vh = setTimeout((() => {
                        vh(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Vh), Oh(bh.data.response);
                      break;
                    default:
                      clearTimeout(Rh), clearTimeout(Vh), vh(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(kh), xh.port1.addEventListener("message", kh.jW), this.target.postMessage({
                eventType: hh,
                eventId: Zh,
                data: bh
              }, [xh.port2])
            })).finally((() => {
              kh && this.removeMessageHandler(kh)
            }))
          }
        }

        function Qx() {
          return window
        }

        function Lx() {
          return "undefined" !== typeof Qx().WorkerGlobalScope && "function" === typeof Qx().importScripts
        }
        const px = "firebaseLocalStorageDb",
          dx = "firebaseLocalStorage",
          Ix = "fbase_key";
        class Jx {
          constructor(hh) {
            this.request = hh
          }
          toPromise() {
            return new Promise(((hh, bh) => {
              this.request.addEventListener("success", (() => {
                hh(this.request.result)
              })), this.request.addEventListener("error", (() => {
                bh(this.request.error)
              }))
            }))
          }
        }

        function Sx(hh, bh) {
          return hh.transaction([dx], bh ? "readwrite" : "readonly").objectStore(dx)
        }

        function ax() {
          const hh = indexedDB.open(px, 1);
          return new Promise(((bh, Bh) => {
            hh.addEventListener("error", (() => {
              Bh(hh.error)
            })), hh.addEventListener("upgradeneeded", (() => {
              const bh = hh.result;
              try {
                bh.createObjectStore(dx, {
                  keyPath: Ix
                })
              } catch (xh) {
                Bh(xh)
              }
            })), hh.addEventListener("success", (async () => {
              const Bh = hh.result;
              Bh.objectStoreNames.contains(dx) ? bh(Bh) : (Bh.close(), await
                function() {
                  const hh = indexedDB.deleteDatabase(px);
                  return new Jx(hh).toPromise()
                }(), bh(await ax()))
            }))
          }))
        }
        async function Nx(hh, bh, Bh) {
          const xh = Sx(hh, !0).put({
            [Ix]: bh,
            value: Bh
          });
          return new Jx(xh).toPromise()
        }

        function gx(hh, bh) {
          const Bh = Sx(hh, !0).delete(bh);
          return new Jx(Bh).toPromise()
        }
        class Fx {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await ax()), this.db
          }
          async _withRetries(hh) {
            let bh = 0;
            for (;;) try {
              const bh = await this._openDb();
              return await hh(bh)
            } catch (Bh) {
              if (bh++ > 3) throw Bh;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Lx() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Cx._getInstance(Lx() ? self : null), this.receiver._subscribe("keyChanged", (async (hh, bh) => ({
              keyProcessed: (await this._poll()).includes(bh.key)
            }))), this.receiver._subscribe("ping", (async (hh, bh) => ["keyChanged"]))
          }
          async initializeSender() {
            var hh, bh;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (hh) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Yx(this.activeServiceWorker);
            const Bh = await this.sender._send("ping", {}, 800);
            Bh && (null === (hh = Bh[0]) || void 0 === hh ? void 0 : hh.fulfilled) && (null === (bh = Bh[0]) || void 0 === bh ? void 0 : bh.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(hh) {
            if (this.sender && this.activeServiceWorker && function() {
                var hh;
                return (null === (hh = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === hh ? void 0 : hh.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: hh
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (bh) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const hh = await ax();
              return await Nx(hh, fx, "1"), await gx(hh, fx), !0
            } catch (hh) {}
            return !1
          }
          async _withPendingWrite(hh) {
            this.pendingWrites++;
            try {
              await hh()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(hh, bh) {
            return this._withPendingWrite((async () => (await this._withRetries((Bh => Nx(Bh, hh, bh))), this.localCache[hh] = bh, this.notifyServiceWorker(hh))))
          }
          async _get(hh) {
            const bh = await this._withRetries((bh => async function(hh, bh) {
              const Bh = Sx(hh, !1).get(bh),
                xh = await new Jx(Bh).toPromise();
              return void 0 === xh ? null : xh.value
            }(bh, hh)));
            return this.localCache[hh] = bh, bh
          }
          async _remove(hh) {
            return this._withPendingWrite((async () => (await this._withRetries((bh => gx(bh, hh))), delete this.localCache[hh], this.notifyServiceWorker(hh))))
          }
          async _poll() {
            const hh = await this._withRetries((hh => {
              const bh = Sx(hh, !1).getAll();
              return new Jx(bh).toPromise()
            }));
            if (!hh) return [];
            if (0 !== this.pendingWrites) return [];
            const bh = [],
              Bh = new Set;
            for (const {
                fbase_key: xh,
                value: Vh
              }
              of hh) Bh.add(xh), JSON.stringify(this.localCache[xh]) !== JSON.stringify(Vh) && (this.notifyListeners(xh, Vh), bh.push(xh));
            for (const xh of Object.keys(this.localCache)) this.localCache[xh] && !Bh.has(xh) && (this.notifyListeners(xh, null), bh.push(xh));
            return bh
          }
          notifyListeners(hh, bh) {
            this.localCache[hh] = bh;
            const Bh = this.listeners[hh];
            if (Bh)
              for (const xh of Array.from(Bh)) xh(bh)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(hh, bh) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[hh] || (this.listeners[hh] = new Set, this._get(hh)), this.listeners[hh].add(bh)
          }
          _removeListener(hh, bh) {
            this.listeners[hh] && (this.listeners[hh].delete(bh), 0 === this.listeners[hh].size && delete this.listeners[hh]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Fx.type = "LOCAL";
        const sx = Fx;
        const qx = 1e12;
        class zx {
          constructor(hh) {
            this.auth = hh, this.counter = qx, this._widgets = new Map
          }
          render(hh, bh) {
            const Bh = this.counter;
            return this._widgets.set(Bh, new cx(hh, this.auth.name, bh || {})), this.counter++, Bh
          }
          reset(hh) {
            var bh;
            const Bh = hh || qx;
            null === (bh = this._widgets.get(Bh)) || void 0 === bh || bh.delete(), this._widgets.delete(Bh)
          }
          getResponse(hh) {
            var bh;
            const Bh = hh || qx;
            return (null === (bh = this._widgets.get(Bh)) || void 0 === bh ? void 0 : bh.getResponse()) || ""
          }
          async execute(hh) {
            var bh;
            const Bh = hh || qx;
            return null === (bh = this._widgets.get(Bh)) || void 0 === bh || bh.execute(), ""
          }
        }
        class cx {
          constructor(hh, bh, Bh) {
            this.params = Bh, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const xh = "string" === typeof hh ? document.getElementById(hh) : hh;
            Qh(xh, "argument-error", {
              appName: bh
            }), this.container = xh, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(hh) {
                const bh = [],
                  Bh = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let xh = 0; xh < hh; xh++) bh.push(Bh.charAt(Math.floor(Math.random() * Bh.length)));
                return bh.join("")
              }(50);
              const {
                callback: hh,
                "expired-callback": bh
              } = this.params;
              if (hh) try {
                hh(this.responseToken)
              } catch (Bh) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, bh) try {
                  bh()
                } catch (Bh) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Dx = Lb("rcb"),
          jx = new Sh(3e4, 6e4);
        class ex {
          constructor() {
            var hh;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (hh = Qx().grecaptcha) || void 0 === hh ? void 0 : hh.render)
          }
          load(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return Qh(function(hh) {
              return hh.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(hh)
            }(bh), hh, "argument-error"), this.shouldResolveImmediately(bh) && Cb(Qx().grecaptcha) ? Promise.resolve(Qx().grecaptcha) : new Promise(((Bh, Vh) => {
              const kh = Qx().setTimeout((() => {
                Vh(lh(hh, "network-request-failed"))
              }), jx.get());
              Qx()[Dx] = () => {
                Qx().clearTimeout(kh), delete Qx()[Dx];
                const xh = Qx().grecaptcha;
                if (!xh || !Cb(xh)) return void Vh(lh(hh, "internal-error"));
                const Oh = xh.render;
                xh.render = (hh, bh) => {
                  const Bh = Oh(hh, bh);
                  return this.counter++, Bh
                }, this.hostLanguage = bh, Bh(xh)
              };
              Qb(`https://www.google.com/recaptcha/api.js??${(0,xh.lb)({onload:Dx,render:"explicit",hl:bh})}`).catch((() => {
                clearTimeout(kh), Vh(lh(hh, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(hh) {
            var bh;
            return !!(null === (bh = Qx().grecaptcha) || void 0 === bh ? void 0 : bh.render) && (hh === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Gx {
          async load(hh) {
            return new zx(hh)
          }
          clearedOneInstance() {}
        }
        const yx = "recaptcha",
          Px = {
            theme: "light",
            type: "image"
          };
        class rx {
          constructor(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Px),
              Bh = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = bh, this.type = yx, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Sb(Bh), this.isInvisible = "invisible" === this.parameters.size, Qh("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const xh = "string" === typeof hh ? document.getElementById(hh) : hh;
            Qh(xh, this.auth, "argument-error"), this.container = xh, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Gx : new ex, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const hh = await this.render(),
              bh = this.getAssertedRecaptcha(),
              Bh = bh.getResponse(hh);
            return Bh || new Promise((Bh => {
              const xh = hh => {
                hh && (this.tokenChangeListeners.delete(xh), Bh(hh))
              };
              this.tokenChangeListeners.add(xh), this.isInvisible && bh.execute(hh)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (hh) {
              return Promise.reject(hh)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((hh => {
              throw this.renderPromise = null, hh
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((hh => {
              this.container.removeChild(hh)
            }))
          }
          validateStartingState() {
            Qh(!this.parameters.sitekey, this.auth, "argument-error"), Qh(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Qh("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(hh) {
            return bh => {
              if (this.tokenChangeListeners.forEach((hh => hh(bh))), "function" === typeof hh) hh(bh);
              else if ("string" === typeof hh) {
                const Bh = Qx()[hh];
                "function" === typeof Bh && Bh(bh)
              }
            }
          }
          assertNotDestroyed() {
            Qh(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let hh = this.container;
              if (!this.isInvisible) {
                const bh = document.createElement("div");
                hh.appendChild(bh), hh = bh
              }
              this.widgetId = this.getAssertedRecaptcha().render(hh, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            Qh(Ih() && !Lx(), this.auth, "internal-error"), await
            function() {
              let hh = null;
              return new Promise((bh => {
                "complete" !== document.readyState ? (hh = () => bh(), window.addEventListener("load", hh)) : bh()
              })).catch((bh => {
                throw hh && window.removeEventListener("load", hh), bh
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const hh = await async function(hh) {
              return (await qh(hh, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            Qh(hh, this.auth, "internal-error"), this.parameters.sitekey = hh
          }
          getAssertedRecaptcha() {
            return Qh(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Ux {
          constructor(hh, bh) {
            this.verificationId = hh, this.onConfirmation = bh
          }
          confirm(hh) {
            const bh = Ab._fromVerification(this.verificationId, hh);
            return this.onConfirmation(bh)
          }
        }
        async function Ax(hh, bh, Bh) {
          const Vh = Sb(hh),
            kh = await ux(Vh, bh, (0, xh.P)(Bh));
          return new Ux(kh, (hh => lB(Vh, hh)))
        }
        async function Mx(hh, bh, Bh) {
          const Vh = (0, xh.P)(hh);
          await KB(!1, Vh, "phone");
          const kh = await ux(Vh.auth, bh, (0, xh.P)(Bh));
          return new Ux(kh, (hh => CB(Vh, hh)))
        }
        async function Ex(hh, bh, Bh) {
          const Vh = (0, xh.P)(hh),
            kh = await ux(Vh.auth, bh, (0, xh.P)(Bh));
          return new Ux(kh, (hh => iB(Vh, hh)))
        }
        async function ux(hh, bh, Bh) {
          var xh;
          const Vh = await Bh.verify();
          try {
            let kh;
            if (Qh("string" === typeof Vh, hh, "argument-error"), Qh(Bh.type === yx, hh, "argument-error"), kh = "string" === typeof bh ? {
                phoneNumber: bh
              } : bh, "session" in kh) {
              const bh = kh.session;
              if ("phoneNumber" in kh) {
                Qh("enroll" === bh.type, hh, "internal-error");
                const Bh = await
                function(hh, bh) {
                  return qh(hh, "POST", "/v2/accounts/mfaEnrollment:start", sh(hh, bh))
                }(hh, {
                  idToken: bh.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: kh.phoneNumber,
                    recaptchaToken: Vh
                  }
                });
                return Bh.phoneSessionInfo.sessionInfo
              } {
                Qh("signin" === bh.type, hh, "internal-error");
                const Bh = (null === (xh = kh.multiFactorHint) || void 0 === xh ? void 0 : xh.uid) || kh.multiFactorUid;
                Qh(Bh, hh, "missing-multi-factor-info");
                const Oh = await
                function(hh, bh) {
                  return qh(hh, "POST", "/v2/accounts/mfaSignIn:start", sh(hh, bh))
                }(hh, {
                  mfaPendingCredential: bh.credential,
                  mfaEnrollmentId: Bh,
                  phoneSignInInfo: {
                    recaptchaToken: Vh
                  }
                });
                return Oh.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: bh
              } = await async function(hh, bh) {
                return qh(hh, "POST", "/v1/accounts:sendVerificationCode", sh(hh, bh))
              }(hh, {
                phoneNumber: kh.phoneNumber,
                recaptchaToken: Vh
              });
              return bh
            }
          } finally {
            Bh._reset()
          }
        }
        async function hV(hh, bh) {
          await XB((0, xh.P)(hh), bh)
        }
        class bV {
          constructor(hh) {
            this.providerId = bV.PROVIDER_ID, this.auth = Sb(hh)
          }
          verifyPhoneNumber(hh, bh) {
            return ux(this.auth, hh, (0, xh.P)(bh))
          }
          static credential(hh, bh) {
            return Ab._fromVerification(hh, bh)
          }
          static credentialFromResult(hh) {
            const bh = hh;
            return bV.credentialFromTaggedObject(bh)
          }
          static credentialFromError(hh) {
            return bV.credentialFromTaggedObject(hh.customData || {})
          }
          static credentialFromTaggedObject(hh) {
            let {
              _tokenResponse: bh
            } = hh;
            if (!bh) return null;
            const {
              phoneNumber: Bh,
              temporaryProof: xh
            } = bh;
            return Bh && xh ? Ab._fromTokenResponse(Bh, xh) : null
          }
        }

        function BV(hh, bh) {
          return bh ? kb(bh) : (Qh(hh._popupRedirectResolver, hh, "argument-error"), hh._popupRedirectResolver)
        }
        bV.PROVIDER_ID = "phone", bV.PHONE_SIGN_IN_METHOD = "phone";
        class xV extends qb {
          constructor(hh) {
            super("custom", "custom"), this.params = hh
          }
          _getIdTokenResponse(hh) {
            return Pb(hh, this._buildIdpRequest())
          }
          _linkToIdToken(hh, bh) {
            return Pb(hh, this._buildIdpRequest(bh))
          }
          _getReauthenticationResolver(hh) {
            return Pb(hh, this._buildIdpRequest())
          }
          _buildIdpRequest(hh) {
            const bh = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return hh && (bh.idToken = hh), bh
          }
        }

        function VV(hh) {
          return wB(hh.auth, new xV(hh), hh.bypassAuthState)
        }

        function kV(hh) {
          const {
            auth: bh,
            user: Bh
          } = hh;
          return Qh(Bh, bh, "internal-error"), mB(Bh, new xV(hh), hh.bypassAuthState)
        }
        async function OV(hh) {
          const {
            auth: bh,
            user: Bh
          } = hh;
          return Qh(Bh, bh, "internal-error"), XB(Bh, new xV(hh), hh.bypassAuthState)
        }
        class vV {
          constructor(hh, bh, Bh, xh) {
            let Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = hh, this.resolver = Bh, this.user = xh, this.bypassAuthState = Vh, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(bh) ? bh : [bh]
          }
          execute() {
            return new Promise((async (hh, bh) => {
              this.pendingPromise = {
                resolve: hh,
                reject: bh
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Bh) {
                this.reject(Bh)
              }
            }))
          }
          async onAuthEvent(hh) {
            const {
              urlResponse: bh,
              sessionId: Bh,
              postBody: xh,
              tenantId: Vh,
              error: kh,
              type: Oh
            } = hh;
            if (kh) return void this.reject(kh);
            const vh = {
              auth: this.auth,
              requestUri: bh,
              sessionId: Bh,
              tenantId: Vh || void 0,
              postBody: xh || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Oh)(vh))
            } catch (Zh) {
              this.reject(Zh)
            }
          }
          onError(hh) {
            this.reject(hh)
          }
          getIdpTask(hh) {
            switch (hh) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return VV;
              case "linkViaPopup":
              case "linkViaRedirect":
                return OV;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return kV;
              default:
                wh(this.auth, "internal-error")
            }
          }
          resolve(hh) {
            ph(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(hh), this.unregisterAndCleanUp()
          }
          reject(hh) {
            ph(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(hh), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const ZV = new Sh(2e3, 1e4);
        async function RV(hh, bh, Bh) {
          const xh = Sb(hh);
          ih(hh, bh, hB);
          const Vh = BV(xh, Bh);
          return new WV(xh, "signInViaPopup", bh, Vh).executeNotNull()
        }
        async function nV(hh, bh, Bh) {
          const Vh = (0, xh.P)(hh);
          ih(Vh.auth, bh, hB);
          const kh = BV(Vh.auth, Bh);
          return new WV(Vh.auth, "reauthViaPopup", bh, kh, Vh).executeNotNull()
        }
        async function oV(hh, bh, Bh) {
          const Vh = (0, xh.P)(hh);
          ih(Vh.auth, bh, hB);
          const kh = BV(Vh.auth, Bh);
          return new WV(Vh.auth, "linkViaPopup", bh, kh, Vh).executeNotNull()
        }
        class WV extends vV {
          constructor(hh, bh, Bh, xh, Vh) {
            super(hh, bh, xh, Vh), this.provider = Bh, this.authWindow = null, this.pollId = null, WV.currentPopupAction && WV.currentPopupAction.cancel(), WV.currentPopupAction = this
          }
          async executeNotNull() {
            const hh = await this.execute();
            return Qh(hh, this.auth, "internal-error"), hh
          }
          async onExecution() {
            ph(1 === this.filter.length, "Popup operations only handle one event");
            const hh = ix();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], hh), this.authWindow.associatedEvent = hh, this.resolver._originValidation(this.auth).catch((hh => {
              this.reject(hh)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (hh => {
              hh || this.reject(lh(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var hh;
            return (null === (hh = this.authWindow) || void 0 === hh ? void 0 : hh.associatedEvent) || null
          }
          cancel() {
            this.reject(lh(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, WV.currentPopupAction = null
          }
          pollUserCancellation() {
            const hh = () => {
              var bh, Bh;
              (null === (Bh = null === (bh = this.authWindow) || void 0 === bh ? void 0 : bh.window) || void 0 === Bh ? void 0 : Bh.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(lh(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(hh, ZV.get())
            };
            hh()
          }
        }
        WV.currentPopupAction = null;
        const TV = "pendingRedirect",
          HV = new Map;
        class tV extends vV {
          constructor(hh, bh) {
            super(hh, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], bh, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let hh = HV.get(this.auth._key());
            if (!hh) {
              try {
                const bh = await async function(hh, bh) {
                  const Bh = mV(bh),
                    xh = KV(hh);
                  if (!await xh._isAvailable()) return !1;
                  const Vh = "true" === await xh._get(Bh);
                  return await xh._remove(Bh), Vh
                }(this.resolver, this.auth) ? await super.execute() : null;
                hh = () => Promise.resolve(bh)
              } catch (bh) {
                hh = () => Promise.reject(bh)
              }
              HV.set(this.auth._key(), hh)
            }
            return this.bypassAuthState || HV.set(this.auth._key(), (() => Promise.resolve(null))), hh()
          }
          async onAuthEvent(hh) {
            if ("signInViaRedirect" === hh.type) return super.onAuthEvent(hh);
            if ("unknown" !== hh.type) {
              if (hh.eventId) {
                const bh = await this.auth._redirectUserForId(hh.eventId);
                if (bh) return this.user = bh, super.onAuthEvent(hh);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function fV(hh, bh) {
          return KV(hh)._set(mV(bh), "true")
        }

        function XV(hh, bh) {
          HV.set(hh._key(), bh)
        }

        function KV(hh) {
          return kb(hh._redirectPersistence)
        }

        function mV(hh) {
          return Zb(TV, hh.config.apiKey, hh.name)
        }

        function wV(hh, bh, Bh) {
          return async function(hh, bh, Bh) {
            const xh = Sb(hh);
            ih(hh, bh, hB), await xh._initializationPromise;
            const Vh = BV(xh, Bh);
            return await fV(Vh, xh), Vh._openRedirect(xh, bh, "signInViaRedirect")
          }(hh, bh, Bh)
        }

        function lV(hh, bh, Bh) {
          return async function(hh, bh, Bh) {
            const Vh = (0, xh.P)(hh);
            ih(Vh.auth, bh, hB), await Vh.auth._initializationPromise;
            const kh = BV(Vh.auth, Bh);
            await fV(kh, Vh.auth);
            const Oh = await QV(Vh);
            return kh._openRedirect(Vh.auth, bh, "reauthViaRedirect", Oh)
          }(hh, bh, Bh)
        }

        function CV(hh, bh, Bh) {
          return async function(hh, bh, Bh) {
            const Vh = (0, xh.P)(hh);
            ih(Vh.auth, bh, hB), await Vh.auth._initializationPromise;
            const kh = BV(Vh.auth, Bh);
            await KB(!1, Vh, bh.providerId), await fV(kh, Vh.auth);
            const Oh = await QV(Vh);
            return kh._openRedirect(Vh.auth, bh, "linkViaRedirect", Oh)
          }(hh, bh, Bh)
        }
        async function iV(hh, bh) {
          return await Sb(hh)._initializationPromise, YV(hh, bh, !1)
        }
        async function YV(hh, bh) {
          let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const xh = Sb(hh),
            Vh = BV(xh, bh),
            kh = new tV(xh, Vh, Bh),
            Oh = await kh.execute();
          return Oh && !Bh && (delete Oh.user._redirectEventId, await xh._persistUserIfCurrent(Oh.user), await xh._setRedirectUser(null, bh)), Oh
        }
        async function QV(hh) {
          const bh = ix(`${hh.uid}:::`);
          return hh._redirectEventId = bh, await hh.auth._setRedirectUser(hh), await hh.auth._persistUserIfCurrent(hh), bh
        }
        class LV {
          constructor(hh) {
            this.auth = hh, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(hh) {
            this.consumers.add(hh), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, hh) && (this.sendToConsumer(this.queuedRedirectEvent, hh), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(hh) {
            this.consumers.delete(hh)
          }
          onEvent(hh) {
            if (this.hasEventBeenHandled(hh)) return !1;
            let bh = !1;
            return this.consumers.forEach((Bh => {
              this.isEventForConsumer(hh, Bh) && (bh = !0, this.sendToConsumer(hh, Bh), this.saveEventToCache(hh))
            })), this.hasHandledPotentialRedirect || ! function(hh) {
              switch (hh.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return dV(hh);
                default:
                  return !1
              }
            }(hh) || (this.hasHandledPotentialRedirect = !0, bh || (this.queuedRedirectEvent = hh, bh = !0)), bh
          }
          sendToConsumer(hh, bh) {
            var Bh;
            if (hh.error && !dV(hh)) {
              const xh = (null === (Bh = hh.error.code) || void 0 === Bh ? void 0 : Bh.split("auth/")[1]) || "internal-error";
              bh.onError(lh(this.auth, xh))
            } else bh.onAuthEvent(hh)
          }
          isEventForConsumer(hh, bh) {
            const Bh = null === bh.eventId || !!hh.eventId && hh.eventId === bh.eventId;
            return bh.filter.includes(hh.type) && Bh
          }
          hasEventBeenHandled(hh) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(pV(hh))
          }
          saveEventToCache(hh) {
            this.cachedEventUids.add(pV(hh)), this.lastProcessedEventTime = Date.now()
          }
        }

        function pV(hh) {
          return [hh.type, hh.eventId, hh.sessionId, hh.tenantId].filter((hh => hh)).join("-")
        }

        function dV(hh) {
          let {
            type: bh,
            error: Bh
          } = hh;
          return "unknown" === bh && "auth/no-auth-event" === (null === Bh || void 0 === Bh ? void 0 : Bh.code)
        }
        const IV = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          JV = /^https?/;
        async function SV(hh) {
          if (hh.config.emulator) return;
          const {
            authorizedDomains: bh
          } = await async function(hh) {
            return qh(hh, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(hh);
          for (const xh of bh) try {
            if (aV(xh)) return
          } catch (Bh) {}
          wh(hh, "unauthorized-domain")
        }

        function aV(hh) {
          const bh = dh(),
            {
              protocol: Bh,
              hostname: xh
            } = new URL(bh);
          if (hh.startsWith("chrome-extension://")) {
            const Vh = new URL(hh);
            return "" === Vh.hostname && "" === xh ? "chrome-extension:" === Bh && hh.replace("chrome-extension://", "") === bh.replace("chrome-extension://", "") : "chrome-extension:" === Bh && Vh.hostname === xh
          }
          if (!JV.test(Bh)) return !1;
          if (IV.test(hh)) return xh === hh;
          const Vh = hh.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Vh + "|" + Vh + ")$", "i").test(xh)
        }
        const NV = new Sh(3e4, 6e4);

        function gV() {
          const hh = Qx().___jsl;
          if (null === hh || void 0 === hh ? void 0 : hh.H)
            for (const bh of Object.keys(hh.H))
              if (hh.H[bh].r = hh.H[bh].r || [], hh.H[bh].L = hh.H[bh].L || [], hh.H[bh].r = [...hh.H[bh].L], hh.CP)
                for (let Bh = 0; Bh < hh.CP.length; Bh++) hh.CP[Bh] = null
        }
        let FV = null;

        function sV(hh) {
          return FV = FV || function(hh) {
            return new Promise(((bh, Bh) => {
              var xh, Vh, kh;

              function Oh() {
                gV(), gapi.load("gapi.iframes", {
                  callback: () => {
                    bh(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    gV(), Bh(lh(hh, "network-request-failed"))
                  },
                  timeout: NV.get()
                })
              }
              if (null === (Vh = null === (xh = Qx().gapi) || void 0 === xh ? void 0 : xh.iframes) || void 0 === Vh ? void 0 : Vh.Iframe) bh(gapi.iframes.getContext());
              else {
                if (!(null === (kh = Qx().gapi) || void 0 === kh ? void 0 : kh.load)) {
                  const bh = Lb("iframefcb");
                  return Qx()[bh] = () => {
                    gapi.load ? Oh() : Bh(lh(hh, "network-request-failed"))
                  }, Qb(`https://apis.google.com/js/api.js?onload=${bh}`).catch((hh => Bh(hh)))
                }
                Oh()
              }
            })).catch((hh => {
              throw FV = null, hh
            }))
          }(hh), FV
        }
        const qV = new Sh(5e3, 15e3),
          zV = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          cV = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function DV(hh) {
          const bh = hh.config;
          Qh(bh.authDomain, hh, "auth-domain-config-required");
          const Bh = bh.emulator ? ah(bh, "emulator/auth/iframe") : `https://${hh.config.authDomain}/__/auth/iframe`,
            kh = {
              apiKey: bh.apiKey,
              appName: hh.name,
              v: Vh.h
            },
            Oh = cV.get(hh.config.apiHost);
          Oh && (kh.eid = Oh);
          const vh = hh._getFrameworks();
          return vh.length && (kh.fw = vh.join(",")), `${Bh}?${(0,xh.lb)(kh).slice(1)}`
        }
        const jV = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class eV {
          constructor(hh) {
            this.window = hh, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (hh) {}
          }
        }

        function GV(hh, bh, Bh) {
          let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Oh = Math.max((window.screen.availHeight - kh) / 2, 0).toString(),
            vh = Math.max((window.screen.availWidth - Vh) / 2, 0).toString();
          let Zh = "";
          const Rh = Object.assign(Object.assign({}, jV), {
              width: Vh.toString(),
              height: kh.toString(),
              top: Oh,
              left: vh
            }),
            nh = (0, xh.R)().toLowerCase();
          Bh && (Zh = Tb(nh) ? "_blank" : Bh), ob(nh) && (bh = bh || "http://localhost", Rh.scrollbars = "yes");
          const oh = Object.entries(Rh).reduce(((hh, bh) => {
            let [Bh, xh] = bh;
            return `${hh}${Bh}=${xh},`
          }), "");
          if (function() {
              var hh;
              return Kb(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.R)()) && !!(null === (hh = window.navigator) || void 0 === hh ? void 0 : hh.standalone)
            }(nh) && "_self" !== Zh) return function(hh, bh) {
            const Bh = document.createElement("a");
            Bh.href = hh, Bh.target = bh;
            const xh = document.createEvent("MouseEvent");
            xh.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Bh.dispatchEvent(xh)
          }(bh || "", Zh), new eV(null);
          const Wh = window.open(bh || "", Zh, oh);
          Qh(Wh, hh, "popup-blocked");
          try {
            Wh.focus()
          } catch (Th) {}
          return new eV(Wh)
        }
        const yV = "__/auth/handler",
          PV = "emulator/auth/handler",
          rV = encodeURIComponent("fac");
        async function UV(hh, bh, Bh, kh, Oh, vh) {
            Qh(hh.config.authDomain, hh, "auth-domain-config-required"), Qh(hh.config.apiKey, hh, "invalid-api-key");
            const Zh = {
              apiKey: hh.config.apiKey,
              appName: hh.name,
              authType: Bh,
              redirectUrl: kh,
              v: Vh.h,
              eventId: Oh
            };
            if (bh instanceof hB) {
              bh.setDefaultLanguage(hh.languageCode), Zh.providerId = bh.providerId || "", (0, xh.V)(bh.getCustomParameters()) || (Zh.customParameters = JSON.stringify(bh.getCustomParameters()));
              for (const [hh, bh] of Object.entries(vh || {})) Zh[hh] = bh
            }
            if (bh instanceof bB) {
              const hh = bh.getScopes().filter((hh => "" !== hh));
              hh.length > 0 && (Zh.scopes = hh.join(","))
            }
            hh.tenantId && (Zh.tid = hh.tenantId);
            const Rh = Zh;
            for (const xh of Object.keys(Rh)) void 0 === Rh[xh] && delete Rh[xh];
            const nh = await hh._getAppCheckToken(),
              oh = nh ? `#${rV}=${encodeURIComponent(nh)}` : "";
            return `${function(hh){let{config:bh}=hh;if(!bh.emulator)return`
            https: //${bh.authDomain}/${yV}`;return ah(bh,PV)}(hh)}?${(0,xh.lb)(Rh).slice(1)}${oh}`}const AV="webStorageSupport";const MV=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=lx,this._completeRedirectFn=YV,this._overrideRedirectResult=XV}async _openPopup(hh,bh,Bh,xh){var Vh;ph(null===(Vh=this.eventManagers[hh._key()])||void 0===Vh?void 0:Vh.manager,"_initialize() not called before _openPopup()");return GV(hh,await UV(hh,bh,Bh,dh(),xh),ix())}async _openRedirect(hh,bh,Bh,xh){await this._originValidation(hh);return function(hh){Qx().location.href=hh}(await UV(hh,bh,Bh,dh(),xh)),new Promise((()=>{}))}_initialize(hh){const bh=hh._key();if(this.eventManagers[bh]){const{manager:hh,promise:Bh}=this.eventManagers[bh];return hh?Promise.resolve(hh):(ph(Bh,"If manager is not set, promise should be"),Bh)}const Bh=this.initAndGetManager(hh);return this.eventManagers[bh]={promise:Bh},Bh.catch((()=>{delete this.eventManagers[bh]})),Bh}async initAndGetManager(hh){const bh=await async function(hh){const bh=await sV(hh),Bh=Qx().gapi;return Qh(Bh,hh,"internal-error"),bh.open({where:document.body,url:DV(hh),messageHandlersFilter:Bh.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:zV,dontclear:!0},(bh=>new Promise((async(Bh,xh)=>{await bh.restyle({setHideOnLeave:!1});const Vh=lh(hh,"network-request-failed"),kh=Qx().setTimeout((()=>{xh(Vh)}),qV.get());function Oh(){Qx().clearTimeout(kh),Bh(bh)}bh.ping(Oh).then(Oh,(()=>{xh(Vh)}))}))))}(hh),Bh=new LV(hh);return bh.register("authEvent",(bh=>{Qh(null===bh||void 0===bh?void 0:bh.authEvent,hh,"invalid-auth-event");return{status:Bh.onEvent(bh.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[hh._key()]={manager:Bh},this.iframes[hh._key()]=bh,Bh}_isIframeWebStorageSupported(hh,bh){this.iframes[hh._key()].send(AV,{type:AV},(Bh=>{var xh;const Vh=null===(xh=null===Bh||void 0===Bh?void 0:Bh[0])||void 0===xh?void 0:xh[AV];void 0!==Vh&&bh(!!Vh),wh(hh,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(hh){const bh=hh._key();return this.originValidationPromises[bh]||(this.originValidationPromises[bh]=SV(hh)),this.originValidationPromises[bh]}get _shouldInitProactively(){return mb()||Wb()||Kb()}};class EV{constructor(hh){this.factorId=hh}_process(hh,bh,Bh){switch(bh.type){case"enroll":return this._finalizeEnroll(hh,bh.credential,Bh);case"signin":return this._finalizeSignIn(hh,bh.credential);default:return Lh("unexpected MultiFactorSessionType")}}}class uV extends EV{constructor(hh){super("phone"),this.credential=hh}static _fromCredential(hh){return new uV(hh)}_finalizeEnroll(hh,bh,Bh){return function(hh,bh){return qh(hh,"POST","/v2/accounts/mfaEnrollment:finalize",sh(hh,bh))}(hh,{idToken:bh,displayName:Bh,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(hh,bh){return function(hh,bh){return qh(hh,"POST","/v2/accounts/mfaSignIn:finalize",sh(hh,bh))}(hh,{mfaPendingCredential:bh,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class hk{constructor(){}static assertion(hh){return uV._fromCredential(hh)}}hk.FACTOR_ID="phone";class bk{static assertionForEnrollment(hh,bh){return Bk._fromSecret(hh,bh)}static assertionForSignIn(hh,bh){return Bk._fromEnrollmentId(hh,bh)}static async generateSecret(hh){const bh=hh;Qh("undefined"!==typeof bh.auth,"internal-error");const Bh=await(xh=bh.auth,Vh={idToken:bh.credential,totpEnrollmentInfo:{}},qh(xh,"POST","/v2/accounts/mfaEnrollment:start",sh(xh,Vh)));var xh,Vh;return xk._fromStartTotpMfaEnrollmentResponse(Bh,bh.auth)}}bk.FACTOR_ID="totp";class Bk extends EV{constructor(hh,bh,Bh){super("totp"),this.otp=hh,this.enrollmentId=bh,this.secret=Bh}static _fromSecret(hh,bh){return new Bk(bh,void 0,hh)}static _fromEnrollmentId(hh,bh){return new Bk(bh,hh)}async _finalizeEnroll(hh,bh,Bh){return Qh("undefined"!==typeof this.secret,hh,"argument-error"),function(hh,bh){return qh(hh,"POST","/v2/accounts/mfaEnrollment:finalize",sh(hh,bh))}(hh,{idToken:bh,displayName:Bh,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(hh,bh){Qh(void 0!==this.enrollmentId&&void 0!==this.otp,hh,"argument-error");const Bh={verificationCode:this.otp};return function(hh,bh){return qh(hh,"POST","/v2/accounts/mfaSignIn:finalize",sh(hh,bh))}(hh,{mfaPendingCredential:bh,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Bh})}}class xk{constructor(hh,bh,Bh,xh,Vh,kh,Oh){this.sessionInfo=kh,this.auth=Oh,this.secretKey=hh,this.hashingAlgorithm=bh,this.codeLength=Bh,this.codeIntervalSeconds=xh,this.enrollmentCompletionDeadline=Vh}static _fromStartTotpMfaEnrollmentResponse(hh,bh){return new xk(hh.totpSessionInfo.sharedSecretKey,hh.totpSessionInfo.hashingAlgorithm,hh.totpSessionInfo.verificationCodeLength,hh.totpSessionInfo.periodSec,new Date(hh.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),hh.totpSessionInfo.sessionInfo,bh)}_makeTotpVerificationInfo(hh){return{sessionInfo:this.sessionInfo,verificationCode:hh}}generateQrCodeUrl(hh,bh){var Bh;let xh=!1;return(Vk(hh)||Vk(bh))&&(xh=!0),xh&&(Vk(hh)&&(hh=(null===(Bh=this.auth.currentUser)||void 0===Bh?void 0:Bh.email)||"unknownuser"),Vk(bh)&&(bh=this.auth.name)),`otpauth://totp/${bh}:${hh}?secret=${this.secretKey}&issuer=${bh}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Vk(hh){return"undefined"===typeof hh||0===(null===hh||void 0===hh?void 0:hh.length)}var kk="@firebase/auth",Ok="0.23.2";class vk{constructor(hh){this.auth=hh,this.internalListeners=new Map}getUid(){var hh;return this.assertAuthConfigured(),(null===(hh=this.auth.currentUser)||void 0===hh?void 0:hh.uid)||null}async getToken(hh){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(hh)}}addAuthTokenListener(hh){if(this.assertAuthConfigured(),this.internalListeners.has(hh))return;const bh=this.auth.onIdTokenChanged((bh=>{hh((null===bh||void 0===bh?void 0:bh.stsTokenManager.accessToken)||null)}));this.internalListeners.set(hh,bh),this.updateProactiveRefresh()}removeAuthTokenListener(hh){this.assertAuthConfigured();const bh=this.internalListeners.get(hh);bh&&(this.internalListeners.delete(hh),bh(),this.updateProactiveRefresh())}assertAuthConfigured(){Qh(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Zk=(0,xh.O)("authIdTokenMaxAge")||300;let Rk=null;const nk=hh=>async bh=>{const Bh=bh&&await bh.getIdTokenResult(),xh=Bh&&((new Date).getTime()-Date.parse(Bh.issuedAtTime))/1e3;if(xh&&xh>Zk)return;const Vh=null===Bh||void 0===Bh?void 0:Bh.token;Rk!==Vh&&(Rk=Vh,await fetch(hh,{method:Vh?"POST":"DELETE",headers:Vh?{Authorization:`Bearer ${Vh}`}:{}}))};function Wk(){let hh=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Vh.P)();const bh=(0,Vh.D)(hh,"auth");if(bh.isInitialized())return bh.getImmediate();const Bh=Nb(hh,{popupRedirectResolver:MV,persistence:[sx,mx,lx]}),kh=(0,xh.O)("authTokenSyncURL");if(kh){const hh=nk(kh);Vx(Bh,hh,(()=>hh(Bh.currentUser))),xx(Bh,(bh=>hh(bh)))}const Oh=(0,xh.L)("auth");return Oh&&gb(Bh,`http://${Oh}`),Bh}var Tk;Tk="Browser",(0,Vh.G)(new vh.g("auth",((hh,bh)=>{let{options:Bh}=bh;const xh=hh.getProvider("app").getImmediate(),Vh=hh.getProvider("heartbeat"),kh=hh.getProvider("app-check-internal"),{apiKey:Oh,authDomain:vh}=xh.options;Qh(Oh&&!Oh.includes(":"),"invalid-api-key",{appName:xh.name});const Zh={apiKey:Oh,authDomain:vh,clientPlatform:Tk,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:wb(Tk)},Rh=new Jb(xh,Vh,kh,Zh);return function(hh,bh){const Bh=(null===bh||void 0===bh?void 0:bh.persistence)||[],xh=(Array.isArray(Bh)?Bh:[Bh]).map(kb);(null===bh||void 0===bh?void 0:bh.errorMap)&&hh._updateErrorMap(bh.errorMap),hh._initializeWithPersistence(xh,null===bh||void 0===bh?void 0:bh.popupRedirectResolver)}(Rh,Bh),Rh}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((hh,bh,Bh)=>{hh.getProvider("auth-internal").initialize()}))),(0,Vh.G)(new vh.g("auth-internal",(hh=>(hh=>new vk(hh))(Sb(hh.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Vh.W)(kk,Ok,function(hh){switch(hh){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Tk)),(0,Vh.W)(kk,Ok,"esm2017")}};Object.freeze(modules);for(const hh in modules)Object.freeze(modules[hh]);
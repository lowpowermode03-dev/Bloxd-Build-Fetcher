/*! For license information please see 49qi7v.345.22004031.chunk.js.LICENSE.txt */
export const id = 345;
export const ids = [345];
export const modules = {
    44384: (KK, wK, iK) => {
        iK.r(wK), iK.d(wK, {
          ActionCodeOperation: () => vK,
          ActionCodeURL: () => nw,
          AuthCredential: () => Fw,
          AuthErrorCodes: () => cK,
          EmailAuthCredential: () => Tw,
          EmailAuthProvider: () => Ki,
          FacebookAuthProvider: () => Ai,
          FactorId: () => rK,
          GithubAuthProvider: () => Vi,
          GoogleAuthProvider: () => Xi,
          OAuthCredential: () => Ew,
          OAuthProvider: () => ai,
          OperationType: () => UK,
          PhoneAuthCredential: () => lw,
          PhoneAuthProvider: () => Aa,
          PhoneMultiFactorGenerator: () => aA,
          ProviderId: () => QK,
          RecaptchaVerifier: () => np,
          SAMLAuthProvider: () => Qi,
          SignInMethod: () => WK,
          TotpMultiFactorGenerator: () => AA,
          TotpSecret: () => VA,
          TwitterAuthProvider: () => Wi,
          applyActionCode: () => di,
          beforeAuthStateChanged: () => Vp,
          browserLocalPersistence: () => Ip,
          browserPopupRedirectResolver: () => wA,
          browserSessionPersistence: () => Hp,
          checkActionCode: () => fi,
          confirmPasswordReset: () => Oi,
          connectAuthEmulator: () => fw,
          createUserWithEmailAndPassword: () => oi,
          debugErrorMap: () => jK,
          deleteUser: () => vp,
          fetchSignInMethodsForEmail: () => zi,
          getAdditionalUserInfo: () => pp,
          getAuth: () => tA,
          getIdToken: () => mK,
          getIdTokenResult: () => TK,
          getMultiFactorResolver: () => tp,
          getRedirectResult: () => Na,
          inMemoryPersistence: () => Vw,
          indexedDBLocalPersistence: () => xp,
          initializeAuth: () => dw,
          initializeRecaptchaConfig: () => Ap,
          isSignInWithEmailLink: () => xi,
          linkWithCredential: () => Li,
          linkWithPhoneNumber: () => wa,
          linkWithPopup: () => ta,
          linkWithRedirect: () => ha,
          multiFactor: () => Pp,
          onAuthStateChanged: () => rp,
          onIdTokenChanged: () => Xp,
          parseActionCodeURL: () => Bw,
          prodErrorMap: () => tK,
          reauthenticateWithCredential: () => Hi,
          reauthenticateWithPhoneNumber: () => ia,
          reauthenticateWithPopup: () => ja,
          reauthenticateWithRedirect: () => Ha,
          reload: () => Kw,
          sendEmailVerification: () => Si,
          sendPasswordResetEmail: () => Mi,
          sendSignInLinkToEmail: () => Zi,
          setPersistence: () => ap,
          signInAnonymously: () => ji,
          signInWithCredential: () => Ii,
          signInWithCustomToken: () => Ni,
          signInWithEmailAndPassword: () => Fi,
          signInWithEmailLink: () => yi,
          signInWithPhoneNumber: () => Ka,
          signInWithPopup: () => sa,
          signInWithRedirect: () => La,
          signOut: () => Up,
          unlink: () => Pi,
          updateCurrentUser: () => Wp,
          updateEmail: () => Gi,
          updatePassword: () => Ei,
          updatePhoneNumber: () => aa,
          updateProfile: () => Ti,
          useDeviceLanguage: () => Qp,
          verifyBeforeUpdateEmail: () => mi,
          verifyPasswordResetCode: () => ei
        });
        var pK = iK(44374),
          aK = iK(44365);

        function AK(KK, wK) {
          var iK = {};
          for (var pK in KK) Object.prototype.hasOwnProperty.call(KK, pK) && wK.indexOf(pK) < 0 && (iK[pK] = KK[pK]);
          if (null != KK && "function" === typeof Object.getOwnPropertySymbols) {
            var aK = 0;
            for (pK = Object.getOwnPropertySymbols(KK); aK < pK.length; aK++) wK.indexOf(pK[aK]) < 0 && Object.prototype.propertyIsEnumerable.call(KK, pK[aK]) && (iK[pK[aK]] = KK[pK[aK]])
          }
          return iK
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var XK = iK(44376),
          VK = iK(44371);
        const rK = {
            PHONE: "phone",
            TOTP: "totp"
          },
          QK = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          WK = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          UK = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          vK = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function sK() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const jK = function() {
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
          tK = sK,
          RK = new pK.i("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          cK = {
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
          PK = new XK.d("@firebase/auth");

        function uK(KK) {
          if (PK.logLevel <= XK.c.ERROR) {
            for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
            PK.error(`Auth (${aK.f}): ${KK}`, ...iK)
          }
        }

        function YK(KK) {
          for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
          throw LK(KK, ...iK)
        }

        function qK(KK) {
          for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
          return LK(KK, ...iK)
        }

        function gK(KK, wK, iK) {
          const aK = Object.assign(Object.assign({}, tK()), {
            [wK]: iK
          });
          return new pK.i("auth", "Firebase", aK).create(wK, {
            appName: KK.name
          })
        }

        function IK(KK, wK, iK) {
          if (!(wK instanceof iK)) throw iK.name !== wK.constructor.name && YK(KK, "argument-error"), gK(KK, "argument-error", `Type of ${wK.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function LK(KK) {
          for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
          if ("string" !== typeof KK) {
            const wK = iK[0],
              pK = [...iK.slice(1)];
            return pK[0] && (pK[0].appName = KK.name), KK._errorFactory.create(wK, ...pK)
          }
          return RK.create(KK, ...iK)
        }

        function HK(KK, wK) {
          if (!KK) {
            for (var iK = arguments.length, pK = new Array(iK > 2 ? iK - 2 : 0), aK = 2; aK < iK; aK++) pK[aK - 2] = arguments[aK];
            throw LK(wK, ...pK)
          }
        }

        function hK(KK) {
          const wK = "INTERNAL ASSERTION FAILED: " + KK;
          throw uK(wK), new Error(wK)
        }

        function NK(KK, wK) {
          KK || hK(wK)
        }

        function bK() {
          var KK;
          return "undefined" !== typeof self && (null === (KK = self.location) || void 0 === KK ? void 0 : KK.href) || ""
        }

        function CK() {
          return "http:" === DK() || "https:" === DK()
        }

        function DK() {
          var KK;
          return "undefined" !== typeof self && (null === (KK = self.location) || void 0 === KK ? void 0 : KK.protocol) || null
        }
        class JK {
          constructor(KK, wK) {
            this.shortDelay = KK, this.longDelay = wK, NK(wK > KK, "Short delay should be less than long delay!"), this.isMobile = (0, pK.bb)() || (0, pK.db)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (CK() || (0, pK.R)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function MK(KK, wK) {
          NK(KK.emulator, "Emulator should always be set here");
          const {
            url: iK
          } = KK.emulator;
          return wK ? `${iK}${wK.startsWith("/")?wK.slice(1):wK}` : iK
        }
        class OK {
          static initialize(KK, wK, iK) {
            this.fetchImpl = KK, wK && (this.headersImpl = wK), iK && (this.responseImpl = iK)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void hK("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void hK("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void hK("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const dK = {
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
          fK = new JK(3e4, 6e4);

        function eK(KK, wK) {
          return KK.tenantId && !wK.tenantId ? Object.assign(Object.assign({}, wK), {
            tenantId: KK.tenantId
          }) : wK
        }
        async function oK(KK, wK, iK, aK) {
          return FK(KK, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let AK = {},
              XK = {};
            aK && ("GET" === wK ? XK = aK : AK = {
              body: JSON.stringify(aK)
            });
            const VK = (0, pK.kb)(Object.assign({
                key: KK.config.apiKey
              }, XK)).slice(1),
              rK = await KK._getAdditionalHeaders();
            return rK["Content-Type"] = "application/json", KK.languageCode && (rK["X-Firebase-Locale"] = KK.languageCode), OK.fetch()(xK(KK, KK.config.apiHost, iK, VK), Object.assign({
              method: wK,
              headers: rK,
              referrerPolicy: "no-referrer"
            }, AK))
          }))
        }
        async function FK(KK, wK, iK) {
          KK._canInitEmulator = !1;
          const aK = Object.assign(Object.assign({}, dK), wK);
          try {
            const wK = new yK(KK),
              pK = await Promise.race([iK(), wK.promise]);
            wK.clearNetworkTimeout();
            const AK = await pK.json();
            if ("needConfirmation" in AK) throw zK(KK, "account-exists-with-different-credential", AK);
            if (pK.ok && !("errorMessage" in AK)) return AK;
            {
              const wK = pK.ok ? AK.errorMessage : AK.error.message,
                [iK, XK] = wK.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === iK) throw zK(KK, "credential-already-in-use", AK);
              if ("EMAIL_EXISTS" === iK) throw zK(KK, "email-already-in-use", AK);
              if ("USER_DISABLED" === iK) throw zK(KK, "user-disabled", AK);
              const VK = aK[iK] || iK.toLowerCase().replace(/[_\s]+/g, "-");
              if (XK) throw gK(KK, VK, XK);
              YK(KK, VK)
            }
          } catch (AK) {
            if (AK instanceof pK.j) throw AK;
            YK(KK, "network-request-failed", {
              message: String(AK)
            })
          }
        }
        async function ZK(KK, wK, iK, pK) {
          let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const AK = await oK(KK, wK, iK, pK, aK);
          return "mfaPendingCredential" in AK && YK(KK, "multi-factor-auth-required", {
            _serverResponse: AK
          }), AK
        }

        function xK(KK, wK, iK, pK) {
          const aK = `${wK}${iK}?${pK}`;
          return KK.config.emulator ? MK(KK.config, aK) : `${KK.config.apiScheme}://${aK}`
        }
        class yK {
          constructor(KK) {
            this.auth = KK, this.timer = null, this.promise = new Promise(((KK, wK) => {
              this.timer = setTimeout((() => wK(qK(this.auth, "network-request-failed"))), fK.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function zK(KK, wK, iK) {
          const pK = {
            appName: KK.name
          };
          iK.email && (pK.email = iK.email), iK.phoneNumber && (pK.phoneNumber = iK.phoneNumber);
          const aK = qK(KK, wK, pK);
          return aK.customData._tokenResponse = iK, aK
        }

        function SK(KK) {
          if (KK) try {
            const wK = new Date(Number(KK));
            if (!isNaN(wK.getTime())) return wK.toUTCString()
          } catch (wK) {}
        }

        function mK(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, pK.N)(KK).getIdToken(wK)
        }
        async function TK(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const iK = (0, pK.N)(KK),
            aK = await iK.getIdToken(wK),
            AK = EK(aK);
          HK(AK && AK.exp && AK.auth_time && AK.iat, iK.auth, "internal-error");
          const XK = "object" === typeof AK.firebase ? AK.firebase : void 0,
            VK = null === XK || void 0 === XK ? void 0 : XK.sign_in_provider;
          return {
            claims: AK,
            token: aK,
            authTime: SK(GK(AK.auth_time)),
            issuedAtTime: SK(GK(AK.iat)),
            expirationTime: SK(GK(AK.exp)),
            signInProvider: VK || null,
            signInSecondFactor: (null === XK || void 0 === XK ? void 0 : XK.sign_in_second_factor) || null
          }
        }

        function GK(KK) {
          return 1e3 * Number(KK)
        }

        function EK(KK) {
          const [wK, iK, aK] = KK.split(".");
          if (void 0 === wK || void 0 === iK || void 0 === aK) return uK("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const KK = (0, pK.q)(iK);
            return KK ? JSON.parse(KK) : (uK("Failed to decode base64 JWT payload"), null)
          } catch (AK) {
            return uK("Caught error parsing JWT payload as JSON", null === AK || void 0 === AK ? void 0 : AK.toString()), null
          }
        }
        async function kK(KK, wK) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return wK;
          try {
            return await wK
          } catch (iK) {
            throw iK instanceof pK.j && function(KK) {
              let {
                code: wK
              } = KK;
              return "auth/user-disabled" === wK || "auth/user-token-expired" === wK
            }(iK) && KK.auth.currentUser === KK && await KK.auth.signOut(), iK
          }
        }
        class lK {
          constructor(KK) {
            this.user = KK, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(KK) {
            var wK;
            if (KK) {
              const KK = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), KK
            } {
              this.errorBackoff = 3e4;
              const KK = (null !== (wK = this.user.stsTokenManager.expirationTime) && void 0 !== wK ? wK : 0) - Date.now() - 3e5;
              return Math.max(0, KK)
            }
          }
          schedule() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const wK = this.getInterval(KK);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), wK)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (KK) {
              return void("auth/network-request-failed" === (null === KK || void 0 === KK ? void 0 : KK.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class nK {
          constructor(KK, wK) {
            this.createdAt = KK, this.lastLoginAt = wK, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = SK(this.lastLoginAt), this.creationTime = SK(this.createdAt)
          }
          _copy(KK) {
            this.createdAt = KK.createdAt, this.lastLoginAt = KK.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function BK(KK) {
          var wK;
          const iK = KK.auth,
            pK = await KK.getIdToken(),
            aK = await kK(KK, async function(KK, wK) {
              return oK(KK, "POST", "/v1/accounts:lookup", wK)
            }(iK, {
              idToken: pK
            }));
          HK(null === aK || void 0 === aK ? void 0 : aK.users.length, iK, "internal-error");
          const XK = aK.users[0];
          KK._notifyReloadListener(XK);
          const VK = (null === (wK = XK.providerUserInfo) || void 0 === wK ? void 0 : wK.length) ? XK.providerUserInfo.map((KK => {
            var {
              providerId: wK
            } = KK, iK = AK(KK, ["providerId"]);
            return {
              providerId: wK,
              uid: iK.rawId || "",
              displayName: iK.displayName || null,
              email: iK.email || null,
              phoneNumber: iK.phoneNumber || null,
              photoURL: iK.photoUrl || null
            }
          })) : [];
          const rK = (QK = KK.providerData, WK = VK, [...QK.filter((KK => !WK.some((wK => wK.providerId === KK.providerId)))), ...WK]);
          var QK, WK;
          const UK = KK.isAnonymous,
            vK = !(KK.email && XK.passwordHash) && !(null === rK || void 0 === rK ? void 0 : rK.length),
            sK = !!UK && vK,
            jK = {
              uid: XK.localId,
              displayName: XK.displayName || null,
              photoURL: XK.photoUrl || null,
              email: XK.email || null,
              emailVerified: XK.emailVerified || !1,
              phoneNumber: XK.phoneNumber || null,
              tenantId: XK.tenantId || null,
              providerData: rK,
              metadata: new nK(XK.createdAt, XK.lastLoginAt),
              isAnonymous: sK
            };
          Object.assign(KK, jK)
        }
        async function Kw(KK) {
          const wK = (0, pK.N)(KK);
          await BK(wK), await wK.auth._persistUserIfCurrent(wK), wK.auth._notifyListenersIfCurrent(wK)
        }
        class ww {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(KK) {
            HK(KK.idToken, "internal-error"), HK("undefined" !== typeof KK.idToken, "internal-error"), HK("undefined" !== typeof KK.refreshToken, "internal-error");
            const wK = "expiresIn" in KK && "undefined" !== typeof KK.expiresIn ? Number(KK.expiresIn) : function(KK) {
              const wK = EK(KK);
              return HK(wK, "internal-error"), HK("undefined" !== typeof wK.exp, "internal-error"), HK("undefined" !== typeof wK.iat, "internal-error"), Number(wK.exp) - Number(wK.iat)
            }(KK.idToken);
            this.updateTokensAndExpiration(KK.idToken, KK.refreshToken, wK)
          }
          async getToken(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return HK(!this.accessToken || this.refreshToken, KK, "user-token-expired"), wK || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(KK, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(KK, wK) {
            const {
              accessToken: iK,
              refreshToken: aK,
              expiresIn: AK
            } = await async function(KK, wK) {
              const iK = await FK(KK, {}, (async () => {
                const iK = (0, pK.kb)({
                    grant_type: "refresh_token",
                    refresh_token: wK
                  }).slice(1),
                  {
                    tokenApiHost: aK,
                    apiKey: AK
                  } = KK.config,
                  XK = xK(KK, aK, "/v1/token", `key=${AK}`),
                  VK = await KK._getAdditionalHeaders();
                return VK["Content-Type"] = "application/x-www-form-urlencoded", OK.fetch()(XK, {
                  method: "POST",
                  headers: VK,
                  body: iK
                })
              }));
              return {
                accessToken: iK.access_token,
                expiresIn: iK.expires_in,
                refreshToken: iK.refresh_token
              }
            }(KK, wK);
            this.updateTokensAndExpiration(iK, aK, Number(AK))
          }
          updateTokensAndExpiration(KK, wK, iK) {
            this.refreshToken = wK || null, this.accessToken = KK || null, this.expirationTime = Date.now() + 1e3 * iK
          }
          static fromJSON(KK, wK) {
            const {
              refreshToken: iK,
              accessToken: pK,
              expirationTime: aK
            } = wK, AK = new ww;
            return iK && (HK("string" === typeof iK, "internal-error", {
              appName: KK
            }), AK.refreshToken = iK), pK && (HK("string" === typeof pK, "internal-error", {
              appName: KK
            }), AK.accessToken = pK), aK && (HK("number" === typeof aK, "internal-error", {
              appName: KK
            }), AK.expirationTime = aK), AK
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(KK) {
            this.accessToken = KK.accessToken, this.refreshToken = KK.refreshToken, this.expirationTime = KK.expirationTime
          }
          _clone() {
            return Object.assign(new ww, this.toJSON())
          }
          _performRefresh() {
            return hK("not implemented")
          }
        }

        function iw(KK, wK) {
          HK("string" === typeof KK || "undefined" === typeof KK, "internal-error", {
            appName: wK
          })
        }
        class pw {
          constructor(KK) {
            var {
              uid: wK,
              auth: iK,
              stsTokenManager: pK
            } = KK, aK = AK(KK, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new lK(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = wK, this.auth = iK, this.stsTokenManager = pK, this.accessToken = pK.accessToken, this.displayName = aK.displayName || null, this.email = aK.email || null, this.emailVerified = aK.emailVerified || !1, this.phoneNumber = aK.phoneNumber || null, this.photoURL = aK.photoURL || null, this.isAnonymous = aK.isAnonymous || !1, this.tenantId = aK.tenantId || null, this.providerData = aK.providerData ? [...aK.providerData] : [], this.metadata = new nK(aK.createdAt || void 0, aK.lastLoginAt || void 0)
          }
          async getIdToken(KK) {
            const wK = await kK(this, this.stsTokenManager.getToken(this.auth, KK));
            return HK(wK, this.auth, "internal-error"), this.accessToken !== wK && (this.accessToken = wK, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), wK
          }
          getIdTokenResult(KK) {
            return TK(this, KK)
          }
          reload() {
            return Kw(this)
          }
          _assign(KK) {
            this !== KK && (HK(this.uid === KK.uid, this.auth, "internal-error"), this.displayName = KK.displayName, this.photoURL = KK.photoURL, this.email = KK.email, this.emailVerified = KK.emailVerified, this.phoneNumber = KK.phoneNumber, this.isAnonymous = KK.isAnonymous, this.tenantId = KK.tenantId, this.providerData = KK.providerData.map((KK => Object.assign({}, KK))), this.metadata._copy(KK.metadata), this.stsTokenManager._assign(KK.stsTokenManager))
          }
          _clone(KK) {
            const wK = new pw(Object.assign(Object.assign({}, this), {
              auth: KK,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return wK.metadata._copy(this.metadata), wK
          }
          _onReload(KK) {
            HK(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = KK, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(KK) {
            this.reloadListener ? this.reloadListener(KK) : this.reloadUserInfo = KK
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              iK = !1;
            KK.idToken && KK.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(KK), iK = !0), wK && await BK(this), await this.auth._persistUserIfCurrent(this), iK && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const KK = await this.getIdToken();
            return await kK(this, async function(KK, wK) {
              return oK(KK, "POST", "/v1/accounts:delete", wK)
            }(this.auth, {
              idToken: KK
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
              providerData: this.providerData.map((KK => Object.assign({}, KK))),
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
          static _fromJSON(KK, wK) {
            var iK, pK, aK, AK, XK, VK, rK, QK;
            const WK = null !== (iK = wK.displayName) && void 0 !== iK ? iK : void 0,
              UK = null !== (pK = wK.email) && void 0 !== pK ? pK : void 0,
              vK = null !== (aK = wK.phoneNumber) && void 0 !== aK ? aK : void 0,
              sK = null !== (AK = wK.photoURL) && void 0 !== AK ? AK : void 0,
              jK = null !== (XK = wK.tenantId) && void 0 !== XK ? XK : void 0,
              tK = null !== (VK = wK._redirectEventId) && void 0 !== VK ? VK : void 0,
              RK = null !== (rK = wK.createdAt) && void 0 !== rK ? rK : void 0,
              cK = null !== (QK = wK.lastLoginAt) && void 0 !== QK ? QK : void 0,
              {
                uid: PK,
                emailVerified: uK,
                isAnonymous: YK,
                providerData: qK,
                stsTokenManager: gK
              } = wK;
            HK(PK && gK, KK, "internal-error");
            const IK = ww.fromJSON(this.name, gK);
            HK("string" === typeof PK, KK, "internal-error"), iw(WK, KK.name), iw(UK, KK.name), HK("boolean" === typeof uK, KK, "internal-error"), HK("boolean" === typeof YK, KK, "internal-error"), iw(vK, KK.name), iw(sK, KK.name), iw(jK, KK.name), iw(tK, KK.name), iw(RK, KK.name), iw(cK, KK.name);
            const LK = new pw({
              uid: PK,
              auth: KK,
              email: UK,
              emailVerified: uK,
              displayName: WK,
              isAnonymous: YK,
              photoURL: sK,
              phoneNumber: vK,
              tenantId: jK,
              stsTokenManager: IK,
              createdAt: RK,
              lastLoginAt: cK
            });
            return qK && Array.isArray(qK) && (LK.providerData = qK.map((KK => Object.assign({}, KK)))), tK && (LK._redirectEventId = tK), LK
          }
          static async _fromIdTokenResponse(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const pK = new ww;
            pK.updateFromServerResponse(wK);
            const aK = new pw({
              uid: wK.localId,
              auth: KK,
              stsTokenManager: pK,
              isAnonymous: iK
            });
            return await BK(aK), aK
          }
        }
        const aw = new Map;

        function Aw(KK) {
          NK(KK instanceof Function, "Expected a class definition");
          let wK = aw.get(KK);
          return wK ? (NK(wK instanceof KK, "Instance stored in cache mismatched with class"), wK) : (wK = new KK, aw.set(KK, wK), wK)
        }
        class Xw {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(KK, wK) {
            this.storage[KK] = wK
          }
          async _get(KK) {
            const wK = this.storage[KK];
            return void 0 === wK ? null : wK
          }
          async _remove(KK) {
            delete this.storage[KK]
          }
          _addListener(KK, wK) {}
          _removeListener(KK, wK) {}
        }
        Xw.type = "NONE";
        const Vw = Xw;

        function rw(KK, wK, iK) {
          return `firebase:${KK}:${wK}:${iK}`
        }
        class Qw {
          constructor(KK, wK, iK) {
            this.persistence = KK, this.auth = wK, this.userKey = iK;
            const {
              config: pK,
              name: aK
            } = this.auth;
            this.fullUserKey = rw(this.userKey, pK.apiKey, aK), this.fullPersistenceKey = rw("persistence", pK.apiKey, aK), this.boundEventHandler = wK._onStorageEvent.bind(wK), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(KK) {
            return this.persistence._set(this.fullUserKey, KK.toJSON())
          }
          async getCurrentUser() {
            const KK = await this.persistence._get(this.fullUserKey);
            return KK ? pw._fromJSON(this.auth, KK) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(KK) {
            if (this.persistence === KK) return;
            const wK = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = KK, wK ? this.setCurrentUser(wK) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!wK.length) return new Qw(Aw(Vw), KK, iK);
            const pK = (await Promise.all(wK.map((async KK => {
              if (await KK._isAvailable()) return KK
            })))).filter((KK => KK));
            let aK = pK[0] || Aw(Vw);
            const AK = rw(iK, KK.config.apiKey, KK.name);
            let XK = null;
            for (const QK of wK) try {
              const wK = await QK._get(AK);
              if (wK) {
                const iK = pw._fromJSON(KK, wK);
                QK !== aK && (XK = iK), aK = QK;
                break
              }
            } catch (rK) {}
            const VK = pK.filter((KK => KK._shouldAllowMigration));
            return aK._shouldAllowMigration && VK.length ? (aK = VK[0], XK && await aK._set(AK, XK.toJSON()), await Promise.all(wK.map((async KK => {
              if (KK !== aK) try {
                await KK._remove(AK)
              } catch (rK) {}
            }))), new Qw(aK, KK, iK)) : new Qw(aK, KK, iK)
          }
        }

        function Ww(KK) {
          const wK = KK.toLowerCase();
          if (wK.includes("opera/") || wK.includes("opr/") || wK.includes("opios/")) return "Opera";
          if (jw(wK)) return "IEMobile";
          if (wK.includes("msie") || wK.includes("trident/")) return "IE";
          if (wK.includes("edge/")) return "Edge";
          if (Uw(wK)) return "Firefox";
          if (wK.includes("silk/")) return "Silk";
          if (Rw(wK)) return "Blackberry";
          if (Pw(wK)) return "Webos";
          if (vw(wK)) return "Safari";
          if ((wK.includes("chrome/") || sw(wK)) && !wK.includes("edge/")) return "Chrome";
          if (tw(wK)) return "Android";
          {
            const wK = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              iK = KK.match(wK);
            if (2 === (null === iK || void 0 === iK ? void 0 : iK.length)) return iK[1]
          }
          return "Other"
        }

        function Uw() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pK.Q)();
          return /firefox\//i.test(KK)
        }

        function vw() {
          const KK = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pK.Q)()).toLowerCase();
          return KK.includes("safari/") && !KK.includes("chrome/") && !KK.includes("crios/") && !KK.includes("android")
        }

        function sw() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pK.Q)();
          return /crios\//i.test(KK)
        }

        function jw() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pK.Q)();
          return /iemobile/i.test(KK)
        }

        function tw() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pK.Q)();
          return /android/i.test(KK)
        }

        function Rw() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pK.Q)();
          return /blackberry/i.test(KK)
        }

        function Pw() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pK.Q)();
          return /webos/i.test(KK)
        }

        function uw() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pK.Q)();
          return /iphone|ipad|ipod/i.test(KK) || /macintosh/i.test(KK) && /mobile/i.test(KK)
        }

        function Yw() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pK.Q)();
          return uw(KK) || tw(KK) || Pw(KK) || Rw(KK) || /windows phone/i.test(KK) || jw(KK)
        }

        function qw(KK) {
          let wK, iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (KK) {
            case "Browser":
              wK = Ww((0, pK.Q)());
              break;
            case "Worker":
              wK = `${Ww((0,pK.Q)())}-${KK}`;
              break;
            default:
              wK = KK
          }
          const AK = iK.length ? iK.join(",") : "FirebaseCore-web";
          return `${wK}/JsCore/${aK.f}/${AK}`
        }
        async function gw(KK, wK) {
          return oK(KK, "GET", "/v2/recaptchaConfig", eK(KK, wK))
        }

        function Iw(KK) {
          return void 0 !== KK && void 0 !== KK.getResponse
        }

        function Lw(KK) {
          return void 0 !== KK && void 0 !== KK.enterprise
        }
        class Hw {
          constructor(KK) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === KK.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = KK.recaptchaKey.split("/")[3], this.emailPasswordEnabled = KK.recaptchaEnforcementState.some((KK => "EMAIL_PASSWORD_PROVIDER" === KK.provider && "OFF" !== KK.enforcementState))
          }
        }

        function hw(KK) {
          return new Promise(((wK, iK) => {
            const pK = document.createElement("script");
            pK.setAttribute("src", KK), pK.onload = wK, pK.onerror = KK => {
                const wK = qK("internal-error");
                wK.customData = KK, iK(wK)
              }, pK.type = "text/javascript", pK.charset = "UTF-8",
              function() {
                var KK, wK;
                return null !== (wK = null === (KK = document.getElementsByTagName("head")) || void 0 === KK ? void 0 : KK[0]) && void 0 !== wK ? wK : document
              }().appendChild(pK)
          }))
        }

        function Nw(KK) {
          return `__${KK}${Math.floor(1e6*Math.random())}`
        }
        class bw {
          constructor(KK) {
            this.type = "recaptcha-enterprise", this.auth = Mw(KK)
          }
          async verify() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function iK(wK, iK, pK) {
              const aK = window.grecaptcha;
              Lw(aK) ? aK.enterprise.ready((() => {
                aK.enterprise.execute(wK, {
                  action: KK
                }).then((KK => {
                  iK(KK)
                })).catch((() => {
                  iK("NO_RECAPTCHA")
                }))
              })) : pK(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((KK, pK) => {
              (async function(KK) {
                if (!wK) {
                  if (null == KK.tenantId && null != KK._agentRecaptchaConfig) return KK._agentRecaptchaConfig.siteKey;
                  if (null != KK.tenantId && void 0 !== KK._tenantRecaptchaConfigs[KK.tenantId]) return KK._tenantRecaptchaConfigs[KK.tenantId].siteKey
                }
                return new Promise((async (wK, iK) => {
                  gw(KK, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((pK => {
                    if (void 0 !== pK.recaptchaKey) {
                      const iK = new Hw(pK);
                      return null == KK.tenantId ? KK._agentRecaptchaConfig = iK : KK._tenantRecaptchaConfigs[KK.tenantId] = iK, wK(iK.siteKey)
                    }
                    iK(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((KK => {
                    iK(KK)
                  }))
                }))
              })(this.auth).then((aK => {
                if (!wK && Lw(window.grecaptcha)) iK(aK, KK, pK);
                else {
                  if ("undefined" === typeof window) return void pK(new Error("RecaptchaVerifier is only supported in browser"));
                  hw("https://www.google.com/recaptcha/enterprise.js?render=" + aK).then((() => {
                    iK(aK, KK, pK)
                  })).catch((KK => {
                    pK(KK)
                  }))
                }
              })).catch((KK => {
                pK(KK)
              }))
            }))
          }
        }
        async function Cw(KK, wK, iK) {
          let pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const aK = new bw(KK);
          let AK;
          try {
            AK = await aK.verify(iK)
          } catch (VK) {
            AK = await aK.verify(iK, !0)
          }
          const XK = Object.assign({}, wK);
          return pK ? Object.assign(XK, {
            captchaResp: AK
          }) : Object.assign(XK, {
            captchaResponse: AK
          }), Object.assign(XK, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(XK, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), XK
        }
        class Dw {
          constructor(KK) {
            this.auth = KK, this.queue = []
          }
          pushCallback(KK, wK) {
            const iK = wK => new Promise(((iK, pK) => {
              try {
                iK(KK(wK))
              } catch (aK) {
                pK(aK)
              }
            }));
            iK.onAbort = wK, this.queue.push(iK);
            const pK = this.queue.length - 1;
            return () => {
              this.queue[pK] = () => Promise.resolve()
            }
          }
          async runMiddleware(KK) {
            if (this.auth.currentUser === KK) return;
            const wK = [];
            try {
              for (const iK of this.queue) await iK(KK), iK.onAbort && wK.push(iK.onAbort)
            } catch (iK) {
              wK.reverse();
              for (const KK of wK) try {
                KK()
              } catch (pK) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === iK || void 0 === iK ? void 0 : iK.message
              })
            }
          }
        }
        class Jw {
          constructor(KK, wK, iK, pK) {
            this.app = KK, this.heartbeatServiceProvider = wK, this.appCheckServiceProvider = iK, this.config = pK, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Ow(this), this.idTokenSubscription = new Ow(this), this.beforeStateQueue = new Dw(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = RK, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = KK.name, this.clientVersion = pK.sdkClientVersion
          }
          _initializeWithPersistence(KK, wK) {
            return wK && (this._popupRedirectResolver = Aw(wK)), this._initializationPromise = this.queue((async () => {
              var iK, pK;
              if (!this._deleted && (this.persistenceManager = await Qw.create(this, KK), !this._deleted)) {
                if (null === (iK = this._popupRedirectResolver) || void 0 === iK ? void 0 : iK._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (aK) {}
                await this.initializeCurrentUser(wK), this.lastNotifiedUid = (null === (pK = this.currentUser) || void 0 === pK ? void 0 : pK.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const KK = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || KK ? this.currentUser && KK && this.currentUser.uid === KK.uid ? (this._currentUser._assign(KK), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(KK, !0) : void 0
          }
          async initializeCurrentUser(KK) {
            var wK;
            const iK = await this.assertedPersistence.getCurrentUser();
            let pK = iK,
              aK = !1;
            if (KK && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const iK = null === (wK = this.redirectUser) || void 0 === wK ? void 0 : wK._redirectEventId,
                AK = null === pK || void 0 === pK ? void 0 : pK._redirectEventId,
                XK = await this.tryRedirectSignIn(KK);
              iK && iK !== AK || !(null === XK || void 0 === XK ? void 0 : XK.user) || (pK = XK.user, aK = !0)
            }
            if (!pK) return this.directlySetCurrentUser(null);
            if (!pK._redirectEventId) {
              if (aK) try {
                await this.beforeStateQueue.runMiddleware(pK)
              } catch (AK) {
                pK = iK, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(AK)))
              }
              return pK ? this.reloadAndSetCurrentUserOrClear(pK) : this.directlySetCurrentUser(null)
            }
            return HK(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === pK._redirectEventId ? this.directlySetCurrentUser(pK) : this.reloadAndSetCurrentUserOrClear(pK)
          }
          async tryRedirectSignIn(KK) {
            let wK = null;
            try {
              wK = await this._popupRedirectResolver._completeRedirectFn(this, KK, !0)
            } catch (iK) {
              await this._setRedirectUser(null)
            }
            return wK
          }
          async reloadAndSetCurrentUserOrClear(KK) {
            try {
              await BK(KK)
            } catch (wK) {
              if ("auth/network-request-failed" !== (null === wK || void 0 === wK ? void 0 : wK.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(KK)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const KK = navigator;
              return KK.languages && KK.languages[0] || KK.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(KK) {
            const wK = KK ? (0, pK.N)(KK) : null;
            return wK && HK(wK.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(wK && wK._clone(this))
          }
          async _updateCurrentUser(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return KK && HK(this.tenantId === KK.tenantId, this, "tenant-id-mismatch"), wK || await this.beforeStateQueue.runMiddleware(KK), this.queue((async () => {
              await this.directlySetCurrentUser(KK), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(KK) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Aw(KK))
            }))
          }
          async initializeRecaptchaConfig() {
            const KK = await gw(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              wK = new Hw(KK);
            if (null == this.tenantId ? this._agentRecaptchaConfig = wK : this._tenantRecaptchaConfigs[this.tenantId] = wK, wK.emailPasswordEnabled) {
              new bw(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(KK) {
            this._errorFactory = new pK.i("auth", "Firebase", KK())
          }
          onAuthStateChanged(KK, wK, iK) {
            return this.registerStateListener(this.authStateSubscription, KK, wK, iK)
          }
          beforeAuthStateChanged(KK, wK) {
            return this.beforeStateQueue.pushCallback(KK, wK)
          }
          onIdTokenChanged(KK, wK, iK) {
            return this.registerStateListener(this.idTokenSubscription, KK, wK, iK)
          }
          toJSON() {
            var KK;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (KK = this._currentUser) || void 0 === KK ? void 0 : KK.toJSON()
            }
          }
          async _setRedirectUser(KK, wK) {
            const iK = await this.getOrInitRedirectPersistenceManager(wK);
            return null === KK ? iK.removeCurrentUser() : iK.setCurrentUser(KK)
          }
          async getOrInitRedirectPersistenceManager(KK) {
            if (!this.redirectPersistenceManager) {
              const wK = KK && Aw(KK) || this._popupRedirectResolver;
              HK(wK, this, "argument-error"), this.redirectPersistenceManager = await Qw.create(this, [Aw(wK._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(KK) {
            var wK, iK;
            return this._isInitialized && await this.queue((async () => {})), (null === (wK = this._currentUser) || void 0 === wK ? void 0 : wK._redirectEventId) === KK ? this._currentUser : (null === (iK = this.redirectUser) || void 0 === iK ? void 0 : iK._redirectEventId) === KK ? this.redirectUser : null
          }
          async _persistUserIfCurrent(KK) {
            if (KK === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(KK)))
          }
          _notifyListenersIfCurrent(KK) {
            KK === this.currentUser && this.notifyAuthListeners()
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
            var KK, wK;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const iK = null !== (wK = null === (KK = this.currentUser) || void 0 === KK ? void 0 : KK.uid) && void 0 !== wK ? wK : null;
            this.lastNotifiedUid !== iK && (this.lastNotifiedUid = iK, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(KK, wK, iK, pK) {
            if (this._deleted) return () => {};
            const aK = "function" === typeof wK ? wK : wK.next.bind(wK),
              AK = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return HK(AK, this, "internal-error"), AK.then((() => aK(this.currentUser))), "function" === typeof wK ? KK.addObserver(wK, iK, pK) : KK.addObserver(wK)
          }
          async directlySetCurrentUser(KK) {
            this.currentUser && this.currentUser !== KK && this._currentUser._stopProactiveRefresh(), KK && this.isProactiveRefreshEnabled && KK._startProactiveRefresh(), this.currentUser = KK, KK ? await this.assertedPersistence.setCurrentUser(KK) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(KK) {
            return this.operations = this.operations.then(KK, KK), this.operations
          }
          get assertedPersistence() {
            return HK(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(KK) {
            KK && !this.frameworks.includes(KK) && (this.frameworks.push(KK), this.frameworks.sort(), this.clientVersion = qw(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var KK;
            const wK = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (wK["X-Firebase-gmpid"] = this.app.options.appId);
            const iK = await (null === (KK = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === KK ? void 0 : KK.getHeartbeatsHeader());
            iK && (wK["X-Firebase-Client"] = iK);
            const pK = await this._getAppCheckToken();
            return pK && (wK["X-Firebase-AppCheck"] = pK), wK
          }
          async _getAppCheckToken() {
            var KK;
            const wK = await (null === (KK = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === KK ? void 0 : KK.getToken());
            return (null === wK || void 0 === wK ? void 0 : wK.error) && function(KK) {
              if (PK.logLevel <= XK.c.WARN) {
                for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
                PK.warn(`Auth (${aK.f}): ${KK}`, ...iK)
              }
            }(`Error while retrieving App Check token: ${wK.error}`), null === wK || void 0 === wK ? void 0 : wK.token
          }
        }

        function Mw(KK) {
          return (0, pK.N)(KK)
        }
        class Ow {
          constructor(KK) {
            this.auth = KK, this.observer = null, this.addObserver = (0, pK.x)((KK => this.observer = KK))
          }
          get next() {
            return HK(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function dw(KK, wK) {
          const iK = (0, aK.o)(KK, "auth");
          if (iK.isInitialized()) {
            const KK = iK.getImmediate(),
              aK = iK.getOptions();
            if ((0, pK.B)(aK, null !== wK && void 0 !== wK ? wK : {})) return KK;
            YK(KK, "already-initialized")
          }
          return iK.initialize({
            options: wK
          })
        }

        function fw(KK, wK, iK) {
          const pK = Mw(KK);
          HK(pK._canInitEmulator, pK, "emulator-config-failed"), HK(/^https?:\/\//.test(wK), pK, "invalid-emulator-scheme");
          const aK = !!(null === iK || void 0 === iK ? void 0 : iK.disableWarnings),
            AK = ew(wK),
            {
              host: XK,
              port: VK
            } = function(KK) {
              const wK = ew(KK),
                iK = /(\/\/)?([^?#/]+)/.exec(KK.substr(wK.length));
              if (!iK) return {
                host: "",
                port: null
              };
              const pK = iK[2].split("@").pop() || "",
                aK = /^(\[[^\]]+\])(:|$)/.exec(pK);
              if (aK) {
                const KK = aK[1];
                return {
                  host: KK,
                  port: ow(pK.substr(KK.length + 1))
                }
              } {
                const [KK, wK] = pK.split(":");
                return {
                  host: KK,
                  port: ow(wK)
                }
              }
            }(wK),
            rK = null === VK ? "" : `:${VK}`;
          pK.config.emulator = {
            url: `${AK}//${XK}${rK}/`
          }, pK.settings.appVerificationDisabledForTesting = !0, pK.emulatorConfig = Object.freeze({
            host: XK,
            port: VK,
            protocol: AK.replace(":", ""),
            options: Object.freeze({
              disableWarnings: aK
            })
          }), aK || function() {
            function KK() {
              const KK = document.createElement("p"),
                wK = KK.style;
              KK.innerText = "Running in emulator mode. Do not use with production credentials.", wK.position = "fixed", wK.width = "100%", wK.backgroundColor = "#ffffff", wK.border = ".1em solid #000000", wK.color = "#b50000", wK.bottom = "0px", wK.left = "0px", wK.margin = "0px", wK.zIndex = "10000", wK.textAlign = "center", KK.classList.add("firebase-emulator-warning"), document.body.appendChild(KK)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", KK) : KK())
          }()
        }

        function ew(KK) {
          const wK = KK.indexOf(":");
          return wK < 0 ? "" : KK.substr(0, wK + 1)
        }

        function ow(KK) {
          if (!KK) return null;
          const wK = Number(KK);
          return isNaN(wK) ? null : wK
        }
        class Fw {
          constructor(KK, wK) {
            this.providerId = KK, this.signInMethod = wK
          }
          toJSON() {
            return hK("not implemented")
          }
          _getIdTokenResponse(KK) {
            return hK("not implemented")
          }
          _linkToIdToken(KK, wK) {
            return hK("not implemented")
          }
          _getReauthenticationResolver(KK) {
            return hK("not implemented")
          }
        }
        async function Zw(KK, wK) {
          return oK(KK, "POST", "/v1/accounts:resetPassword", eK(KK, wK))
        }
        async function xw(KK, wK) {
          return oK(KK, "POST", "/v1/accounts:update", wK)
        }
        async function yw(KK, wK) {
          return ZK(KK, "POST", "/v1/accounts:signInWithPassword", eK(KK, wK))
        }
        async function zw(KK, wK) {
          return oK(KK, "POST", "/v1/accounts:sendOobCode", eK(KK, wK))
        }
        async function Sw(KK, wK) {
          return zw(KK, wK)
        }
        async function mw(KK, wK) {
          return zw(KK, wK)
        }
        class Tw extends Fw {
          constructor(KK, wK, iK) {
            let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", iK), this._email = KK, this._password = wK, this._tenantId = pK
          }
          static _fromEmailAndPassword(KK, wK) {
            return new Tw(KK, wK, "password")
          }
          static _fromEmailAndCode(KK, wK) {
            return new Tw(KK, wK, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(KK) {
            const wK = "string" === typeof KK ? JSON.parse(KK) : KK;
            if ((null === wK || void 0 === wK ? void 0 : wK.email) && (null === wK || void 0 === wK ? void 0 : wK.password)) {
              if ("password" === wK.signInMethod) return this._fromEmailAndPassword(wK.email, wK.password);
              if ("emailLink" === wK.signInMethod) return this._fromEmailAndCode(wK.email, wK.password, wK.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(KK) {
            var wK;
            switch (this.signInMethod) {
              case "password":
                const iK = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (wK = KK._getRecaptchaConfig()) || void 0 === wK ? void 0 : wK.emailPasswordEnabled) {
                  const wK = await Cw(KK, iK, "signInWithPassword");
                  return yw(KK, wK)
                }
                return yw(KK, iK).catch((async wK => {
                  if ("auth/missing-recaptcha-token" === wK.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const wK = await Cw(KK, iK, "signInWithPassword");
                    return yw(KK, wK)
                  }
                  return Promise.reject(wK)
                }));
              case "emailLink":
                return async function(KK, wK) {
                  return ZK(KK, "POST", "/v1/accounts:signInWithEmailLink", eK(KK, wK))
                }(KK, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                YK(KK, "internal-error")
            }
          }
          async _linkToIdToken(KK, wK) {
            switch (this.signInMethod) {
              case "password":
                return xw(KK, {
                  idToken: wK,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(KK, wK) {
                  return ZK(KK, "POST", "/v1/accounts:signInWithEmailLink", eK(KK, wK))
                }(KK, {
                  idToken: wK,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                YK(KK, "internal-error")
            }
          }
          _getReauthenticationResolver(KK) {
            return this._getIdTokenResponse(KK)
          }
        }
        async function Gw(KK, wK) {
          return ZK(KK, "POST", "/v1/accounts:signInWithIdp", eK(KK, wK))
        }
        class Ew extends Fw {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(KK) {
            const wK = new Ew(KK.providerId, KK.signInMethod);
            return KK.idToken || KK.accessToken ? (KK.idToken && (wK.idToken = KK.idToken), KK.accessToken && (wK.accessToken = KK.accessToken), KK.nonce && !KK.pendingToken && (wK.nonce = KK.nonce), KK.pendingToken && (wK.pendingToken = KK.pendingToken)) : KK.oauthToken && KK.oauthTokenSecret ? (wK.accessToken = KK.oauthToken, wK.secret = KK.oauthTokenSecret) : YK("argument-error"), wK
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
          static fromJSON(KK) {
            const wK = "string" === typeof KK ? JSON.parse(KK) : KK,
              {
                providerId: iK,
                signInMethod: pK
              } = wK,
              aK = AK(wK, ["providerId", "signInMethod"]);
            if (!iK || !pK) return null;
            const XK = new Ew(iK, pK);
            return XK.idToken = aK.idToken || void 0, XK.accessToken = aK.accessToken || void 0, XK.secret = aK.secret, XK.nonce = aK.nonce, XK.pendingToken = aK.pendingToken || null, XK
          }
          _getIdTokenResponse(KK) {
            return Gw(KK, this.buildRequest())
          }
          _linkToIdToken(KK, wK) {
            const iK = this.buildRequest();
            return iK.idToken = wK, Gw(KK, iK)
          }
          _getReauthenticationResolver(KK) {
            const wK = this.buildRequest();
            return wK.autoCreate = !1, Gw(KK, wK)
          }
          buildRequest() {
            const KK = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) KK.pendingToken = this.pendingToken;
            else {
              const wK = {};
              this.idToken && (wK.id_token = this.idToken), this.accessToken && (wK.access_token = this.accessToken), this.secret && (wK.oauth_token_secret = this.secret), wK.providerId = this.providerId, this.nonce && !this.pendingToken && (wK.nonce = this.nonce), KK.postBody = (0, pK.kb)(wK)
            }
            return KK
          }
        }
        const kw = {
          USER_NOT_FOUND: "user-not-found"
        };
        class lw extends Fw {
          constructor(KK) {
            super("phone", "phone"), this.params = KK
          }
          static _fromVerification(KK, wK) {
            return new lw({
              verificationId: KK,
              verificationCode: wK
            })
          }
          static _fromTokenResponse(KK, wK) {
            return new lw({
              phoneNumber: KK,
              temporaryProof: wK
            })
          }
          _getIdTokenResponse(KK) {
            return async function(KK, wK) {
              return ZK(KK, "POST", "/v1/accounts:signInWithPhoneNumber", eK(KK, wK))
            }(KK, this._makeVerificationRequest())
          }
          _linkToIdToken(KK, wK) {
            return async function(KK, wK) {
              const iK = await ZK(KK, "POST", "/v1/accounts:signInWithPhoneNumber", eK(KK, wK));
              if (iK.temporaryProof) throw zK(KK, "account-exists-with-different-credential", iK);
              return iK
            }(KK, Object.assign({
              idToken: wK
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(KK) {
            return async function(KK, wK) {
              return ZK(KK, "POST", "/v1/accounts:signInWithPhoneNumber", eK(KK, Object.assign(Object.assign({}, wK), {
                operation: "REAUTH"
              })), kw)
            }(KK, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: KK,
              phoneNumber: wK,
              verificationId: iK,
              verificationCode: pK
            } = this.params;
            return KK && wK ? {
              temporaryProof: KK,
              phoneNumber: wK
            } : {
              sessionInfo: iK,
              code: pK
            }
          }
          toJSON() {
            const KK = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (KK.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (KK.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (KK.verificationCode = this.params.verificationCode), this.params.verificationId && (KK.verificationId = this.params.verificationId), KK
          }
          static fromJSON(KK) {
            "string" === typeof KK && (KK = JSON.parse(KK));
            const {
              verificationId: wK,
              verificationCode: iK,
              phoneNumber: pK,
              temporaryProof: aK
            } = KK;
            return iK || wK || pK || aK ? new lw({
              verificationId: wK,
              verificationCode: iK,
              phoneNumber: pK,
              temporaryProof: aK
            }) : null
          }
        }
        class nw {
          constructor(KK) {
            var wK, iK, aK, AK, XK, VK;
            const rK = (0, pK.gb)((0, pK.C)(KK)),
              QK = null !== (wK = rK.apiKey) && void 0 !== wK ? wK : null,
              WK = null !== (iK = rK.oobCode) && void 0 !== iK ? iK : null,
              UK = function(KK) {
                switch (KK) {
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
              }(null !== (aK = rK.mode) && void 0 !== aK ? aK : null);
            HK(QK && WK && UK, "argument-error"), this.apiKey = QK, this.operation = UK, this.code = WK, this.continueUrl = null !== (AK = rK.continueUrl) && void 0 !== AK ? AK : null, this.languageCode = null !== (XK = rK.languageCode) && void 0 !== XK ? XK : null, this.tenantId = null !== (VK = rK.tenantId) && void 0 !== VK ? VK : null
          }
          static parseLink(KK) {
            const wK = function(KK) {
              const wK = (0, pK.gb)((0, pK.C)(KK)).link,
                iK = wK ? (0, pK.gb)((0, pK.C)(wK)).deep_link_id : null,
                aK = (0, pK.gb)((0, pK.C)(KK)).deep_link_id;
              return (aK ? (0, pK.gb)((0, pK.C)(aK)).link : null) || aK || iK || wK || KK
            }(KK);
            try {
              return new nw(wK)
            } catch (iK) {
              return null
            }
          }
        }

        function Bw(KK) {
          return nw.parseLink(KK)
        }
        class Ki {
          constructor() {
            this.providerId = Ki.PROVIDER_ID
          }
          static credential(KK, wK) {
            return Tw._fromEmailAndPassword(KK, wK)
          }
          static credentialWithLink(KK, wK) {
            const iK = nw.parseLink(wK);
            return HK(iK, "argument-error"), Tw._fromEmailAndCode(KK, iK.code, iK.tenantId)
          }
        }
        Ki.PROVIDER_ID = "password", Ki.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", Ki.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class wi {
          constructor(KK) {
            this.providerId = KK, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(KK) {
            this.defaultLanguageCode = KK
          }
          setCustomParameters(KK) {
            return this.customParameters = KK, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class ii extends wi {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(KK) {
            return this.scopes.includes(KK) || this.scopes.push(KK), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class ai extends ii {
          static credentialFromJSON(KK) {
            const wK = "string" === typeof KK ? JSON.parse(KK) : KK;
            return HK("providerId" in wK && "signInMethod" in wK, "argument-error"), Ew._fromParams(wK)
          }
          credential(KK) {
            return this._credential(Object.assign(Object.assign({}, KK), {
              nonce: KK.rawNonce
            }))
          }
          _credential(KK) {
            return HK(KK.idToken || KK.accessToken, "argument-error"), Ew._fromParams(Object.assign(Object.assign({}, KK), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(KK) {
            return ai.oauthCredentialFromTaggedObject(KK)
          }
          static credentialFromError(KK) {
            return ai.oauthCredentialFromTaggedObject(KK.customData || {})
          }
          static oauthCredentialFromTaggedObject(KK) {
            let {
              _tokenResponse: wK
            } = KK;
            if (!wK) return null;
            const {
              oauthIdToken: iK,
              oauthAccessToken: pK,
              oauthTokenSecret: aK,
              pendingToken: AK,
              nonce: XK,
              providerId: VK
            } = wK;
            if (!pK && !aK && !iK && !AK) return null;
            if (!VK) return null;
            try {
              return new ai(VK)._credential({
                idToken: iK,
                accessToken: pK,
                nonce: XK,
                pendingToken: AK
              })
            } catch (rK) {
              return null
            }
          }
        }
        class Ai extends ii {
          constructor() {
            super("facebook.com")
          }
          static credential(KK) {
            return Ew._fromParams({
              providerId: Ai.PROVIDER_ID,
              signInMethod: Ai.FACEBOOK_SIGN_IN_METHOD,
              accessToken: KK
            })
          }
          static credentialFromResult(KK) {
            return Ai.credentialFromTaggedObject(KK)
          }
          static credentialFromError(KK) {
            return Ai.credentialFromTaggedObject(KK.customData || {})
          }
          static credentialFromTaggedObject(KK) {
            let {
              _tokenResponse: wK
            } = KK;
            if (!wK || !("oauthAccessToken" in wK)) return null;
            if (!wK.oauthAccessToken) return null;
            try {
              return Ai.credential(wK.oauthAccessToken)
            } catch (iK) {
              return null
            }
          }
        }
        Ai.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Ai.PROVIDER_ID = "facebook.com";
        class Xi extends ii {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(KK, wK) {
            return Ew._fromParams({
              providerId: Xi.PROVIDER_ID,
              signInMethod: Xi.GOOGLE_SIGN_IN_METHOD,
              idToken: KK,
              accessToken: wK
            })
          }
          static credentialFromResult(KK) {
            return Xi.credentialFromTaggedObject(KK)
          }
          static credentialFromError(KK) {
            return Xi.credentialFromTaggedObject(KK.customData || {})
          }
          static credentialFromTaggedObject(KK) {
            let {
              _tokenResponse: wK
            } = KK;
            if (!wK) return null;
            const {
              oauthIdToken: iK,
              oauthAccessToken: pK
            } = wK;
            if (!iK && !pK) return null;
            try {
              return Xi.credential(iK, pK)
            } catch (aK) {
              return null
            }
          }
        }
        Xi.GOOGLE_SIGN_IN_METHOD = "google.com", Xi.PROVIDER_ID = "google.com";
        class Vi extends ii {
          constructor() {
            super("github.com")
          }
          static credential(KK) {
            return Ew._fromParams({
              providerId: Vi.PROVIDER_ID,
              signInMethod: Vi.GITHUB_SIGN_IN_METHOD,
              accessToken: KK
            })
          }
          static credentialFromResult(KK) {
            return Vi.credentialFromTaggedObject(KK)
          }
          static credentialFromError(KK) {
            return Vi.credentialFromTaggedObject(KK.customData || {})
          }
          static credentialFromTaggedObject(KK) {
            let {
              _tokenResponse: wK
            } = KK;
            if (!wK || !("oauthAccessToken" in wK)) return null;
            if (!wK.oauthAccessToken) return null;
            try {
              return Vi.credential(wK.oauthAccessToken)
            } catch (iK) {
              return null
            }
          }
        }
        Vi.GITHUB_SIGN_IN_METHOD = "github.com", Vi.PROVIDER_ID = "github.com";
        class ri extends Fw {
          constructor(KK, wK) {
            super(KK, KK), this.pendingToken = wK
          }
          _getIdTokenResponse(KK) {
            return Gw(KK, this.buildRequest())
          }
          _linkToIdToken(KK, wK) {
            const iK = this.buildRequest();
            return iK.idToken = wK, Gw(KK, iK)
          }
          _getReauthenticationResolver(KK) {
            const wK = this.buildRequest();
            return wK.autoCreate = !1, Gw(KK, wK)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(KK) {
            const wK = "string" === typeof KK ? JSON.parse(KK) : KK,
              {
                providerId: iK,
                signInMethod: pK,
                pendingToken: aK
              } = wK;
            return iK && pK && aK && iK === pK ? new ri(iK, aK) : null
          }
          static _create(KK, wK) {
            return new ri(KK, wK)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class Qi extends wi {
          constructor(KK) {
            HK(KK.startsWith("saml."), "argument-error"), super(KK)
          }
          static credentialFromResult(KK) {
            return Qi.samlCredentialFromTaggedObject(KK)
          }
          static credentialFromError(KK) {
            return Qi.samlCredentialFromTaggedObject(KK.customData || {})
          }
          static credentialFromJSON(KK) {
            const wK = ri.fromJSON(KK);
            return HK(wK, "argument-error"), wK
          }
          static samlCredentialFromTaggedObject(KK) {
            let {
              _tokenResponse: wK
            } = KK;
            if (!wK) return null;
            const {
              pendingToken: iK,
              providerId: pK
            } = wK;
            if (!iK || !pK) return null;
            try {
              return ri._create(pK, iK)
            } catch (aK) {
              return null
            }
          }
        }
        class Wi extends ii {
          constructor() {
            super("twitter.com")
          }
          static credential(KK, wK) {
            return Ew._fromParams({
              providerId: Wi.PROVIDER_ID,
              signInMethod: Wi.TWITTER_SIGN_IN_METHOD,
              oauthToken: KK,
              oauthTokenSecret: wK
            })
          }
          static credentialFromResult(KK) {
            return Wi.credentialFromTaggedObject(KK)
          }
          static credentialFromError(KK) {
            return Wi.credentialFromTaggedObject(KK.customData || {})
          }
          static credentialFromTaggedObject(KK) {
            let {
              _tokenResponse: wK
            } = KK;
            if (!wK) return null;
            const {
              oauthAccessToken: iK,
              oauthTokenSecret: pK
            } = wK;
            if (!iK || !pK) return null;
            try {
              return Wi.credential(iK, pK)
            } catch (aK) {
              return null
            }
          }
        }
        async function Ui(KK, wK) {
          return ZK(KK, "POST", "/v1/accounts:signUp", eK(KK, wK))
        }
        Wi.TWITTER_SIGN_IN_METHOD = "twitter.com", Wi.PROVIDER_ID = "twitter.com";
        class vi {
          constructor(KK) {
            this.user = KK.user, this.providerId = KK.providerId, this._tokenResponse = KK._tokenResponse, this.operationType = KK.operationType
          }
          static async _fromIdTokenResponse(KK, wK, iK) {
            let pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const aK = await pw._fromIdTokenResponse(KK, iK, pK),
              AK = si(iK);
            return new vi({
              user: aK,
              providerId: AK,
              _tokenResponse: iK,
              operationType: wK
            })
          }
          static async _forOperation(KK, wK, iK) {
            await KK._updateTokensIfNecessary(iK, !0);
            const pK = si(iK);
            return new vi({
              user: KK,
              providerId: pK,
              _tokenResponse: iK,
              operationType: wK
            })
          }
        }

        function si(KK) {
          return KK.providerId ? KK.providerId : "phoneNumber" in KK ? "phone" : null
        }
        async function ji(KK) {
          var wK;
          const iK = Mw(KK);
          if (await iK._initializationPromise, null === (wK = iK.currentUser) || void 0 === wK ? void 0 : wK.isAnonymous) return new vi({
            user: iK.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const pK = await Ui(iK, {
              returnSecureToken: !0
            }),
            aK = await vi._fromIdTokenResponse(iK, "signIn", pK, !0);
          return await iK._updateCurrentUser(aK.user), aK
        }
        class ti extends pK.j {
          constructor(KK, wK, iK, pK) {
            var aK;
            super(wK.code, wK.message), this.operationType = iK, this.user = pK, Object.setPrototypeOf(this, ti.prototype), this.customData = {
              appName: KK.name,
              tenantId: null !== (aK = KK.tenantId) && void 0 !== aK ? aK : void 0,
              _serverResponse: wK.customData._serverResponse,
              operationType: iK
            }
          }
          static _fromErrorAndOperation(KK, wK, iK, pK) {
            return new ti(KK, wK, iK, pK)
          }
        }

        function Ri(KK, wK, iK, pK) {
          return ("reauthenticate" === wK ? iK._getReauthenticationResolver(KK) : iK._getIdTokenResponse(KK)).catch((iK => {
            if ("auth/multi-factor-auth-required" === iK.code) throw ti._fromErrorAndOperation(KK, iK, wK, pK);
            throw iK
          }))
        }

        function ci(KK) {
          return new Set(KK.map((KK => {
            let {
              providerId: wK
            } = KK;
            return wK
          })).filter((KK => !!KK)))
        }
        async function Pi(KK, wK) {
          const iK = (0, pK.N)(KK);
          await Yi(!0, iK, wK);
          const {
            providerUserInfo: aK
          } = await async function(KK, wK) {
            return oK(KK, "POST", "/v1/accounts:update", wK)
          }(iK.auth, {
            idToken: await iK.getIdToken(),
            deleteProvider: [wK]
          }), AK = ci(aK || []);
          return iK.providerData = iK.providerData.filter((KK => AK.has(KK.providerId))), AK.has("phone") || (iK.phoneNumber = null), await iK.auth._persistUserIfCurrent(iK), iK
        }
        async function ui(KK, wK) {
          let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const pK = await kK(KK, wK._linkToIdToken(KK.auth, await KK.getIdToken()), iK);
          return vi._forOperation(KK, "link", pK)
        }
        async function Yi(KK, wK, iK) {
          await BK(wK);
          const pK = !1 === KK ? "provider-already-linked" : "no-such-provider";
          HK(ci(wK.providerData).has(iK) === KK, wK.auth, pK)
        }
        async function qi(KK, wK) {
          let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: pK
          } = KK, aK = "reauthenticate";
          try {
            const AK = await kK(KK, Ri(pK, aK, wK, KK), iK);
            HK(AK.idToken, pK, "internal-error");
            const XK = EK(AK.idToken);
            HK(XK, pK, "internal-error");
            const {
              sub: VK
            } = XK;
            return HK(KK.uid === VK, pK, "user-mismatch"), vi._forOperation(KK, aK, AK)
          } catch (AK) {
            throw "auth/user-not-found" === (null === AK || void 0 === AK ? void 0 : AK.code) && YK(pK, "user-mismatch"), AK
          }
        }
        async function gi(KK, wK) {
          let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const pK = "signIn",
            aK = await Ri(KK, pK, wK),
            AK = await vi._fromIdTokenResponse(KK, pK, aK);
          return iK || await KK._updateCurrentUser(AK.user), AK
        }
        async function Ii(KK, wK) {
          return gi(Mw(KK), wK)
        }
        async function Li(KK, wK) {
          const iK = (0, pK.N)(KK);
          return await Yi(!1, iK, wK.providerId), ui(iK, wK)
        }
        async function Hi(KK, wK) {
          return qi((0, pK.N)(KK), wK)
        }
        async function Ni(KK, wK) {
          const iK = Mw(KK),
            pK = await async function(KK, wK) {
              return ZK(KK, "POST", "/v1/accounts:signInWithCustomToken", eK(KK, wK))
            }(iK, {
              token: wK,
              returnSecureToken: !0
            }), aK = await vi._fromIdTokenResponse(iK, "signIn", pK);
          return await iK._updateCurrentUser(aK.user), aK
        }
        class bi {
          constructor(KK, wK) {
            this.factorId = KK, this.uid = wK.mfaEnrollmentId, this.enrollmentTime = new Date(wK.enrolledAt).toUTCString(), this.displayName = wK.displayName
          }
          static _fromServerResponse(KK, wK) {
            return "phoneInfo" in wK ? Ci._fromServerResponse(KK, wK) : "totpInfo" in wK ? Di._fromServerResponse(KK, wK) : YK(KK, "internal-error")
          }
        }
        class Ci extends bi {
          constructor(KK) {
            super("phone", KK), this.phoneNumber = KK.phoneInfo
          }
          static _fromServerResponse(KK, wK) {
            return new Ci(wK)
          }
        }
        class Di extends bi {
          constructor(KK) {
            super("totp", KK)
          }
          static _fromServerResponse(KK, wK) {
            return new Di(wK)
          }
        }

        function Ji(KK, wK, iK) {
          var pK;
          HK((null === (pK = iK.url) || void 0 === pK ? void 0 : pK.length) > 0, KK, "invalid-continue-uri"), HK("undefined" === typeof iK.dynamicLinkDomain || iK.dynamicLinkDomain.length > 0, KK, "invalid-dynamic-link-domain"), wK.continueUrl = iK.url, wK.dynamicLinkDomain = iK.dynamicLinkDomain, wK.canHandleCodeInApp = iK.handleCodeInApp, iK.iOS && (HK(iK.iOS.bundleId.length > 0, KK, "missing-ios-bundle-id"), wK.iOSBundleId = iK.iOS.bundleId), iK.android && (HK(iK.android.packageName.length > 0, KK, "missing-android-pkg-name"), wK.androidInstallApp = iK.android.installApp, wK.androidMinimumVersionCode = iK.android.minimumVersion, wK.androidPackageName = iK.android.packageName)
        }
        async function Mi(KK, wK, iK) {
          var pK;
          const aK = Mw(KK),
            AK = {
              requestType: "PASSWORD_RESET",
              email: wK,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (pK = aK._getRecaptchaConfig()) || void 0 === pK ? void 0 : pK.emailPasswordEnabled) {
            const KK = await Cw(aK, AK, "getOobCode", !0);
            iK && Ji(aK, KK, iK), await Sw(aK, KK)
          } else iK && Ji(aK, AK, iK), await Sw(aK, AK).catch((async KK => {
            if ("auth/missing-recaptcha-token" !== KK.code) return Promise.reject(KK);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const KK = await Cw(aK, AK, "getOobCode", !0);
              iK && Ji(aK, KK, iK), await Sw(aK, KK)
            }
          }))
        }
        async function Oi(KK, wK, iK) {
          await Zw((0, pK.N)(KK), {
            oobCode: wK,
            newPassword: iK
          })
        }
        async function di(KK, wK) {
          await async function(KK, wK) {
            return oK(KK, "POST", "/v1/accounts:update", eK(KK, wK))
          }((0, pK.N)(KK), {
            oobCode: wK
          })
        }
        async function fi(KK, wK) {
          const iK = (0, pK.N)(KK),
            aK = await Zw(iK, {
              oobCode: wK
            }),
            AK = aK.requestType;
          switch (HK(AK, iK, "internal-error"), AK) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              HK(aK.newEmail, iK, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              HK(aK.mfaInfo, iK, "internal-error");
            default:
              HK(aK.email, iK, "internal-error")
          }
          let XK = null;
          return aK.mfaInfo && (XK = bi._fromServerResponse(Mw(iK), aK.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === aK.requestType ? aK.newEmail : aK.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === aK.requestType ? aK.email : aK.newEmail) || null,
              multiFactorInfo: XK
            },
            operation: AK
          }
        }
        async function ei(KK, wK) {
          const {
            data: iK
          } = await fi((0, pK.N)(KK), wK);
          return iK.email
        }
        async function oi(KK, wK, iK) {
          var pK;
          const aK = Mw(KK),
            AK = {
              returnSecureToken: !0,
              email: wK,
              password: iK,
              clientType: "CLIENT_TYPE_WEB"
            };
          let XK;
          if (null === (pK = aK._getRecaptchaConfig()) || void 0 === pK ? void 0 : pK.emailPasswordEnabled) {
            const KK = await Cw(aK, AK, "signUpPassword");
            XK = Ui(aK, KK)
          } else XK = Ui(aK, AK).catch((async KK => {
            if ("auth/missing-recaptcha-token" === KK.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const KK = await Cw(aK, AK, "signUpPassword");
              return Ui(aK, KK)
            }
            return Promise.reject(KK)
          }));
          const VK = await XK.catch((KK => Promise.reject(KK))),
            rK = await vi._fromIdTokenResponse(aK, "signIn", VK);
          return await aK._updateCurrentUser(rK.user), rK
        }

        function Fi(KK, wK, iK) {
          return Ii((0, pK.N)(KK), Ki.credential(wK, iK))
        }
        async function Zi(KK, wK, iK) {
          var pK;
          const aK = Mw(KK),
            AK = {
              requestType: "EMAIL_SIGNIN",
              email: wK,
              clientType: "CLIENT_TYPE_WEB"
            };

          function XK(KK, wK) {
            HK(wK.handleCodeInApp, aK, "argument-error"), wK && Ji(aK, KK, wK)
          }
          if (null === (pK = aK._getRecaptchaConfig()) || void 0 === pK ? void 0 : pK.emailPasswordEnabled) {
            const KK = await Cw(aK, AK, "getOobCode", !0);
            XK(KK, iK), await mw(aK, KK)
          } else XK(AK, iK), await mw(aK, AK).catch((async KK => {
            if ("auth/missing-recaptcha-token" !== KK.code) return Promise.reject(KK);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const KK = await Cw(aK, AK, "getOobCode", !0);
              XK(KK, iK), await mw(aK, KK)
            }
          }))
        }

        function xi(KK, wK) {
          const iK = nw.parseLink(wK);
          return "EMAIL_SIGNIN" === (null === iK || void 0 === iK ? void 0 : iK.operation)
        }
        async function yi(KK, wK, iK) {
          const aK = (0, pK.N)(KK),
            AK = Ki.credentialWithLink(wK, iK || bK());
          return HK(AK._tenantId === (aK.tenantId || null), aK, "tenant-id-mismatch"), Ii(aK, AK)
        }
        async function zi(KK, wK) {
          const iK = {
              identifier: wK,
              continueUri: CK() ? bK() : "http://localhost"
            },
            {
              signinMethods: aK
            } = await async function(KK, wK) {
              return oK(KK, "POST", "/v1/accounts:createAuthUri", eK(KK, wK))
            }((0, pK.N)(KK), iK);
          return aK || []
        }
        async function Si(KK, wK) {
          const iK = (0, pK.N)(KK),
            aK = {
              requestType: "VERIFY_EMAIL",
              idToken: await KK.getIdToken()
            };
          wK && Ji(iK.auth, aK, wK);
          const {
            email: AK
          } = await async function(KK, wK) {
            return zw(KK, wK)
          }(iK.auth, aK);
          AK !== KK.email && await KK.reload()
        }
        async function mi(KK, wK, iK) {
          const aK = (0, pK.N)(KK),
            AK = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await KK.getIdToken(),
              newEmail: wK
            };
          iK && Ji(aK.auth, AK, iK);
          const {
            email: XK
          } = await async function(KK, wK) {
            return zw(KK, wK)
          }(aK.auth, AK);
          XK !== KK.email && await KK.reload()
        }
        async function Ti(KK, wK) {
          let {
            displayName: iK,
            photoURL: aK
          } = wK;
          if (void 0 === iK && void 0 === aK) return;
          const AK = (0, pK.N)(KK),
            XK = {
              idToken: await AK.getIdToken(),
              displayName: iK,
              photoUrl: aK,
              returnSecureToken: !0
            },
            VK = await kK(AK, async function(KK, wK) {
              return oK(KK, "POST", "/v1/accounts:update", wK)
            }(AK.auth, XK));
          AK.displayName = VK.displayName || null, AK.photoURL = VK.photoUrl || null;
          const rK = AK.providerData.find((KK => {
            let {
              providerId: wK
            } = KK;
            return "password" === wK
          }));
          rK && (rK.displayName = AK.displayName, rK.photoURL = AK.photoURL), await AK._updateTokensIfNecessary(VK)
        }

        function Gi(KK, wK) {
          return ki((0, pK.N)(KK), wK, null)
        }

        function Ei(KK, wK) {
          return ki((0, pK.N)(KK), null, wK)
        }
        async function ki(KK, wK, iK) {
          const {
            auth: pK
          } = KK, aK = {
            idToken: await KK.getIdToken(),
            returnSecureToken: !0
          };
          wK && (aK.email = wK), iK && (aK.password = iK);
          const AK = await kK(KK, xw(pK, aK));
          await KK._updateTokensIfNecessary(AK, !0)
        }
        class li {
          constructor(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = KK, this.providerId = wK, this.profile = iK
          }
        }
        class ni extends li {
          constructor(KK, wK, iK, pK) {
            super(KK, wK, iK), this.username = pK
          }
        }
        class Bi extends li {
          constructor(KK, wK) {
            super(KK, "facebook.com", wK)
          }
        }
        class Kp extends ni {
          constructor(KK, wK) {
            super(KK, "github.com", wK, "string" === typeof(null === wK || void 0 === wK ? void 0 : wK.login) ? null === wK || void 0 === wK ? void 0 : wK.login : null)
          }
        }
        class wp extends li {
          constructor(KK, wK) {
            super(KK, "google.com", wK)
          }
        }
        class ip extends ni {
          constructor(KK, wK, iK) {
            super(KK, "twitter.com", wK, iK)
          }
        }

        function pp(KK) {
          const {
            user: wK,
            _tokenResponse: iK
          } = KK;
          return wK.isAnonymous && !iK ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(KK) {
            var wK, iK;
            if (!KK) return null;
            const {
              providerId: pK
            } = KK, aK = KK.rawUserInfo ? JSON.parse(KK.rawUserInfo) : {}, AK = KK.isNewUser || "identitytoolkit#SignupNewUserResponse" === KK.kind;
            if (!pK && (null === KK || void 0 === KK ? void 0 : KK.idToken)) {
              const pK = null === (iK = null === (wK = EK(KK.idToken)) || void 0 === wK ? void 0 : wK.firebase) || void 0 === iK ? void 0 : iK.sign_in_provider;
              if (pK) return new li(AK, "anonymous" !== pK && "custom" !== pK ? pK : null)
            }
            if (!pK) return null;
            switch (pK) {
              case "facebook.com":
                return new Bi(AK, aK);
              case "github.com":
                return new Kp(AK, aK);
              case "google.com":
                return new wp(AK, aK);
              case "twitter.com":
                return new ip(AK, aK, KK.screenName || null);
              case "custom":
              case "anonymous":
                return new li(AK, null);
              default:
                return new li(AK, pK, aK)
            }
          }(iK)
        }

        function ap(KK, wK) {
          return (0, pK.N)(KK).setPersistence(wK)
        }

        function Ap(KK) {
          return Mw(KK).initializeRecaptchaConfig()
        }

        function Xp(KK, wK, iK, aK) {
          return (0, pK.N)(KK).onIdTokenChanged(wK, iK, aK)
        }

        function Vp(KK, wK, iK) {
          return (0, pK.N)(KK).beforeAuthStateChanged(wK, iK)
        }

        function rp(KK, wK, iK, aK) {
          return (0, pK.N)(KK).onAuthStateChanged(wK, iK, aK)
        }

        function Qp(KK) {
          (0, pK.N)(KK).useDeviceLanguage()
        }

        function Wp(KK, wK) {
          return (0, pK.N)(KK).updateCurrentUser(wK)
        }

        function Up(KK) {
          return (0, pK.N)(KK).signOut()
        }
        async function vp(KK) {
          return (0, pK.N)(KK).delete()
        }
        class sp {
          constructor(KK, wK, iK) {
            this.type = KK, this.credential = wK, this.auth = iK
          }
          static _fromIdtoken(KK, wK) {
            return new sp("enroll", KK, wK)
          }
          static _fromMfaPendingCredential(KK) {
            return new sp("signin", KK)
          }
          toJSON() {
            const KK = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [KK]: this.credential
              }
            }
          }
          static fromJSON(KK) {
            var wK, iK;
            if (null === KK || void 0 === KK ? void 0 : KK.multiFactorSession) {
              if (null === (wK = KK.multiFactorSession) || void 0 === wK ? void 0 : wK.pendingCredential) return sp._fromMfaPendingCredential(KK.multiFactorSession.pendingCredential);
              if (null === (iK = KK.multiFactorSession) || void 0 === iK ? void 0 : iK.idToken) return sp._fromIdtoken(KK.multiFactorSession.idToken)
            }
            return null
          }
        }
        class jp {
          constructor(KK, wK, iK) {
            this.session = KK, this.hints = wK, this.signInResolver = iK
          }
          static _fromError(KK, wK) {
            const iK = Mw(KK),
              pK = wK.customData._serverResponse,
              aK = (pK.mfaInfo || []).map((KK => bi._fromServerResponse(iK, KK)));
            HK(pK.mfaPendingCredential, iK, "internal-error");
            const AK = sp._fromMfaPendingCredential(pK.mfaPendingCredential);
            return new jp(AK, aK, (async KK => {
              const aK = await KK._process(iK, AK);
              delete pK.mfaInfo, delete pK.mfaPendingCredential;
              const XK = Object.assign(Object.assign({}, pK), {
                idToken: aK.idToken,
                refreshToken: aK.refreshToken
              });
              switch (wK.operationType) {
                case "signIn":
                  const KK = await vi._fromIdTokenResponse(iK, wK.operationType, XK);
                  return await iK._updateCurrentUser(KK.user), KK;
                case "reauthenticate":
                  return HK(wK.user, iK, "internal-error"), vi._forOperation(wK.user, wK.operationType, XK);
                default:
                  YK(iK, "internal-error")
              }
            }))
          }
          async resolveSignIn(KK) {
            const wK = KK;
            return this.signInResolver(wK)
          }
        }

        function tp(KK, wK) {
          var iK;
          const aK = (0, pK.N)(KK),
            AK = wK;
          return HK(wK.customData.operationType, aK, "argument-error"), HK(null === (iK = AK.customData._serverResponse) || void 0 === iK ? void 0 : iK.mfaPendingCredential, aK, "argument-error"), jp._fromError(aK, AK)
        }
        class Rp {
          constructor(KK) {
            this.user = KK, this.enrolledFactors = [], KK._onReload((wK => {
              wK.mfaInfo && (this.enrolledFactors = wK.mfaInfo.map((wK => bi._fromServerResponse(KK.auth, wK))))
            }))
          }
          static _fromUser(KK) {
            return new Rp(KK)
          }
          async getSession() {
            return sp._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(KK, wK) {
            const iK = KK,
              pK = await this.getSession(),
              aK = await kK(this.user, iK._process(this.user.auth, pK, wK));
            return await this.user._updateTokensIfNecessary(aK), this.user.reload()
          }
          async unenroll(KK) {
            const wK = "string" === typeof KK ? KK : KK.uid,
              iK = await this.user.getIdToken();
            try {
              const KK = await kK(this.user, (pK = this.user.auth, aK = {
                idToken: iK,
                mfaEnrollmentId: wK
              }, oK(pK, "POST", "/v2/accounts/mfaEnrollment:withdraw", eK(pK, aK))));
              this.enrolledFactors = this.enrolledFactors.filter((KK => {
                let {
                  uid: iK
                } = KK;
                return iK !== wK
              })), await this.user._updateTokensIfNecessary(KK), await this.user.reload()
            } catch (AK) {
              throw AK
            }
            var pK, aK
          }
        }
        const cp = new WeakMap;

        function Pp(KK) {
          const wK = (0, pK.N)(KK);
          return cp.has(wK) || cp.set(wK, Rp._fromUser(wK)), cp.get(wK)
        }
        const Yp = "__sak";
        class qp {
          constructor(KK, wK) {
            this.storageRetriever = KK, this.type = wK
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Yp, "1"), this.storage.removeItem(Yp), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (KK) {
              return Promise.resolve(!1)
            }
          }
          _set(KK, wK) {
            return this.storage.setItem(KK, JSON.stringify(wK)), Promise.resolve()
          }
          _get(KK) {
            const wK = this.storage.getItem(KK);
            return Promise.resolve(wK ? JSON.parse(wK) : null)
          }
          _remove(KK) {
            return this.storage.removeItem(KK), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class gp extends qp {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (KK, wK) => this.onStorageEvent(KK, wK), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const KK = (0, pK.Q)();
              return vw(KK) || uw(KK)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (KK) {
                return !1
              }
            }(), this.fallbackToPolling = Yw(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(KK) {
            for (const wK of Object.keys(this.listeners)) {
              const iK = this.storage.getItem(wK),
                pK = this.localCache[wK];
              iK !== pK && KK(wK, pK, iK)
            }
          }
          onStorageEvent(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!KK.key) return void this.forAllChangedKeys(((KK, wK, iK) => {
              this.notifyListeners(KK, iK)
            }));
            const iK = KK.key;
            if (wK ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const pK = this.storage.getItem(iK);
              if (KK.newValue !== pK) null !== KK.newValue ? this.storage.setItem(iK, KK.newValue) : this.storage.removeItem(iK);
              else if (this.localCache[iK] === KK.newValue && !wK) return
            }
            const aK = () => {
                const KK = this.storage.getItem(iK);
                (wK || this.localCache[iK] !== KK) && this.notifyListeners(iK, KK)
              },
              AK = this.storage.getItem(iK);
            (0, pK.X)() && 10 === document.documentMode && AK !== KK.newValue && KK.newValue !== KK.oldValue ? setTimeout(aK, 10) : aK()
          }
          notifyListeners(KK, wK) {
            this.localCache[KK] = wK;
            const iK = this.listeners[KK];
            if (iK)
              for (const pK of Array.from(iK)) pK(wK ? JSON.parse(wK) : wK)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((KK, wK, iK) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: KK,
                  oldValue: wK,
                  newValue: iK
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
          _addListener(KK, wK) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[KK] || (this.listeners[KK] = new Set, this.localCache[KK] = this.storage.getItem(KK)), this.listeners[KK].add(wK)
          }
          _removeListener(KK, wK) {
            this.listeners[KK] && (this.listeners[KK].delete(wK), 0 === this.listeners[KK].size && delete this.listeners[KK]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(KK, wK) {
            await super._set(KK, wK), this.localCache[KK] = JSON.stringify(wK)
          }
          async _get(KK) {
            const wK = await super._get(KK);
            return this.localCache[KK] = JSON.stringify(wK), wK
          }
          async _remove(KK) {
            await super._remove(KK), delete this.localCache[KK]
          }
        }
        gp.type = "LOCAL";
        const Ip = gp;
        class Lp extends qp {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(KK, wK) {}
          _removeListener(KK, wK) {}
        }
        Lp.type = "SESSION";
        const Hp = Lp;
        class hp {
          constructor(KK) {
            this.eventTarget = KK, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(KK) {
            const wK = this.receivers.find((wK => wK.isListeningto(KK)));
            if (wK) return wK;
            const iK = new hp(KK);
            return this.receivers.push(iK), iK
          }
          isListeningto(KK) {
            return this.eventTarget === KK
          }
          async handleEvent(KK) {
            const wK = KK,
              {
                eventId: iK,
                eventType: pK,
                data: aK
              } = wK.data,
              AK = this.handlersMap[pK];
            if (!(null === AK || void 0 === AK ? void 0 : AK.size)) return;
            wK.ports[0].postMessage({
              status: "ack",
              eventId: iK,
              eventType: pK
            });
            const XK = Array.from(AK).map((async KK => KK(wK.origin, aK))),
              VK = await
            function(KK) {
              return Promise.all(KK.map((async KK => {
                try {
                  return {
                    fulfilled: !0,
                    value: await KK
                  }
                } catch (wK) {
                  return {
                    fulfilled: !1,
                    reason: wK
                  }
                }
              })))
            }(XK);
            wK.ports[0].postMessage({
              status: "done",
              eventId: iK,
              eventType: pK,
              response: VK
            })
          }
          _subscribe(KK, wK) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[KK] || (this.handlersMap[KK] = new Set), this.handlersMap[KK].add(wK)
          }
          _unsubscribe(KK, wK) {
            this.handlersMap[KK] && wK && this.handlersMap[KK].delete(wK), wK && 0 !== this.handlersMap[KK].size || delete this.handlersMap[KK], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Np() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            iK = "";
          for (let pK = 0; pK < wK; pK++) iK += Math.floor(10 * Math.random());
          return KK + iK
        }
        hp.receivers = [];
        class bp {
          constructor(KK) {
            this.target = KK, this.handlers = new Set
          }
          removeMessageHandler(KK) {
            KK.messageChannel && (KK.messageChannel.port1.removeEventListener("message", KK.Nv), KK.messageChannel.port1.close()), this.handlers.delete(KK)
          }
          async _send(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const pK = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!pK) throw new Error("connection_unavailable");
            let aK, AK;
            return new Promise(((XK, VK) => {
              const rK = Np("", 20);
              pK.port1.start();
              const QK = setTimeout((() => {
                VK(new Error("unsupported_event"))
              }), iK);
              AK = {
                messageChannel: pK,
                Nv(KK) {
                  const wK = KK;
                  if (wK.data.eventId === rK) switch (wK.data.status) {
                    case "ack":
                      clearTimeout(QK), aK = setTimeout((() => {
                        VK(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(aK), XK(wK.data.response);
                      break;
                    default:
                      clearTimeout(QK), clearTimeout(aK), VK(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(AK), pK.port1.addEventListener("message", AK.Nv), this.target.postMessage({
                eventType: KK,
                eventId: rK,
                data: wK
              }, [pK.port2])
            })).finally((() => {
              AK && this.removeMessageHandler(AK)
            }))
          }
        }

        function Cp() {
          return window
        }

        function Dp() {
          return "undefined" !== typeof Cp().WorkerGlobalScope && "function" === typeof Cp().importScripts
        }
        const Jp = "firebaseLocalStorageDb",
          Mp = "firebaseLocalStorage",
          Op = "fbase_key";
        class dp {
          constructor(KK) {
            this.request = KK
          }
          toPromise() {
            return new Promise(((KK, wK) => {
              this.request.addEventListener("success", (() => {
                KK(this.request.result)
              })), this.request.addEventListener("error", (() => {
                wK(this.request.error)
              }))
            }))
          }
        }

        function fp(KK, wK) {
          return KK.transaction([Mp], wK ? "readwrite" : "readonly").objectStore(Mp)
        }

        function ep() {
          const KK = indexedDB.open(Jp, 1);
          return new Promise(((wK, iK) => {
            KK.addEventListener("error", (() => {
              iK(KK.error)
            })), KK.addEventListener("upgradeneeded", (() => {
              const wK = KK.result;
              try {
                wK.createObjectStore(Mp, {
                  keyPath: Op
                })
              } catch (pK) {
                iK(pK)
              }
            })), KK.addEventListener("success", (async () => {
              const iK = KK.result;
              iK.objectStoreNames.contains(Mp) ? wK(iK) : (iK.close(), await
                function() {
                  const KK = indexedDB.deleteDatabase(Jp);
                  return new dp(KK).toPromise()
                }(), wK(await ep()))
            }))
          }))
        }
        async function op(KK, wK, iK) {
          const pK = fp(KK, !0).put({
            [Op]: wK,
            value: iK
          });
          return new dp(pK).toPromise()
        }

        function Fp(KK, wK) {
          const iK = fp(KK, !0).delete(wK);
          return new dp(iK).toPromise()
        }
        class Zp {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await ep()), this.db
          }
          async _withRetries(KK) {
            let wK = 0;
            for (;;) try {
              const wK = await this._openDb();
              return await KK(wK)
            } catch (iK) {
              if (wK++ > 3) throw iK;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Dp() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = hp._getInstance(Dp() ? self : null), this.receiver._subscribe("keyChanged", (async (KK, wK) => ({
              keyProcessed: (await this._poll()).includes(wK.key)
            }))), this.receiver._subscribe("ping", (async (KK, wK) => ["keyChanged"]))
          }
          async initializeSender() {
            var KK, wK;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (KK) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new bp(this.activeServiceWorker);
            const iK = await this.sender._send("ping", {}, 800);
            iK && (null === (KK = iK[0]) || void 0 === KK ? void 0 : KK.fulfilled) && (null === (wK = iK[0]) || void 0 === wK ? void 0 : wK.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(KK) {
            if (this.sender && this.activeServiceWorker && function() {
                var KK;
                return (null === (KK = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === KK ? void 0 : KK.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: KK
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (wK) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const KK = await ep();
              return await op(KK, Yp, "1"), await Fp(KK, Yp), !0
            } catch (KK) {}
            return !1
          }
          async _withPendingWrite(KK) {
            this.pendingWrites++;
            try {
              await KK()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(KK, wK) {
            return this._withPendingWrite((async () => (await this._withRetries((iK => op(iK, KK, wK))), this.localCache[KK] = wK, this.notifyServiceWorker(KK))))
          }
          async _get(KK) {
            const wK = await this._withRetries((wK => async function(KK, wK) {
              const iK = fp(KK, !1).get(wK),
                pK = await new dp(iK).toPromise();
              return void 0 === pK ? null : pK.value
            }(wK, KK)));
            return this.localCache[KK] = wK, wK
          }
          async _remove(KK) {
            return this._withPendingWrite((async () => (await this._withRetries((wK => Fp(wK, KK))), delete this.localCache[KK], this.notifyServiceWorker(KK))))
          }
          async _poll() {
            const KK = await this._withRetries((KK => {
              const wK = fp(KK, !1).getAll();
              return new dp(wK).toPromise()
            }));
            if (!KK) return [];
            if (0 !== this.pendingWrites) return [];
            const wK = [],
              iK = new Set;
            for (const {
                fbase_key: pK,
                value: aK
              }
              of KK) iK.add(pK), JSON.stringify(this.localCache[pK]) !== JSON.stringify(aK) && (this.notifyListeners(pK, aK), wK.push(pK));
            for (const pK of Object.keys(this.localCache)) this.localCache[pK] && !iK.has(pK) && (this.notifyListeners(pK, null), wK.push(pK));
            return wK
          }
          notifyListeners(KK, wK) {
            this.localCache[KK] = wK;
            const iK = this.listeners[KK];
            if (iK)
              for (const pK of Array.from(iK)) pK(wK)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(KK, wK) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[KK] || (this.listeners[KK] = new Set, this._get(KK)), this.listeners[KK].add(wK)
          }
          _removeListener(KK, wK) {
            this.listeners[KK] && (this.listeners[KK].delete(wK), 0 === this.listeners[KK].size && delete this.listeners[KK]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Zp.type = "LOCAL";
        const xp = Zp;
        const yp = 1e12;
        class zp {
          constructor(KK) {
            this.auth = KK, this.counter = yp, this._widgets = new Map
          }
          render(KK, wK) {
            const iK = this.counter;
            return this._widgets.set(iK, new Sp(KK, this.auth.name, wK || {})), this.counter++, iK
          }
          reset(KK) {
            var wK;
            const iK = KK || yp;
            null === (wK = this._widgets.get(iK)) || void 0 === wK || wK.delete(), this._widgets.delete(iK)
          }
          getResponse(KK) {
            var wK;
            const iK = KK || yp;
            return (null === (wK = this._widgets.get(iK)) || void 0 === wK ? void 0 : wK.getResponse()) || ""
          }
          async execute(KK) {
            var wK;
            const iK = KK || yp;
            return null === (wK = this._widgets.get(iK)) || void 0 === wK || wK.execute(), ""
          }
        }
        class Sp {
          constructor(KK, wK, iK) {
            this.params = iK, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const pK = "string" === typeof KK ? document.getElementById(KK) : KK;
            HK(pK, "argument-error", {
              appName: wK
            }), this.container = pK, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(KK) {
                const wK = [],
                  iK = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let pK = 0; pK < KK; pK++) wK.push(iK.charAt(Math.floor(Math.random() * iK.length)));
                return wK.join("")
              }(50);
              const {
                callback: KK,
                "expired-callback": wK
              } = this.params;
              if (KK) try {
                KK(this.responseToken)
              } catch (iK) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, wK) try {
                  wK()
                } catch (iK) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const mp = Nw("rcb"),
          Tp = new JK(3e4, 6e4);
        class Gp {
          constructor() {
            var KK;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (KK = Cp().grecaptcha) || void 0 === KK ? void 0 : KK.render)
          }
          load(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return HK(function(KK) {
              return KK.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(KK)
            }(wK), KK, "argument-error"), this.shouldResolveImmediately(wK) && Iw(Cp().grecaptcha) ? Promise.resolve(Cp().grecaptcha) : new Promise(((iK, aK) => {
              const AK = Cp().setTimeout((() => {
                aK(qK(KK, "network-request-failed"))
              }), Tp.get());
              Cp()[mp] = () => {
                Cp().clearTimeout(AK), delete Cp()[mp];
                const pK = Cp().grecaptcha;
                if (!pK || !Iw(pK)) return void aK(qK(KK, "internal-error"));
                const XK = pK.render;
                pK.render = (KK, wK) => {
                  const iK = XK(KK, wK);
                  return this.counter++, iK
                }, this.hostLanguage = wK, iK(pK)
              };
              hw(`https://www.google.com/recaptcha/api.js??${(0,pK.kb)({onload:mp,render:"explicit",hl:wK})}`).catch((() => {
                clearTimeout(AK), aK(qK(KK, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(KK) {
            var wK;
            return !!(null === (wK = Cp().grecaptcha) || void 0 === wK ? void 0 : wK.render) && (KK === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Ep {
          async load(KK) {
            return new zp(KK)
          }
          clearedOneInstance() {}
        }
        const kp = "recaptcha",
          lp = {
            theme: "light",
            type: "image"
          };
        class np {
          constructor(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, lp),
              iK = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = wK, this.type = kp, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Mw(iK), this.isInvisible = "invisible" === this.parameters.size, HK("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const pK = "string" === typeof KK ? document.getElementById(KK) : KK;
            HK(pK, this.auth, "argument-error"), this.container = pK, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Ep : new Gp, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const KK = await this.render(),
              wK = this.getAssertedRecaptcha(),
              iK = wK.getResponse(KK);
            return iK || new Promise((iK => {
              const pK = KK => {
                KK && (this.tokenChangeListeners.delete(pK), iK(KK))
              };
              this.tokenChangeListeners.add(pK), this.isInvisible && wK.execute(KK)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (KK) {
              return Promise.reject(KK)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((KK => {
              throw this.renderPromise = null, KK
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((KK => {
              this.container.removeChild(KK)
            }))
          }
          validateStartingState() {
            HK(!this.parameters.sitekey, this.auth, "argument-error"), HK(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), HK("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(KK) {
            return wK => {
              if (this.tokenChangeListeners.forEach((KK => KK(wK))), "function" === typeof KK) KK(wK);
              else if ("string" === typeof KK) {
                const iK = Cp()[KK];
                "function" === typeof iK && iK(wK)
              }
            }
          }
          assertNotDestroyed() {
            HK(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let KK = this.container;
              if (!this.isInvisible) {
                const wK = document.createElement("div");
                KK.appendChild(wK), KK = wK
              }
              this.widgetId = this.getAssertedRecaptcha().render(KK, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            HK(CK() && !Dp(), this.auth, "internal-error"), await
            function() {
              let KK = null;
              return new Promise((wK => {
                "complete" !== document.readyState ? (KK = () => wK(), window.addEventListener("load", KK)) : wK()
              })).catch((wK => {
                throw KK && window.removeEventListener("load", KK), wK
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const KK = await async function(KK) {
              return (await oK(KK, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            HK(KK, this.auth, "internal-error"), this.parameters.sitekey = KK
          }
          getAssertedRecaptcha() {
            return HK(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Bp {
          constructor(KK, wK) {
            this.verificationId = KK, this.onConfirmation = wK
          }
          confirm(KK) {
            const wK = lw._fromVerification(this.verificationId, KK);
            return this.onConfirmation(wK)
          }
        }
        async function Ka(KK, wK, iK) {
          const aK = Mw(KK),
            AK = await pa(aK, wK, (0, pK.N)(iK));
          return new Bp(AK, (KK => Ii(aK, KK)))
        }
        async function wa(KK, wK, iK) {
          const aK = (0, pK.N)(KK);
          await Yi(!1, aK, "phone");
          const AK = await pa(aK.auth, wK, (0, pK.N)(iK));
          return new Bp(AK, (KK => Li(aK, KK)))
        }
        async function ia(KK, wK, iK) {
          const aK = (0, pK.N)(KK),
            AK = await pa(aK.auth, wK, (0, pK.N)(iK));
          return new Bp(AK, (KK => Hi(aK, KK)))
        }
        async function pa(KK, wK, iK) {
          var pK;
          const aK = await iK.verify();
          try {
            let AK;
            if (HK("string" === typeof aK, KK, "argument-error"), HK(iK.type === kp, KK, "argument-error"), AK = "string" === typeof wK ? {
                phoneNumber: wK
              } : wK, "session" in AK) {
              const wK = AK.session;
              if ("phoneNumber" in AK) {
                HK("enroll" === wK.type, KK, "internal-error");
                const iK = await
                function(KK, wK) {
                  return oK(KK, "POST", "/v2/accounts/mfaEnrollment:start", eK(KK, wK))
                }(KK, {
                  idToken: wK.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: AK.phoneNumber,
                    recaptchaToken: aK
                  }
                });
                return iK.phoneSessionInfo.sessionInfo
              } {
                HK("signin" === wK.type, KK, "internal-error");
                const iK = (null === (pK = AK.multiFactorHint) || void 0 === pK ? void 0 : pK.uid) || AK.multiFactorUid;
                HK(iK, KK, "missing-multi-factor-info");
                const XK = await
                function(KK, wK) {
                  return oK(KK, "POST", "/v2/accounts/mfaSignIn:start", eK(KK, wK))
                }(KK, {
                  mfaPendingCredential: wK.credential,
                  mfaEnrollmentId: iK,
                  phoneSignInInfo: {
                    recaptchaToken: aK
                  }
                });
                return XK.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: wK
              } = await async function(KK, wK) {
                return oK(KK, "POST", "/v1/accounts:sendVerificationCode", eK(KK, wK))
              }(KK, {
                phoneNumber: AK.phoneNumber,
                recaptchaToken: aK
              });
              return wK
            }
          } finally {
            iK._reset()
          }
        }
        async function aa(KK, wK) {
          await ui((0, pK.N)(KK), wK)
        }
        class Aa {
          constructor(KK) {
            this.providerId = Aa.PROVIDER_ID, this.auth = Mw(KK)
          }
          verifyPhoneNumber(KK, wK) {
            return pa(this.auth, KK, (0, pK.N)(wK))
          }
          static credential(KK, wK) {
            return lw._fromVerification(KK, wK)
          }
          static credentialFromResult(KK) {
            const wK = KK;
            return Aa.credentialFromTaggedObject(wK)
          }
          static credentialFromError(KK) {
            return Aa.credentialFromTaggedObject(KK.customData || {})
          }
          static credentialFromTaggedObject(KK) {
            let {
              _tokenResponse: wK
            } = KK;
            if (!wK) return null;
            const {
              phoneNumber: iK,
              temporaryProof: pK
            } = wK;
            return iK && pK ? lw._fromTokenResponse(iK, pK) : null
          }
        }

        function Xa(KK, wK) {
          return wK ? Aw(wK) : (HK(KK._popupRedirectResolver, KK, "argument-error"), KK._popupRedirectResolver)
        }
        Aa.PROVIDER_ID = "phone", Aa.PHONE_SIGN_IN_METHOD = "phone";
        class Va extends Fw {
          constructor(KK) {
            super("custom", "custom"), this.params = KK
          }
          _getIdTokenResponse(KK) {
            return Gw(KK, this._buildIdpRequest())
          }
          _linkToIdToken(KK, wK) {
            return Gw(KK, this._buildIdpRequest(wK))
          }
          _getReauthenticationResolver(KK) {
            return Gw(KK, this._buildIdpRequest())
          }
          _buildIdpRequest(KK) {
            const wK = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return KK && (wK.idToken = KK), wK
          }
        }

        function ra(KK) {
          return gi(KK.auth, new Va(KK), KK.bypassAuthState)
        }

        function Qa(KK) {
          const {
            auth: wK,
            user: iK
          } = KK;
          return HK(iK, wK, "internal-error"), qi(iK, new Va(KK), KK.bypassAuthState)
        }
        async function Wa(KK) {
          const {
            auth: wK,
            user: iK
          } = KK;
          return HK(iK, wK, "internal-error"), ui(iK, new Va(KK), KK.bypassAuthState)
        }
        class Ua {
          constructor(KK, wK, iK, pK) {
            let aK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = KK, this.resolver = iK, this.user = pK, this.bypassAuthState = aK, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(wK) ? wK : [wK]
          }
          execute() {
            return new Promise((async (KK, wK) => {
              this.pendingPromise = {
                resolve: KK,
                reject: wK
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (iK) {
                this.reject(iK)
              }
            }))
          }
          async onAuthEvent(KK) {
            const {
              urlResponse: wK,
              sessionId: iK,
              postBody: pK,
              tenantId: aK,
              error: AK,
              type: XK
            } = KK;
            if (AK) return void this.reject(AK);
            const VK = {
              auth: this.auth,
              requestUri: wK,
              sessionId: iK,
              tenantId: aK || void 0,
              postBody: pK || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(XK)(VK))
            } catch (rK) {
              this.reject(rK)
            }
          }
          onError(KK) {
            this.reject(KK)
          }
          getIdpTask(KK) {
            switch (KK) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return ra;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Wa;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Qa;
              default:
                YK(this.auth, "internal-error")
            }
          }
          resolve(KK) {
            NK(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(KK), this.unregisterAndCleanUp()
          }
          reject(KK) {
            NK(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(KK), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const va = new JK(2e3, 1e4);
        async function sa(KK, wK, iK) {
          const pK = Mw(KK);
          IK(KK, wK, wi);
          const aK = Xa(pK, iK);
          return new Ra(pK, "signInViaPopup", wK, aK).executeNotNull()
        }
        async function ja(KK, wK, iK) {
          const aK = (0, pK.N)(KK);
          IK(aK.auth, wK, wi);
          const AK = Xa(aK.auth, iK);
          return new Ra(aK.auth, "reauthViaPopup", wK, AK, aK).executeNotNull()
        }
        async function ta(KK, wK, iK) {
          const aK = (0, pK.N)(KK);
          IK(aK.auth, wK, wi);
          const AK = Xa(aK.auth, iK);
          return new Ra(aK.auth, "linkViaPopup", wK, AK, aK).executeNotNull()
        }
        class Ra extends Ua {
          constructor(KK, wK, iK, pK, aK) {
            super(KK, wK, pK, aK), this.provider = iK, this.authWindow = null, this.pollId = null, Ra.currentPopupAction && Ra.currentPopupAction.cancel(), Ra.currentPopupAction = this
          }
          async executeNotNull() {
            const KK = await this.execute();
            return HK(KK, this.auth, "internal-error"), KK
          }
          async onExecution() {
            NK(1 === this.filter.length, "Popup operations only handle one event");
            const KK = Np();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], KK), this.authWindow.associatedEvent = KK, this.resolver._originValidation(this.auth).catch((KK => {
              this.reject(KK)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (KK => {
              KK || this.reject(qK(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var KK;
            return (null === (KK = this.authWindow) || void 0 === KK ? void 0 : KK.associatedEvent) || null
          }
          cancel() {
            this.reject(qK(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Ra.currentPopupAction = null
          }
          pollUserCancellation() {
            const KK = () => {
              var wK, iK;
              (null === (iK = null === (wK = this.authWindow) || void 0 === wK ? void 0 : wK.window) || void 0 === iK ? void 0 : iK.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(qK(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(KK, va.get())
            };
            KK()
          }
        }
        Ra.currentPopupAction = null;
        const ca = "pendingRedirect",
          Pa = new Map;
        class ua extends Ua {
          constructor(KK, wK) {
            super(KK, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], wK, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let KK = Pa.get(this.auth._key());
            if (!KK) {
              try {
                const wK = await async function(KK, wK) {
                  const iK = Ia(wK),
                    pK = ga(KK);
                  if (!await pK._isAvailable()) return !1;
                  const aK = "true" === await pK._get(iK);
                  return await pK._remove(iK), aK
                }(this.resolver, this.auth) ? await super.execute() : null;
                KK = () => Promise.resolve(wK)
              } catch (wK) {
                KK = () => Promise.reject(wK)
              }
              Pa.set(this.auth._key(), KK)
            }
            return this.bypassAuthState || Pa.set(this.auth._key(), (() => Promise.resolve(null))), KK()
          }
          async onAuthEvent(KK) {
            if ("signInViaRedirect" === KK.type) return super.onAuthEvent(KK);
            if ("unknown" !== KK.type) {
              if (KK.eventId) {
                const wK = await this.auth._redirectUserForId(KK.eventId);
                if (wK) return this.user = wK, super.onAuthEvent(KK);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Ya(KK, wK) {
          return ga(KK)._set(Ia(wK), "true")
        }

        function qa(KK, wK) {
          Pa.set(KK._key(), wK)
        }

        function ga(KK) {
          return Aw(KK._redirectPersistence)
        }

        function Ia(KK) {
          return rw(ca, KK.config.apiKey, KK.name)
        }

        function La(KK, wK, iK) {
          return async function(KK, wK, iK) {
            const pK = Mw(KK);
            IK(KK, wK, wi), await pK._initializationPromise;
            const aK = Xa(pK, iK);
            return await Ya(aK, pK), aK._openRedirect(pK, wK, "signInViaRedirect")
          }(KK, wK, iK)
        }

        function Ha(KK, wK, iK) {
          return async function(KK, wK, iK) {
            const aK = (0, pK.N)(KK);
            IK(aK.auth, wK, wi), await aK.auth._initializationPromise;
            const AK = Xa(aK.auth, iK);
            await Ya(AK, aK.auth);
            const XK = await Ca(aK);
            return AK._openRedirect(aK.auth, wK, "reauthViaRedirect", XK)
          }(KK, wK, iK)
        }

        function ha(KK, wK, iK) {
          return async function(KK, wK, iK) {
            const aK = (0, pK.N)(KK);
            IK(aK.auth, wK, wi), await aK.auth._initializationPromise;
            const AK = Xa(aK.auth, iK);
            await Yi(!1, aK, wK.providerId), await Ya(AK, aK.auth);
            const XK = await Ca(aK);
            return AK._openRedirect(aK.auth, wK, "linkViaRedirect", XK)
          }(KK, wK, iK)
        }
        async function Na(KK, wK) {
          return await Mw(KK)._initializationPromise, ba(KK, wK, !1)
        }
        async function ba(KK, wK) {
          let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const pK = Mw(KK),
            aK = Xa(pK, wK),
            AK = new ua(pK, aK, iK),
            XK = await AK.execute();
          return XK && !iK && (delete XK.user._redirectEventId, await pK._persistUserIfCurrent(XK.user), await pK._setRedirectUser(null, wK)), XK
        }
        async function Ca(KK) {
          const wK = Np(`${KK.uid}:::`);
          return KK._redirectEventId = wK, await KK.auth._setRedirectUser(KK), await KK.auth._persistUserIfCurrent(KK), wK
        }
        class Da {
          constructor(KK) {
            this.auth = KK, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(KK) {
            this.consumers.add(KK), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, KK) && (this.sendToConsumer(this.queuedRedirectEvent, KK), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(KK) {
            this.consumers.delete(KK)
          }
          onEvent(KK) {
            if (this.hasEventBeenHandled(KK)) return !1;
            let wK = !1;
            return this.consumers.forEach((iK => {
              this.isEventForConsumer(KK, iK) && (wK = !0, this.sendToConsumer(KK, iK), this.saveEventToCache(KK))
            })), this.hasHandledPotentialRedirect || ! function(KK) {
              switch (KK.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Ma(KK);
                default:
                  return !1
              }
            }(KK) || (this.hasHandledPotentialRedirect = !0, wK || (this.queuedRedirectEvent = KK, wK = !0)), wK
          }
          sendToConsumer(KK, wK) {
            var iK;
            if (KK.error && !Ma(KK)) {
              const pK = (null === (iK = KK.error.code) || void 0 === iK ? void 0 : iK.split("auth/")[1]) || "internal-error";
              wK.onError(qK(this.auth, pK))
            } else wK.onAuthEvent(KK)
          }
          isEventForConsumer(KK, wK) {
            const iK = null === wK.eventId || !!KK.eventId && KK.eventId === wK.eventId;
            return wK.filter.includes(KK.type) && iK
          }
          hasEventBeenHandled(KK) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ja(KK))
          }
          saveEventToCache(KK) {
            this.cachedEventUids.add(Ja(KK)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Ja(KK) {
          return [KK.type, KK.eventId, KK.sessionId, KK.tenantId].filter((KK => KK)).join("-")
        }

        function Ma(KK) {
          let {
            type: wK,
            error: iK
          } = KK;
          return "unknown" === wK && "auth/no-auth-event" === (null === iK || void 0 === iK ? void 0 : iK.code)
        }
        const Oa = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          da = /^https?/;
        async function fa(KK) {
          if (KK.config.emulator) return;
          const {
            authorizedDomains: wK
          } = await async function(KK) {
            return oK(KK, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(KK);
          for (const pK of wK) try {
            if (ea(pK)) return
          } catch (iK) {}
          YK(KK, "unauthorized-domain")
        }

        function ea(KK) {
          const wK = bK(),
            {
              protocol: iK,
              hostname: pK
            } = new URL(wK);
          if (KK.startsWith("chrome-extension://")) {
            const aK = new URL(KK);
            return "" === aK.hostname && "" === pK ? "chrome-extension:" === iK && KK.replace("chrome-extension://", "") === wK.replace("chrome-extension://", "") : "chrome-extension:" === iK && aK.hostname === pK
          }
          if (!da.test(iK)) return !1;
          if (Oa.test(KK)) return pK === KK;
          const aK = KK.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + aK + "|" + aK + ")$", "i").test(pK)
        }
        const oa = new JK(3e4, 6e4);

        function Fa() {
          const KK = Cp().___jsl;
          if (null === KK || void 0 === KK ? void 0 : KK.H)
            for (const wK of Object.keys(KK.H))
              if (KK.H[wK].r = KK.H[wK].r || [], KK.H[wK].L = KK.H[wK].L || [], KK.H[wK].r = [...KK.H[wK].L], KK.CP)
                for (let iK = 0; iK < KK.CP.length; iK++) KK.CP[iK] = null
        }
        let Za = null;

        function xa(KK) {
          return Za = Za || function(KK) {
            return new Promise(((wK, iK) => {
              var pK, aK, AK;

              function XK() {
                Fa(), gapi.load("gapi.iframes", {
                  callback: () => {
                    wK(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Fa(), iK(qK(KK, "network-request-failed"))
                  },
                  timeout: oa.get()
                })
              }
              if (null === (aK = null === (pK = Cp().gapi) || void 0 === pK ? void 0 : pK.iframes) || void 0 === aK ? void 0 : aK.Iframe) wK(gapi.iframes.getContext());
              else {
                if (!(null === (AK = Cp().gapi) || void 0 === AK ? void 0 : AK.load)) {
                  const wK = Nw("iframefcb");
                  return Cp()[wK] = () => {
                    gapi.load ? XK() : iK(qK(KK, "network-request-failed"))
                  }, hw(`https://apis.google.com/js/api.js?onload=${wK}`).catch((KK => iK(KK)))
                }
                XK()
              }
            })).catch((KK => {
              throw Za = null, KK
            }))
          }(KK), Za
        }
        const ya = new JK(5e3, 15e3),
          za = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Sa = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function ma(KK) {
          const wK = KK.config;
          HK(wK.authDomain, KK, "auth-domain-config-required");
          const iK = wK.emulator ? MK(wK, "emulator/auth/iframe") : `https://${KK.config.authDomain}/__/auth/iframe`,
            AK = {
              apiKey: wK.apiKey,
              appName: KK.name,
              v: aK.f
            },
            XK = Sa.get(KK.config.apiHost);
          XK && (AK.eid = XK);
          const VK = KK._getFrameworks();
          return VK.length && (AK.fw = VK.join(",")), `${iK}?${(0,pK.kb)(AK).slice(1)}`
        }
        const Ta = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Ga {
          constructor(KK) {
            this.window = KK, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (KK) {}
          }
        }

        function Ea(KK, wK, iK) {
          let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            AK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const XK = Math.max((window.screen.availHeight - AK) / 2, 0).toString(),
            VK = Math.max((window.screen.availWidth - aK) / 2, 0).toString();
          let rK = "";
          const QK = Object.assign(Object.assign({}, Ta), {
              width: aK.toString(),
              height: AK.toString(),
              top: XK,
              left: VK
            }),
            WK = (0, pK.Q)().toLowerCase();
          iK && (rK = sw(WK) ? "_blank" : iK), Uw(WK) && (wK = wK || "http://localhost", QK.scrollbars = "yes");
          const UK = Object.entries(QK).reduce(((KK, wK) => {
            let [iK, pK] = wK;
            return `${KK}${iK}=${pK},`
          }), "");
          if (function() {
              var KK;
              return uw(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pK.Q)()) && !!(null === (KK = window.navigator) || void 0 === KK ? void 0 : KK.standalone)
            }(WK) && "_self" !== rK) return function(KK, wK) {
            const iK = document.createElement("a");
            iK.href = KK, iK.target = wK;
            const pK = document.createEvent("MouseEvent");
            pK.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), iK.dispatchEvent(pK)
          }(wK || "", rK), new Ga(null);
          const vK = window.open(wK || "", rK, UK);
          HK(vK, KK, "popup-blocked");
          try {
            vK.focus()
          } catch (sK) {}
          return new Ga(vK)
        }
        const ka = "__/auth/handler",
          la = "emulator/auth/handler",
          na = encodeURIComponent("fac");
        async function Ba(KK, wK, iK, AK, XK, VK) {
            HK(KK.config.authDomain, KK, "auth-domain-config-required"), HK(KK.config.apiKey, KK, "invalid-api-key");
            const rK = {
              apiKey: KK.config.apiKey,
              appName: KK.name,
              authType: iK,
              redirectUrl: AK,
              v: aK.f,
              eventId: XK
            };
            if (wK instanceof wi) {
              wK.setDefaultLanguage(KK.languageCode), rK.providerId = wK.providerId || "", (0, pK.T)(wK.getCustomParameters()) || (rK.customParameters = JSON.stringify(wK.getCustomParameters()));
              for (const [KK, wK] of Object.entries(VK || {})) rK[KK] = wK
            }
            if (wK instanceof ii) {
              const KK = wK.getScopes().filter((KK => "" !== KK));
              KK.length > 0 && (rK.scopes = KK.join(","))
            }
            KK.tenantId && (rK.tid = KK.tenantId);
            const QK = rK;
            for (const pK of Object.keys(QK)) void 0 === QK[pK] && delete QK[pK];
            const WK = await KK._getAppCheckToken(),
              UK = WK ? `#${na}=${encodeURIComponent(WK)}` : "";
            return `${function(KK){let{config:wK}=KK;if(!wK.emulator)return`
            https: //${wK.authDomain}/${ka}`;return MK(wK,la)}(KK)}?${(0,pK.kb)(QK).slice(1)}${UK}`}const KA="webStorageSupport";const wA=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Hp,this._completeRedirectFn=ba,this._overrideRedirectResult=qa}async _openPopup(KK,wK,iK,pK){var aK;NK(null===(aK=this.eventManagers[KK._key()])||void 0===aK?void 0:aK.manager,"_initialize() not called before _openPopup()");return Ea(KK,await Ba(KK,wK,iK,bK(),pK),Np())}async _openRedirect(KK,wK,iK,pK){await this._originValidation(KK);return function(KK){Cp().location.href=KK}(await Ba(KK,wK,iK,bK(),pK)),new Promise((()=>{}))}_initialize(KK){const wK=KK._key();if(this.eventManagers[wK]){const{manager:KK,promise:iK}=this.eventManagers[wK];return KK?Promise.resolve(KK):(NK(iK,"If manager is not set, promise should be"),iK)}const iK=this.initAndGetManager(KK);return this.eventManagers[wK]={promise:iK},iK.catch((()=>{delete this.eventManagers[wK]})),iK}async initAndGetManager(KK){const wK=await async function(KK){const wK=await xa(KK),iK=Cp().gapi;return HK(iK,KK,"internal-error"),wK.open({where:document.body,url:ma(KK),messageHandlersFilter:iK.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:za,dontclear:!0},(wK=>new Promise((async(iK,pK)=>{await wK.restyle({setHideOnLeave:!1});const aK=qK(KK,"network-request-failed"),AK=Cp().setTimeout((()=>{pK(aK)}),ya.get());function XK(){Cp().clearTimeout(AK),iK(wK)}wK.ping(XK).then(XK,(()=>{pK(aK)}))}))))}(KK),iK=new Da(KK);return wK.register("authEvent",(wK=>{HK(null===wK||void 0===wK?void 0:wK.authEvent,KK,"invalid-auth-event");return{status:iK.onEvent(wK.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[KK._key()]={manager:iK},this.iframes[KK._key()]=wK,iK}_isIframeWebStorageSupported(KK,wK){this.iframes[KK._key()].send(KA,{type:KA},(iK=>{var pK;const aK=null===(pK=null===iK||void 0===iK?void 0:iK[0])||void 0===pK?void 0:pK[KA];void 0!==aK&&wK(!!aK),YK(KK,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(KK){const wK=KK._key();return this.originValidationPromises[wK]||(this.originValidationPromises[wK]=fa(KK)),this.originValidationPromises[wK]}get _shouldInitProactively(){return Yw()||vw()||uw()}};class iA{constructor(KK){this.factorId=KK}_process(KK,wK,iK){switch(wK.type){case"enroll":return this._finalizeEnroll(KK,wK.credential,iK);case"signin":return this._finalizeSignIn(KK,wK.credential);default:return hK("unexpected MultiFactorSessionType")}}}class pA extends iA{constructor(KK){super("phone"),this.credential=KK}static _fromCredential(KK){return new pA(KK)}_finalizeEnroll(KK,wK,iK){return function(KK,wK){return oK(KK,"POST","/v2/accounts/mfaEnrollment:finalize",eK(KK,wK))}(KK,{idToken:wK,displayName:iK,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(KK,wK){return function(KK,wK){return oK(KK,"POST","/v2/accounts/mfaSignIn:finalize",eK(KK,wK))}(KK,{mfaPendingCredential:wK,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class aA{constructor(){}static assertion(KK){return pA._fromCredential(KK)}}aA.FACTOR_ID="phone";class AA{static assertionForEnrollment(KK,wK){return XA._fromSecret(KK,wK)}static assertionForSignIn(KK,wK){return XA._fromEnrollmentId(KK,wK)}static async generateSecret(KK){const wK=KK;HK("undefined"!==typeof wK.auth,"internal-error");const iK=await(pK=wK.auth,aK={idToken:wK.credential,totpEnrollmentInfo:{}},oK(pK,"POST","/v2/accounts/mfaEnrollment:start",eK(pK,aK)));var pK,aK;return VA._fromStartTotpMfaEnrollmentResponse(iK,wK.auth)}}AA.FACTOR_ID="totp";class XA extends iA{constructor(KK,wK,iK){super("totp"),this.otp=KK,this.enrollmentId=wK,this.secret=iK}static _fromSecret(KK,wK){return new XA(wK,void 0,KK)}static _fromEnrollmentId(KK,wK){return new XA(wK,KK)}async _finalizeEnroll(KK,wK,iK){return HK("undefined"!==typeof this.secret,KK,"argument-error"),function(KK,wK){return oK(KK,"POST","/v2/accounts/mfaEnrollment:finalize",eK(KK,wK))}(KK,{idToken:wK,displayName:iK,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(KK,wK){HK(void 0!==this.enrollmentId&&void 0!==this.otp,KK,"argument-error");const iK={verificationCode:this.otp};return function(KK,wK){return oK(KK,"POST","/v2/accounts/mfaSignIn:finalize",eK(KK,wK))}(KK,{mfaPendingCredential:wK,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:iK})}}class VA{constructor(KK,wK,iK,pK,aK,AK,XK){this.sessionInfo=AK,this.auth=XK,this.secretKey=KK,this.hashingAlgorithm=wK,this.codeLength=iK,this.codeIntervalSeconds=pK,this.enrollmentCompletionDeadline=aK}static _fromStartTotpMfaEnrollmentResponse(KK,wK){return new VA(KK.totpSessionInfo.sharedSecretKey,KK.totpSessionInfo.hashingAlgorithm,KK.totpSessionInfo.verificationCodeLength,KK.totpSessionInfo.periodSec,new Date(KK.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),KK.totpSessionInfo.sessionInfo,wK)}_makeTotpVerificationInfo(KK){return{sessionInfo:this.sessionInfo,verificationCode:KK}}generateQrCodeUrl(KK,wK){var iK;let pK=!1;return(rA(KK)||rA(wK))&&(pK=!0),pK&&(rA(KK)&&(KK=(null===(iK=this.auth.currentUser)||void 0===iK?void 0:iK.email)||"unknownuser"),rA(wK)&&(wK=this.auth.name)),`otpauth://totp/${wK}:${KK}?secret=${this.secretKey}&issuer=${wK}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function rA(KK){return"undefined"===typeof KK||0===(null===KK||void 0===KK?void 0:KK.length)}var QA="@firebase/auth",WA="0.23.2";class UA{constructor(KK){this.auth=KK,this.internalListeners=new Map}getUid(){var KK;return this.assertAuthConfigured(),(null===(KK=this.auth.currentUser)||void 0===KK?void 0:KK.uid)||null}async getToken(KK){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(KK)}}addAuthTokenListener(KK){if(this.assertAuthConfigured(),this.internalListeners.has(KK))return;const wK=this.auth.onIdTokenChanged((wK=>{KK((null===wK||void 0===wK?void 0:wK.stsTokenManager.accessToken)||null)}));this.internalListeners.set(KK,wK),this.updateProactiveRefresh()}removeAuthTokenListener(KK){this.assertAuthConfigured();const wK=this.internalListeners.get(KK);wK&&(this.internalListeners.delete(KK),wK(),this.updateProactiveRefresh())}assertAuthConfigured(){HK(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const vA=(0,pK.L)("authIdTokenMaxAge")||300;let sA=null;const jA=KK=>async wK=>{const iK=wK&&await wK.getIdTokenResult(),pK=iK&&((new Date).getTime()-Date.parse(iK.issuedAtTime))/1e3;if(pK&&pK>vA)return;const aK=null===iK||void 0===iK?void 0:iK.token;sA!==aK&&(sA=aK,await fetch(KK,{method:aK?"POST":"DELETE",headers:aK?{Authorization:`Bearer ${aK}`}:{}}))};function tA(){let KK=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,aK.E)();const wK=(0,aK.o)(KK,"auth");if(wK.isInitialized())return wK.getImmediate();const iK=dw(KK,{popupRedirectResolver:wA,persistence:[xp,Ip,Hp]}),AK=(0,pK.L)("authTokenSyncURL");if(AK){const KK=jA(AK);Vp(iK,KK,(()=>KK(iK.currentUser))),Xp(iK,(wK=>KK(wK)))}const XK=(0,pK.I)("auth");return XK&&fw(iK,`http://${XK}`),iK}var RA;RA="Browser",(0,aK.r)(new VK.e("auth",((KK,wK)=>{let{options:iK}=wK;const pK=KK.getProvider("app").getImmediate(),aK=KK.getProvider("heartbeat"),AK=KK.getProvider("app-check-internal"),{apiKey:XK,authDomain:VK}=pK.options;HK(XK&&!XK.includes(":"),"invalid-api-key",{appName:pK.name});const rK={apiKey:XK,authDomain:VK,clientPlatform:RA,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:qw(RA)},QK=new Jw(pK,aK,AK,rK);return function(KK,wK){const iK=(null===wK||void 0===wK?void 0:wK.persistence)||[],pK=(Array.isArray(iK)?iK:[iK]).map(Aw);(null===wK||void 0===wK?void 0:wK.errorMap)&&KK._updateErrorMap(wK.errorMap),KK._initializeWithPersistence(pK,null===wK||void 0===wK?void 0:wK.popupRedirectResolver)}(QK,iK),QK}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((KK,wK,iK)=>{KK.getProvider("auth-internal").initialize()}))),(0,aK.r)(new VK.e("auth-internal",(KK=>(KK=>new UA(KK))(Mw(KK.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,aK.P)(QA,WA,function(KK){switch(KK){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(RA)),(0,aK.P)(QA,WA,"esm2017")}};Object.freeze(modules);for(const KK in modules)Object.freeze(modules[KK]);
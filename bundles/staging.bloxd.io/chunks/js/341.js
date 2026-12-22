/*! For license information please see n07lhx.341.ee684c4e.chunk.js.LICENSE.txt */
export const id = 341;
export const ids = [341];
export const modules = {
    43956: (kk, mk, Gk) => {
        Gk.r(mk), Gk.d(mk, {
          ActionCodeOperation: () => Mk,
          ActionCodeURL: () => sm,
          AuthCredential: () => bm,
          AuthErrorCodes: () => gk,
          EmailAuthCredential: () => Am,
          EmailAuthProvider: () => mG,
          FacebookAuthProvider: () => cG,
          FactorId: () => Jk,
          GithubAuthProvider: () => HG,
          GoogleAuthProvider: () => xG,
          OAuthCredential: () => Fm,
          OAuthProvider: () => hG,
          OperationType: () => jk,
          PhoneAuthCredential: () => rm,
          PhoneAuthProvider: () => Qh,
          PhoneMultiFactorGenerator: () => Gc,
          ProviderId: () => dk,
          RecaptchaVerifier: () => FQ,
          SAMLAuthProvider: () => dG,
          SignInMethod: () => Zk,
          TotpMultiFactorGenerator: () => Qc,
          TotpSecret: () => cc,
          TwitterAuthProvider: () => ZG,
          applyActionCode: () => aG,
          beforeAuthStateChanged: () => xQ,
          browserLocalPersistence: () => CQ,
          browserPopupRedirectResolver: () => sh,
          browserSessionPersistence: () => RQ,
          checkActionCode: () => wG,
          confirmPasswordReset: () => DG,
          connectAuthEmulator: () => Ym,
          createUserWithEmailAndPassword: () => YG,
          debugErrorMap: () => ek,
          deleteUser: () => jQ,
          fetchSignInMethodsForEmail: () => BG,
          getAdditionalUserInfo: () => GQ,
          getAuth: () => nc,
          getIdToken: () => zk,
          getIdTokenResult: () => Ak,
          getMultiFactorResolver: () => eQ,
          getRedirectResult: () => Lh,
          inMemoryPersistence: () => Jm,
          indexedDBLocalPersistence: () => KQ,
          initializeAuth: () => Em,
          initializeRecaptchaConfig: () => hQ,
          isSignInWithEmailLink: () => bG,
          linkWithCredential: () => PG,
          linkWithPhoneNumber: () => sQ,
          linkWithPopup: () => nh,
          linkWithRedirect: () => Ph,
          multiFactor: () => gQ,
          onAuthStateChanged: () => HQ,
          onIdTokenChanged: () => cQ,
          parseActionCodeURL: () => kG,
          prodErrorMap: () => Xk,
          reauthenticateWithCredential: () => LG,
          reauthenticateWithPhoneNumber: () => kh,
          reauthenticateWithPopup: () => Mh,
          reauthenticateWithRedirect: () => Rh,
          reload: () => mm,
          sendEmailVerification: () => NG,
          sendPasswordResetEmail: () => uG,
          sendSignInLinkToEmail: () => KG,
          setPersistence: () => QQ,
          signInAnonymously: () => eG,
          signInWithCredential: () => RG,
          signInWithCustomToken: () => iG,
          signInWithEmailAndPassword: () => OG,
          signInWithEmailLink: () => tG,
          signInWithPhoneNumber: () => rQ,
          signInWithPopup: () => jh,
          signInWithRedirect: () => oh,
          signOut: () => ZQ,
          unlink: () => lG,
          updateCurrentUser: () => dQ,
          updateEmail: () => zG,
          updatePassword: () => AG,
          updatePhoneNumber: () => Gh,
          updateProfile: () => VG,
          useDeviceLanguage: () => JQ,
          verifyBeforeUpdateEmail: () => WG,
          verifyPasswordResetCode: () => EG
        });
        var Qk = Gk(43939),
          hk = Gk(43929);

        function ck(kk, mk) {
          var Gk = {};
          for (var Qk in kk) Object.prototype.hasOwnProperty.call(kk, Qk) && mk.indexOf(Qk) < 0 && (Gk[Qk] = kk[Qk]);
          if (null != kk && "function" === typeof Object.getOwnPropertySymbols) {
            var hk = 0;
            for (Qk = Object.getOwnPropertySymbols(kk); hk < Qk.length; hk++) mk.indexOf(Qk[hk]) < 0 && Object.prototype.propertyIsEnumerable.call(kk, Qk[hk]) && (Gk[Qk[hk]] = kk[Qk[hk]])
          }
          return Gk
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var xk = Gk(43946),
          Hk = Gk(43934);
        const Jk = {
            PHONE: "phone",
            TOTP: "totp"
          },
          dk = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Zk = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          jk = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          Mk = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function nk() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const ek = function() {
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
          Xk = nk,
          Uk = new Qk.c("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          gk = {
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
          lk = new xk.f("@firebase/auth");

        function pk(kk) {
          if (lk.logLevel <= xk.c.ERROR) {
            for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
            lk.error(`Auth (${hk.e}): ${kk}`, ...Gk)
          }
        }

        function qk(kk) {
          for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
          throw Lk(kk, ...Gk)
        }

        function Ck(kk) {
          for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
          return Lk(kk, ...Gk)
        }

        function Rk(kk, mk, Gk) {
          const hk = Object.assign(Object.assign({}, Xk()), {
            [mk]: Gk
          });
          return new Qk.c("auth", "Firebase", hk).create(mk, {
            appName: kk.name
          })
        }

        function Pk(kk, mk, Gk) {
          if (!(mk instanceof Gk)) throw Gk.name !== mk.constructor.name && qk(kk, "argument-error"), Rk(kk, "argument-error", `Type of ${mk.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Lk(kk) {
          for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
          if ("string" !== typeof kk) {
            const mk = Gk[0],
              Qk = [...Gk.slice(1)];
            return Qk[0] && (Qk[0].appName = kk.name), kk._errorFactory.create(mk, ...Qk)
          }
          return Uk.create(kk, ...Gk)
        }

        function ik(kk, mk) {
          if (!kk) {
            for (var Gk = arguments.length, Qk = new Array(Gk > 2 ? Gk - 2 : 0), hk = 2; hk < Gk; hk++) Qk[hk - 2] = arguments[hk];
            throw Lk(mk, ...Qk)
          }
        }

        function Ik(kk) {
          const mk = "INTERNAL ASSERTION FAILED: " + kk;
          throw pk(mk), new Error(mk)
        }

        function Tk(kk, mk) {
          kk || Ik(mk)
        }

        function vk() {
          var kk;
          return "undefined" !== typeof self && (null === (kk = self.location) || void 0 === kk ? void 0 : kk.href) || ""
        }

        function Sk() {
          return "http:" === uk() || "https:" === uk()
        }

        function uk() {
          var kk;
          return "undefined" !== typeof self && (null === (kk = self.location) || void 0 === kk ? void 0 : kk.protocol) || null
        }
        class Dk {
          constructor(kk, mk) {
            this.shortDelay = kk, this.longDelay = mk, Tk(mk > kk, "Short delay should be less than long delay!"), this.isMobile = (0, Qk.Y)() || (0, Qk._)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Sk() || (0, Qk.O)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function ak(kk, mk) {
          Tk(kk.emulator, "Emulator should always be set here");
          const {
            url: Gk
          } = kk.emulator;
          return mk ? `${Gk}${mk.startsWith("/")?mk.slice(1):mk}` : Gk
        }
        class wk {
          static initialize(kk, mk, Gk) {
            this.fetchImpl = kk, mk && (this.headersImpl = mk), Gk && (this.responseImpl = Gk)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Ik("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Ik("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Ik("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Ek = {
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
          Yk = new Dk(3e4, 6e4);

        function Ok(kk, mk) {
          return kk.tenantId && !mk.tenantId ? Object.assign(Object.assign({}, mk), {
            tenantId: kk.tenantId
          }) : mk
        }
        async function Kk(kk, mk, Gk, hk) {
          return bk(kk, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let ck = {},
              xk = {};
            hk && ("GET" === mk ? xk = hk : ck = {
              body: JSON.stringify(hk)
            });
            const Hk = (0, Qk.eb)(Object.assign({
                key: kk.config.apiKey
              }, xk)).slice(1),
              Jk = await kk._getAdditionalHeaders();
            return Jk["Content-Type"] = "application/json", kk.languageCode && (Jk["X-Firebase-Locale"] = kk.languageCode), wk.fetch()(Bk(kk, kk.config.apiHost, Gk, Hk), Object.assign({
              method: mk,
              headers: Jk,
              referrerPolicy: "no-referrer"
            }, ck))
          }))
        }
        async function bk(kk, mk, Gk) {
          kk._canInitEmulator = !1;
          const hk = Object.assign(Object.assign({}, Ek), mk);
          try {
            const mk = new Nk(kk),
              Qk = await Promise.race([Gk(), mk.promise]);
            mk.clearNetworkTimeout();
            const ck = await Qk.json();
            if ("needConfirmation" in ck) throw Wk(kk, "account-exists-with-different-credential", ck);
            if (Qk.ok && !("errorMessage" in ck)) return ck;
            {
              const mk = Qk.ok ? ck.errorMessage : ck.error.message,
                [Gk, xk] = mk.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Gk) throw Wk(kk, "credential-already-in-use", ck);
              if ("EMAIL_EXISTS" === Gk) throw Wk(kk, "email-already-in-use", ck);
              if ("USER_DISABLED" === Gk) throw Wk(kk, "user-disabled", ck);
              const Hk = hk[Gk] || Gk.toLowerCase().replace(/[_\s]+/g, "-");
              if (xk) throw Rk(kk, Hk, xk);
              qk(kk, Hk)
            }
          } catch (ck) {
            if (ck instanceof Qk.d) throw ck;
            qk(kk, "network-request-failed", {
              message: String(ck)
            })
          }
        }
        async function tk(kk, mk, Gk, Qk) {
          let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const ck = await Kk(kk, mk, Gk, Qk, hk);
          return "mfaPendingCredential" in ck && qk(kk, "multi-factor-auth-required", {
            _serverResponse: ck
          }), ck
        }

        function Bk(kk, mk, Gk, Qk) {
          const hk = `${mk}${Gk}?${Qk}`;
          return kk.config.emulator ? ak(kk.config, hk) : `${kk.config.apiScheme}://${hk}`
        }
        class Nk {
          constructor(kk) {
            this.auth = kk, this.timer = null, this.promise = new Promise(((kk, mk) => {
              this.timer = setTimeout((() => mk(Ck(this.auth, "network-request-failed"))), Yk.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Wk(kk, mk, Gk) {
          const Qk = {
            appName: kk.name
          };
          Gk.email && (Qk.email = Gk.email), Gk.phoneNumber && (Qk.phoneNumber = Gk.phoneNumber);
          const hk = Ck(kk, mk, Qk);
          return hk.customData._tokenResponse = Gk, hk
        }

        function Vk(kk) {
          if (kk) try {
            const mk = new Date(Number(kk));
            if (!isNaN(mk.getTime())) return mk.toUTCString()
          } catch (mk) {}
        }

        function zk(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Qk.I)(kk).getIdToken(mk)
        }
        async function Ak(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Gk = (0, Qk.I)(kk),
            hk = await Gk.getIdToken(mk),
            ck = Fk(hk);
          ik(ck && ck.exp && ck.auth_time && ck.iat, Gk.auth, "internal-error");
          const xk = "object" === typeof ck.firebase ? ck.firebase : void 0,
            Hk = null === xk || void 0 === xk ? void 0 : xk.sign_in_provider;
          return {
            claims: ck,
            token: hk,
            authTime: Vk(yk(ck.auth_time)),
            issuedAtTime: Vk(yk(ck.iat)),
            expirationTime: Vk(yk(ck.exp)),
            signInProvider: Hk || null,
            signInSecondFactor: (null === xk || void 0 === xk ? void 0 : xk.sign_in_second_factor) || null
          }
        }

        function yk(kk) {
          return 1e3 * Number(kk)
        }

        function Fk(kk) {
          const [mk, Gk, hk] = kk.split(".");
          if (void 0 === mk || void 0 === Gk || void 0 === hk) return pk("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const kk = (0, Qk.l)(Gk);
            return kk ? JSON.parse(kk) : (pk("Failed to decode base64 JWT payload"), null)
          } catch (ck) {
            return pk("Caught error parsing JWT payload as JSON", null === ck || void 0 === ck ? void 0 : ck.toString()), null
          }
        }
        async function fk(kk, mk) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return mk;
          try {
            return await mk
          } catch (Gk) {
            throw Gk instanceof Qk.d && function(kk) {
              let {
                code: mk
              } = kk;
              return "auth/user-disabled" === mk || "auth/user-token-expired" === mk
            }(Gk) && kk.auth.currentUser === kk && await kk.auth.signOut(), Gk
          }
        }
        class rk {
          constructor(kk) {
            this.user = kk, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(kk) {
            var mk;
            if (kk) {
              const kk = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), kk
            } {
              this.errorBackoff = 3e4;
              const kk = (null !== (mk = this.user.stsTokenManager.expirationTime) && void 0 !== mk ? mk : 0) - Date.now() - 3e5;
              return Math.max(0, kk)
            }
          }
          schedule() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const mk = this.getInterval(kk);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), mk)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (kk) {
              return void("auth/network-request-failed" === (null === kk || void 0 === kk ? void 0 : kk.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class sk {
          constructor(kk, mk) {
            this.createdAt = kk, this.lastLoginAt = mk, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Vk(this.lastLoginAt), this.creationTime = Vk(this.createdAt)
          }
          _copy(kk) {
            this.createdAt = kk.createdAt, this.lastLoginAt = kk.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function km(kk) {
          var mk;
          const Gk = kk.auth,
            Qk = await kk.getIdToken(),
            hk = await fk(kk, async function(kk, mk) {
              return Kk(kk, "POST", "/v1/accounts:lookup", mk)
            }(Gk, {
              idToken: Qk
            }));
          ik(null === hk || void 0 === hk ? void 0 : hk.users.length, Gk, "internal-error");
          const xk = hk.users[0];
          kk._notifyReloadListener(xk);
          const Hk = (null === (mk = xk.providerUserInfo) || void 0 === mk ? void 0 : mk.length) ? xk.providerUserInfo.map((kk => {
            var {
              providerId: mk
            } = kk, Gk = ck(kk, ["providerId"]);
            return {
              providerId: mk,
              uid: Gk.rawId || "",
              displayName: Gk.displayName || null,
              email: Gk.email || null,
              phoneNumber: Gk.phoneNumber || null,
              photoURL: Gk.photoUrl || null
            }
          })) : [];
          const Jk = (dk = kk.providerData, Zk = Hk, [...dk.filter((kk => !Zk.some((mk => mk.providerId === kk.providerId)))), ...Zk]);
          var dk, Zk;
          const jk = kk.isAnonymous,
            Mk = !(kk.email && xk.passwordHash) && !(null === Jk || void 0 === Jk ? void 0 : Jk.length),
            nk = !!jk && Mk,
            ek = {
              uid: xk.localId,
              displayName: xk.displayName || null,
              photoURL: xk.photoUrl || null,
              email: xk.email || null,
              emailVerified: xk.emailVerified || !1,
              phoneNumber: xk.phoneNumber || null,
              tenantId: xk.tenantId || null,
              providerData: Jk,
              metadata: new sk(xk.createdAt, xk.lastLoginAt),
              isAnonymous: nk
            };
          Object.assign(kk, ek)
        }
        async function mm(kk) {
          const mk = (0, Qk.I)(kk);
          await km(mk), await mk.auth._persistUserIfCurrent(mk), mk.auth._notifyListenersIfCurrent(mk)
        }
        class Gm {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(kk) {
            ik(kk.idToken, "internal-error"), ik("undefined" !== typeof kk.idToken, "internal-error"), ik("undefined" !== typeof kk.refreshToken, "internal-error");
            const mk = "expiresIn" in kk && "undefined" !== typeof kk.expiresIn ? Number(kk.expiresIn) : function(kk) {
              const mk = Fk(kk);
              return ik(mk, "internal-error"), ik("undefined" !== typeof mk.exp, "internal-error"), ik("undefined" !== typeof mk.iat, "internal-error"), Number(mk.exp) - Number(mk.iat)
            }(kk.idToken);
            this.updateTokensAndExpiration(kk.idToken, kk.refreshToken, mk)
          }
          async getToken(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return ik(!this.accessToken || this.refreshToken, kk, "user-token-expired"), mk || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(kk, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(kk, mk) {
            const {
              accessToken: Gk,
              refreshToken: hk,
              expiresIn: ck
            } = await async function(kk, mk) {
              const Gk = await bk(kk, {}, (async () => {
                const Gk = (0, Qk.eb)({
                    grant_type: "refresh_token",
                    refresh_token: mk
                  }).slice(1),
                  {
                    tokenApiHost: hk,
                    apiKey: ck
                  } = kk.config,
                  xk = Bk(kk, hk, "/v1/token", `key=${ck}`),
                  Hk = await kk._getAdditionalHeaders();
                return Hk["Content-Type"] = "application/x-www-form-urlencoded", wk.fetch()(xk, {
                  method: "POST",
                  headers: Hk,
                  body: Gk
                })
              }));
              return {
                accessToken: Gk.access_token,
                expiresIn: Gk.expires_in,
                refreshToken: Gk.refresh_token
              }
            }(kk, mk);
            this.updateTokensAndExpiration(Gk, hk, Number(ck))
          }
          updateTokensAndExpiration(kk, mk, Gk) {
            this.refreshToken = mk || null, this.accessToken = kk || null, this.expirationTime = Date.now() + 1e3 * Gk
          }
          static fromJSON(kk, mk) {
            const {
              refreshToken: Gk,
              accessToken: Qk,
              expirationTime: hk
            } = mk, ck = new Gm;
            return Gk && (ik("string" === typeof Gk, "internal-error", {
              appName: kk
            }), ck.refreshToken = Gk), Qk && (ik("string" === typeof Qk, "internal-error", {
              appName: kk
            }), ck.accessToken = Qk), hk && (ik("number" === typeof hk, "internal-error", {
              appName: kk
            }), ck.expirationTime = hk), ck
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(kk) {
            this.accessToken = kk.accessToken, this.refreshToken = kk.refreshToken, this.expirationTime = kk.expirationTime
          }
          _clone() {
            return Object.assign(new Gm, this.toJSON())
          }
          _performRefresh() {
            return Ik("not implemented")
          }
        }

        function Qm(kk, mk) {
          ik("string" === typeof kk || "undefined" === typeof kk, "internal-error", {
            appName: mk
          })
        }
        class hm {
          constructor(kk) {
            var {
              uid: mk,
              auth: Gk,
              stsTokenManager: Qk
            } = kk, hk = ck(kk, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new rk(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = mk, this.auth = Gk, this.stsTokenManager = Qk, this.accessToken = Qk.accessToken, this.displayName = hk.displayName || null, this.email = hk.email || null, this.emailVerified = hk.emailVerified || !1, this.phoneNumber = hk.phoneNumber || null, this.photoURL = hk.photoURL || null, this.isAnonymous = hk.isAnonymous || !1, this.tenantId = hk.tenantId || null, this.providerData = hk.providerData ? [...hk.providerData] : [], this.metadata = new sk(hk.createdAt || void 0, hk.lastLoginAt || void 0)
          }
          async getIdToken(kk) {
            const mk = await fk(this, this.stsTokenManager.getToken(this.auth, kk));
            return ik(mk, this.auth, "internal-error"), this.accessToken !== mk && (this.accessToken = mk, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), mk
          }
          getIdTokenResult(kk) {
            return Ak(this, kk)
          }
          reload() {
            return mm(this)
          }
          _assign(kk) {
            this !== kk && (ik(this.uid === kk.uid, this.auth, "internal-error"), this.displayName = kk.displayName, this.photoURL = kk.photoURL, this.email = kk.email, this.emailVerified = kk.emailVerified, this.phoneNumber = kk.phoneNumber, this.isAnonymous = kk.isAnonymous, this.tenantId = kk.tenantId, this.providerData = kk.providerData.map((kk => Object.assign({}, kk))), this.metadata._copy(kk.metadata), this.stsTokenManager._assign(kk.stsTokenManager))
          }
          _clone(kk) {
            const mk = new hm(Object.assign(Object.assign({}, this), {
              auth: kk,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return mk.metadata._copy(this.metadata), mk
          }
          _onReload(kk) {
            ik(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = kk, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(kk) {
            this.reloadListener ? this.reloadListener(kk) : this.reloadUserInfo = kk
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Gk = !1;
            kk.idToken && kk.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(kk), Gk = !0), mk && await km(this), await this.auth._persistUserIfCurrent(this), Gk && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const kk = await this.getIdToken();
            return await fk(this, async function(kk, mk) {
              return Kk(kk, "POST", "/v1/accounts:delete", mk)
            }(this.auth, {
              idToken: kk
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
              providerData: this.providerData.map((kk => Object.assign({}, kk))),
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
          static _fromJSON(kk, mk) {
            var Gk, Qk, hk, ck, xk, Hk, Jk, dk;
            const Zk = null !== (Gk = mk.displayName) && void 0 !== Gk ? Gk : void 0,
              jk = null !== (Qk = mk.email) && void 0 !== Qk ? Qk : void 0,
              Mk = null !== (hk = mk.phoneNumber) && void 0 !== hk ? hk : void 0,
              nk = null !== (ck = mk.photoURL) && void 0 !== ck ? ck : void 0,
              ek = null !== (xk = mk.tenantId) && void 0 !== xk ? xk : void 0,
              Xk = null !== (Hk = mk._redirectEventId) && void 0 !== Hk ? Hk : void 0,
              Uk = null !== (Jk = mk.createdAt) && void 0 !== Jk ? Jk : void 0,
              gk = null !== (dk = mk.lastLoginAt) && void 0 !== dk ? dk : void 0,
              {
                uid: lk,
                emailVerified: pk,
                isAnonymous: qk,
                providerData: Ck,
                stsTokenManager: Rk
              } = mk;
            ik(lk && Rk, kk, "internal-error");
            const Pk = Gm.fromJSON(this.name, Rk);
            ik("string" === typeof lk, kk, "internal-error"), Qm(Zk, kk.name), Qm(jk, kk.name), ik("boolean" === typeof pk, kk, "internal-error"), ik("boolean" === typeof qk, kk, "internal-error"), Qm(Mk, kk.name), Qm(nk, kk.name), Qm(ek, kk.name), Qm(Xk, kk.name), Qm(Uk, kk.name), Qm(gk, kk.name);
            const Lk = new hm({
              uid: lk,
              auth: kk,
              email: jk,
              emailVerified: pk,
              displayName: Zk,
              isAnonymous: qk,
              photoURL: nk,
              phoneNumber: Mk,
              tenantId: ek,
              stsTokenManager: Pk,
              createdAt: Uk,
              lastLoginAt: gk
            });
            return Ck && Array.isArray(Ck) && (Lk.providerData = Ck.map((kk => Object.assign({}, kk)))), Xk && (Lk._redirectEventId = Xk), Lk
          }
          static async _fromIdTokenResponse(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Qk = new Gm;
            Qk.updateFromServerResponse(mk);
            const hk = new hm({
              uid: mk.localId,
              auth: kk,
              stsTokenManager: Qk,
              isAnonymous: Gk
            });
            return await km(hk), hk
          }
        }
        const cm = new Map;

        function xm(kk) {
          Tk(kk instanceof Function, "Expected a class definition");
          let mk = cm.get(kk);
          return mk ? (Tk(mk instanceof kk, "Instance stored in cache mismatched with class"), mk) : (mk = new kk, cm.set(kk, mk), mk)
        }
        class Hm {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(kk, mk) {
            this.storage[kk] = mk
          }
          async _get(kk) {
            const mk = this.storage[kk];
            return void 0 === mk ? null : mk
          }
          async _remove(kk) {
            delete this.storage[kk]
          }
          _addListener(kk, mk) {}
          _removeListener(kk, mk) {}
        }
        Hm.type = "NONE";
        const Jm = Hm;

        function dm(kk, mk, Gk) {
          return `firebase:${kk}:${mk}:${Gk}`
        }
        class Zm {
          constructor(kk, mk, Gk) {
            this.persistence = kk, this.auth = mk, this.userKey = Gk;
            const {
              config: Qk,
              name: hk
            } = this.auth;
            this.fullUserKey = dm(this.userKey, Qk.apiKey, hk), this.fullPersistenceKey = dm("persistence", Qk.apiKey, hk), this.boundEventHandler = mk._onStorageEvent.bind(mk), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(kk) {
            return this.persistence._set(this.fullUserKey, kk.toJSON())
          }
          async getCurrentUser() {
            const kk = await this.persistence._get(this.fullUserKey);
            return kk ? hm._fromJSON(this.auth, kk) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(kk) {
            if (this.persistence === kk) return;
            const mk = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = kk, mk ? this.setCurrentUser(mk) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!mk.length) return new Zm(xm(Jm), kk, Gk);
            const Qk = (await Promise.all(mk.map((async kk => {
              if (await kk._isAvailable()) return kk
            })))).filter((kk => kk));
            let hk = Qk[0] || xm(Jm);
            const ck = dm(Gk, kk.config.apiKey, kk.name);
            let xk = null;
            for (const dk of mk) try {
              const mk = await dk._get(ck);
              if (mk) {
                const Gk = hm._fromJSON(kk, mk);
                dk !== hk && (xk = Gk), hk = dk;
                break
              }
            } catch (Jk) {}
            const Hk = Qk.filter((kk => kk._shouldAllowMigration));
            return hk._shouldAllowMigration && Hk.length ? (hk = Hk[0], xk && await hk._set(ck, xk.toJSON()), await Promise.all(mk.map((async kk => {
              if (kk !== hk) try {
                await kk._remove(ck)
              } catch (Jk) {}
            }))), new Zm(hk, kk, Gk)) : new Zm(hk, kk, Gk)
          }
        }

        function jm(kk) {
          const mk = kk.toLowerCase();
          if (mk.includes("opera/") || mk.includes("opr/") || mk.includes("opios/")) return "Opera";
          if (Xm(mk)) return "IEMobile";
          if (mk.includes("msie") || mk.includes("trident/")) return "IE";
          if (mk.includes("edge/")) return "Edge";
          if (Mm(mk)) return "Firefox";
          if (mk.includes("silk/")) return "Silk";
          if (gm(mk)) return "Blackberry";
          if (lm(mk)) return "Webos";
          if (nm(mk)) return "Safari";
          if ((mk.includes("chrome/") || em(mk)) && !mk.includes("edge/")) return "Chrome";
          if (Um(mk)) return "Android";
          {
            const mk = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Gk = kk.match(mk);
            if (2 === (null === Gk || void 0 === Gk ? void 0 : Gk.length)) return Gk[1]
          }
          return "Other"
        }

        function Mm() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.K)();
          return /firefox\//i.test(kk)
        }

        function nm() {
          const kk = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.K)()).toLowerCase();
          return kk.includes("safari/") && !kk.includes("chrome/") && !kk.includes("crios/") && !kk.includes("android")
        }

        function em() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.K)();
          return /crios\//i.test(kk)
        }

        function Xm() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.K)();
          return /iemobile/i.test(kk)
        }

        function Um() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.K)();
          return /android/i.test(kk)
        }

        function gm() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.K)();
          return /blackberry/i.test(kk)
        }

        function lm() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.K)();
          return /webos/i.test(kk)
        }

        function pm() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.K)();
          return /iphone|ipad|ipod/i.test(kk) || /macintosh/i.test(kk) && /mobile/i.test(kk)
        }

        function qm() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.K)();
          return pm(kk) || Um(kk) || lm(kk) || gm(kk) || /windows phone/i.test(kk) || Xm(kk)
        }

        function Cm(kk) {
          let mk, Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (kk) {
            case "Browser":
              mk = jm((0, Qk.K)());
              break;
            case "Worker":
              mk = `${jm((0,Qk.K)())}-${kk}`;
              break;
            default:
              mk = kk
          }
          const ck = Gk.length ? Gk.join(",") : "FirebaseCore-web";
          return `${mk}/JsCore/${hk.e}/${ck}`
        }
        async function om(kk, mk) {
          return Kk(kk, "GET", "/v2/recaptchaConfig", Ok(kk, mk))
        }

        function Rm(kk) {
          return void 0 !== kk && void 0 !== kk.getResponse
        }

        function Pm(kk) {
          return void 0 !== kk && void 0 !== kk.enterprise
        }
        class Lm {
          constructor(kk) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === kk.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = kk.recaptchaKey.split("/")[3], this.emailPasswordEnabled = kk.recaptchaEnforcementState.some((kk => "EMAIL_PASSWORD_PROVIDER" === kk.provider && "OFF" !== kk.enforcementState))
          }
        }

        function im(kk) {
          return new Promise(((mk, Gk) => {
            const Qk = document.createElement("script");
            Qk.setAttribute("src", kk), Qk.onload = mk, Qk.onerror = kk => {
                const mk = Ck("internal-error");
                mk.customData = kk, Gk(mk)
              }, Qk.type = "text/javascript", Qk.charset = "UTF-8",
              function() {
                var kk, mk;
                return null !== (mk = null === (kk = document.getElementsByTagName("head")) || void 0 === kk ? void 0 : kk[0]) && void 0 !== mk ? mk : document
              }().appendChild(Qk)
          }))
        }

        function Im(kk) {
          return `__${kk}${Math.floor(1e6*Math.random())}`
        }
        class Tm {
          constructor(kk) {
            this.type = "recaptcha-enterprise", this.auth = am(kk)
          }
          async verify() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Gk(mk, Gk, Qk) {
              const hk = window.grecaptcha;
              Pm(hk) ? hk.enterprise.ready((() => {
                hk.enterprise.execute(mk, {
                  action: kk
                }).then((kk => {
                  Gk(kk)
                })).catch((() => {
                  Gk("NO_RECAPTCHA")
                }))
              })) : Qk(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((kk, Qk) => {
              (async function(kk) {
                if (!mk) {
                  if (null == kk.tenantId && null != kk._agentRecaptchaConfig) return kk._agentRecaptchaConfig.siteKey;
                  if (null != kk.tenantId && void 0 !== kk._tenantRecaptchaConfigs[kk.tenantId]) return kk._tenantRecaptchaConfigs[kk.tenantId].siteKey
                }
                return new Promise((async (mk, Gk) => {
                  om(kk, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Qk => {
                    if (void 0 !== Qk.recaptchaKey) {
                      const Gk = new Lm(Qk);
                      return null == kk.tenantId ? kk._agentRecaptchaConfig = Gk : kk._tenantRecaptchaConfigs[kk.tenantId] = Gk, mk(Gk.siteKey)
                    }
                    Gk(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((kk => {
                    Gk(kk)
                  }))
                }))
              })(this.auth).then((hk => {
                if (!mk && Pm(window.grecaptcha)) Gk(hk, kk, Qk);
                else {
                  if ("undefined" === typeof window) return void Qk(new Error("RecaptchaVerifier is only supported in browser"));
                  im("https://www.google.com/recaptcha/enterprise.js?render=" + hk).then((() => {
                    Gk(hk, kk, Qk)
                  })).catch((kk => {
                    Qk(kk)
                  }))
                }
              })).catch((kk => {
                Qk(kk)
              }))
            }))
          }
        }
        async function Sm(kk, mk, Gk) {
          let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const hk = new Tm(kk);
          let ck;
          try {
            ck = await hk.verify(Gk)
          } catch (Hk) {
            ck = await hk.verify(Gk, !0)
          }
          const xk = Object.assign({}, mk);
          return Qk ? Object.assign(xk, {
            captchaResp: ck
          }) : Object.assign(xk, {
            captchaResponse: ck
          }), Object.assign(xk, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(xk, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), xk
        }
        class um {
          constructor(kk) {
            this.auth = kk, this.queue = []
          }
          pushCallback(kk, mk) {
            const Gk = mk => new Promise(((Gk, Qk) => {
              try {
                Gk(kk(mk))
              } catch (hk) {
                Qk(hk)
              }
            }));
            Gk.onAbort = mk, this.queue.push(Gk);
            const Qk = this.queue.length - 1;
            return () => {
              this.queue[Qk] = () => Promise.resolve()
            }
          }
          async runMiddleware(kk) {
            if (this.auth.currentUser === kk) return;
            const mk = [];
            try {
              for (const Gk of this.queue) await Gk(kk), Gk.onAbort && mk.push(Gk.onAbort)
            } catch (Gk) {
              mk.reverse();
              for (const kk of mk) try {
                kk()
              } catch (Qk) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Gk || void 0 === Gk ? void 0 : Gk.message
              })
            }
          }
        }
        class Dm {
          constructor(kk, mk, Gk, Qk) {
            this.app = kk, this.heartbeatServiceProvider = mk, this.appCheckServiceProvider = Gk, this.config = Qk, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new wm(this), this.idTokenSubscription = new wm(this), this.beforeStateQueue = new um(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Uk, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = kk.name, this.clientVersion = Qk.sdkClientVersion
          }
          _initializeWithPersistence(kk, mk) {
            return mk && (this._popupRedirectResolver = xm(mk)), this._initializationPromise = this.queue((async () => {
              var Gk, Qk;
              if (!this._deleted && (this.persistenceManager = await Zm.create(this, kk), !this._deleted)) {
                if (null === (Gk = this._popupRedirectResolver) || void 0 === Gk ? void 0 : Gk._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (hk) {}
                await this.initializeCurrentUser(mk), this.lastNotifiedUid = (null === (Qk = this.currentUser) || void 0 === Qk ? void 0 : Qk.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const kk = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || kk ? this.currentUser && kk && this.currentUser.uid === kk.uid ? (this._currentUser._assign(kk), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(kk, !0) : void 0
          }
          async initializeCurrentUser(kk) {
            var mk;
            const Gk = await this.assertedPersistence.getCurrentUser();
            let Qk = Gk,
              hk = !1;
            if (kk && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Gk = null === (mk = this.redirectUser) || void 0 === mk ? void 0 : mk._redirectEventId,
                ck = null === Qk || void 0 === Qk ? void 0 : Qk._redirectEventId,
                xk = await this.tryRedirectSignIn(kk);
              Gk && Gk !== ck || !(null === xk || void 0 === xk ? void 0 : xk.user) || (Qk = xk.user, hk = !0)
            }
            if (!Qk) return this.directlySetCurrentUser(null);
            if (!Qk._redirectEventId) {
              if (hk) try {
                await this.beforeStateQueue.runMiddleware(Qk)
              } catch (ck) {
                Qk = Gk, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(ck)))
              }
              return Qk ? this.reloadAndSetCurrentUserOrClear(Qk) : this.directlySetCurrentUser(null)
            }
            return ik(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Qk._redirectEventId ? this.directlySetCurrentUser(Qk) : this.reloadAndSetCurrentUserOrClear(Qk)
          }
          async tryRedirectSignIn(kk) {
            let mk = null;
            try {
              mk = await this._popupRedirectResolver._completeRedirectFn(this, kk, !0)
            } catch (Gk) {
              await this._setRedirectUser(null)
            }
            return mk
          }
          async reloadAndSetCurrentUserOrClear(kk) {
            try {
              await km(kk)
            } catch (mk) {
              if ("auth/network-request-failed" !== (null === mk || void 0 === mk ? void 0 : mk.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(kk)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const kk = navigator;
              return kk.languages && kk.languages[0] || kk.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(kk) {
            const mk = kk ? (0, Qk.I)(kk) : null;
            return mk && ik(mk.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(mk && mk._clone(this))
          }
          async _updateCurrentUser(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return kk && ik(this.tenantId === kk.tenantId, this, "tenant-id-mismatch"), mk || await this.beforeStateQueue.runMiddleware(kk), this.queue((async () => {
              await this.directlySetCurrentUser(kk), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(kk) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(xm(kk))
            }))
          }
          async initializeRecaptchaConfig() {
            const kk = await om(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              mk = new Lm(kk);
            if (null == this.tenantId ? this._agentRecaptchaConfig = mk : this._tenantRecaptchaConfigs[this.tenantId] = mk, mk.emailPasswordEnabled) {
              new Tm(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(kk) {
            this._errorFactory = new Qk.c("auth", "Firebase", kk())
          }
          onAuthStateChanged(kk, mk, Gk) {
            return this.registerStateListener(this.authStateSubscription, kk, mk, Gk)
          }
          beforeAuthStateChanged(kk, mk) {
            return this.beforeStateQueue.pushCallback(kk, mk)
          }
          onIdTokenChanged(kk, mk, Gk) {
            return this.registerStateListener(this.idTokenSubscription, kk, mk, Gk)
          }
          toJSON() {
            var kk;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (kk = this._currentUser) || void 0 === kk ? void 0 : kk.toJSON()
            }
          }
          async _setRedirectUser(kk, mk) {
            const Gk = await this.getOrInitRedirectPersistenceManager(mk);
            return null === kk ? Gk.removeCurrentUser() : Gk.setCurrentUser(kk)
          }
          async getOrInitRedirectPersistenceManager(kk) {
            if (!this.redirectPersistenceManager) {
              const mk = kk && xm(kk) || this._popupRedirectResolver;
              ik(mk, this, "argument-error"), this.redirectPersistenceManager = await Zm.create(this, [xm(mk._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(kk) {
            var mk, Gk;
            return this._isInitialized && await this.queue((async () => {})), (null === (mk = this._currentUser) || void 0 === mk ? void 0 : mk._redirectEventId) === kk ? this._currentUser : (null === (Gk = this.redirectUser) || void 0 === Gk ? void 0 : Gk._redirectEventId) === kk ? this.redirectUser : null
          }
          async _persistUserIfCurrent(kk) {
            if (kk === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(kk)))
          }
          _notifyListenersIfCurrent(kk) {
            kk === this.currentUser && this.notifyAuthListeners()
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
            var kk, mk;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Gk = null !== (mk = null === (kk = this.currentUser) || void 0 === kk ? void 0 : kk.uid) && void 0 !== mk ? mk : null;
            this.lastNotifiedUid !== Gk && (this.lastNotifiedUid = Gk, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(kk, mk, Gk, Qk) {
            if (this._deleted) return () => {};
            const hk = "function" === typeof mk ? mk : mk.next.bind(mk),
              ck = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return ik(ck, this, "internal-error"), ck.then((() => hk(this.currentUser))), "function" === typeof mk ? kk.addObserver(mk, Gk, Qk) : kk.addObserver(mk)
          }
          async directlySetCurrentUser(kk) {
            this.currentUser && this.currentUser !== kk && this._currentUser._stopProactiveRefresh(), kk && this.isProactiveRefreshEnabled && kk._startProactiveRefresh(), this.currentUser = kk, kk ? await this.assertedPersistence.setCurrentUser(kk) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(kk) {
            return this.operations = this.operations.then(kk, kk), this.operations
          }
          get assertedPersistence() {
            return ik(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(kk) {
            kk && !this.frameworks.includes(kk) && (this.frameworks.push(kk), this.frameworks.sort(), this.clientVersion = Cm(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var kk;
            const mk = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (mk["X-Firebase-gmpid"] = this.app.options.appId);
            const Gk = await (null === (kk = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === kk ? void 0 : kk.getHeartbeatsHeader());
            Gk && (mk["X-Firebase-Client"] = Gk);
            const Qk = await this._getAppCheckToken();
            return Qk && (mk["X-Firebase-AppCheck"] = Qk), mk
          }
          async _getAppCheckToken() {
            var kk;
            const mk = await (null === (kk = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === kk ? void 0 : kk.getToken());
            return (null === mk || void 0 === mk ? void 0 : mk.error) && function(kk) {
              if (lk.logLevel <= xk.c.WARN) {
                for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
                lk.warn(`Auth (${hk.e}): ${kk}`, ...Gk)
              }
            }(`Error while retrieving App Check token: ${mk.error}`), null === mk || void 0 === mk ? void 0 : mk.token
          }
        }

        function am(kk) {
          return (0, Qk.I)(kk)
        }
        class wm {
          constructor(kk) {
            this.auth = kk, this.observer = null, this.addObserver = (0, Qk.v)((kk => this.observer = kk))
          }
          get next() {
            return ik(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function Em(kk, mk) {
          const Gk = (0, hk.q)(kk, "auth");
          if (Gk.isInitialized()) {
            const kk = Gk.getImmediate(),
              hk = Gk.getOptions();
            if ((0, Qk.x)(hk, null !== mk && void 0 !== mk ? mk : {})) return kk;
            qk(kk, "already-initialized")
          }
          return Gk.initialize({
            options: mk
          })
        }

        function Ym(kk, mk, Gk) {
          const Qk = am(kk);
          ik(Qk._canInitEmulator, Qk, "emulator-config-failed"), ik(/^https?:\/\//.test(mk), Qk, "invalid-emulator-scheme");
          const hk = !!(null === Gk || void 0 === Gk ? void 0 : Gk.disableWarnings),
            ck = Om(mk),
            {
              host: xk,
              port: Hk
            } = function(kk) {
              const mk = Om(kk),
                Gk = /(\/\/)?([^?#/]+)/.exec(kk.substr(mk.length));
              if (!Gk) return {
                host: "",
                port: null
              };
              const Qk = Gk[2].split("@").pop() || "",
                hk = /^(\[[^\]]+\])(:|$)/.exec(Qk);
              if (hk) {
                const kk = hk[1];
                return {
                  host: kk,
                  port: Km(Qk.substr(kk.length + 1))
                }
              } {
                const [kk, mk] = Qk.split(":");
                return {
                  host: kk,
                  port: Km(mk)
                }
              }
            }(mk),
            Jk = null === Hk ? "" : `:${Hk}`;
          Qk.config.emulator = {
            url: `${ck}//${xk}${Jk}/`
          }, Qk.settings.appVerificationDisabledForTesting = !0, Qk.emulatorConfig = Object.freeze({
            host: xk,
            port: Hk,
            protocol: ck.replace(":", ""),
            options: Object.freeze({
              disableWarnings: hk
            })
          }), hk || function() {
            function kk() {
              const kk = document.createElement("p"),
                mk = kk.style;
              kk.innerText = "Running in emulator mode. Do not use with production credentials.", mk.position = "fixed", mk.width = "100%", mk.backgroundColor = "#ffffff", mk.border = ".1em solid #000000", mk.color = "#b50000", mk.bottom = "0px", mk.left = "0px", mk.margin = "0px", mk.zIndex = "10000", mk.textAlign = "center", kk.classList.add("firebase-emulator-warning"), document.body.appendChild(kk)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", kk) : kk())
          }()
        }

        function Om(kk) {
          const mk = kk.indexOf(":");
          return mk < 0 ? "" : kk.substr(0, mk + 1)
        }

        function Km(kk) {
          if (!kk) return null;
          const mk = Number(kk);
          return isNaN(mk) ? null : mk
        }
        class bm {
          constructor(kk, mk) {
            this.providerId = kk, this.signInMethod = mk
          }
          toJSON() {
            return Ik("not implemented")
          }
          _getIdTokenResponse(kk) {
            return Ik("not implemented")
          }
          _linkToIdToken(kk, mk) {
            return Ik("not implemented")
          }
          _getReauthenticationResolver(kk) {
            return Ik("not implemented")
          }
        }
        async function tm(kk, mk) {
          return Kk(kk, "POST", "/v1/accounts:resetPassword", Ok(kk, mk))
        }
        async function Bm(kk, mk) {
          return Kk(kk, "POST", "/v1/accounts:update", mk)
        }
        async function Nm(kk, mk) {
          return tk(kk, "POST", "/v1/accounts:signInWithPassword", Ok(kk, mk))
        }
        async function Wm(kk, mk) {
          return Kk(kk, "POST", "/v1/accounts:sendOobCode", Ok(kk, mk))
        }
        async function Vm(kk, mk) {
          return Wm(kk, mk)
        }
        async function zm(kk, mk) {
          return Wm(kk, mk)
        }
        class Am extends bm {
          constructor(kk, mk, Gk) {
            let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Gk), this._email = kk, this._password = mk, this._tenantId = Qk
          }
          static _fromEmailAndPassword(kk, mk) {
            return new Am(kk, mk, "password")
          }
          static _fromEmailAndCode(kk, mk) {
            return new Am(kk, mk, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(kk) {
            const mk = "string" === typeof kk ? JSON.parse(kk) : kk;
            if ((null === mk || void 0 === mk ? void 0 : mk.email) && (null === mk || void 0 === mk ? void 0 : mk.password)) {
              if ("password" === mk.signInMethod) return this._fromEmailAndPassword(mk.email, mk.password);
              if ("emailLink" === mk.signInMethod) return this._fromEmailAndCode(mk.email, mk.password, mk.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(kk) {
            var mk;
            switch (this.signInMethod) {
              case "password":
                const Gk = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (mk = kk._getRecaptchaConfig()) || void 0 === mk ? void 0 : mk.emailPasswordEnabled) {
                  const mk = await Sm(kk, Gk, "signInWithPassword");
                  return Nm(kk, mk)
                }
                return Nm(kk, Gk).catch((async mk => {
                  if ("auth/missing-recaptcha-token" === mk.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const mk = await Sm(kk, Gk, "signInWithPassword");
                    return Nm(kk, mk)
                  }
                  return Promise.reject(mk)
                }));
              case "emailLink":
                return async function(kk, mk) {
                  return tk(kk, "POST", "/v1/accounts:signInWithEmailLink", Ok(kk, mk))
                }(kk, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                qk(kk, "internal-error")
            }
          }
          async _linkToIdToken(kk, mk) {
            switch (this.signInMethod) {
              case "password":
                return Bm(kk, {
                  idToken: mk,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(kk, mk) {
                  return tk(kk, "POST", "/v1/accounts:signInWithEmailLink", Ok(kk, mk))
                }(kk, {
                  idToken: mk,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                qk(kk, "internal-error")
            }
          }
          _getReauthenticationResolver(kk) {
            return this._getIdTokenResponse(kk)
          }
        }
        async function ym(kk, mk) {
          return tk(kk, "POST", "/v1/accounts:signInWithIdp", Ok(kk, mk))
        }
        class Fm extends bm {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(kk) {
            const mk = new Fm(kk.providerId, kk.signInMethod);
            return kk.idToken || kk.accessToken ? (kk.idToken && (mk.idToken = kk.idToken), kk.accessToken && (mk.accessToken = kk.accessToken), kk.nonce && !kk.pendingToken && (mk.nonce = kk.nonce), kk.pendingToken && (mk.pendingToken = kk.pendingToken)) : kk.oauthToken && kk.oauthTokenSecret ? (mk.accessToken = kk.oauthToken, mk.secret = kk.oauthTokenSecret) : qk("argument-error"), mk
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
          static fromJSON(kk) {
            const mk = "string" === typeof kk ? JSON.parse(kk) : kk,
              {
                providerId: Gk,
                signInMethod: Qk
              } = mk,
              hk = ck(mk, ["providerId", "signInMethod"]);
            if (!Gk || !Qk) return null;
            const xk = new Fm(Gk, Qk);
            return xk.idToken = hk.idToken || void 0, xk.accessToken = hk.accessToken || void 0, xk.secret = hk.secret, xk.nonce = hk.nonce, xk.pendingToken = hk.pendingToken || null, xk
          }
          _getIdTokenResponse(kk) {
            return ym(kk, this.buildRequest())
          }
          _linkToIdToken(kk, mk) {
            const Gk = this.buildRequest();
            return Gk.idToken = mk, ym(kk, Gk)
          }
          _getReauthenticationResolver(kk) {
            const mk = this.buildRequest();
            return mk.autoCreate = !1, ym(kk, mk)
          }
          buildRequest() {
            const kk = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) kk.pendingToken = this.pendingToken;
            else {
              const mk = {};
              this.idToken && (mk.id_token = this.idToken), this.accessToken && (mk.access_token = this.accessToken), this.secret && (mk.oauth_token_secret = this.secret), mk.providerId = this.providerId, this.nonce && !this.pendingToken && (mk.nonce = this.nonce), kk.postBody = (0, Qk.eb)(mk)
            }
            return kk
          }
        }
        const fm = {
          USER_NOT_FOUND: "user-not-found"
        };
        class rm extends bm {
          constructor(kk) {
            super("phone", "phone"), this.params = kk
          }
          static _fromVerification(kk, mk) {
            return new rm({
              verificationId: kk,
              verificationCode: mk
            })
          }
          static _fromTokenResponse(kk, mk) {
            return new rm({
              phoneNumber: kk,
              temporaryProof: mk
            })
          }
          _getIdTokenResponse(kk) {
            return async function(kk, mk) {
              return tk(kk, "POST", "/v1/accounts:signInWithPhoneNumber", Ok(kk, mk))
            }(kk, this._makeVerificationRequest())
          }
          _linkToIdToken(kk, mk) {
            return async function(kk, mk) {
              const Gk = await tk(kk, "POST", "/v1/accounts:signInWithPhoneNumber", Ok(kk, mk));
              if (Gk.temporaryProof) throw Wk(kk, "account-exists-with-different-credential", Gk);
              return Gk
            }(kk, Object.assign({
              idToken: mk
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(kk) {
            return async function(kk, mk) {
              return tk(kk, "POST", "/v1/accounts:signInWithPhoneNumber", Ok(kk, Object.assign(Object.assign({}, mk), {
                operation: "REAUTH"
              })), fm)
            }(kk, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: kk,
              phoneNumber: mk,
              verificationId: Gk,
              verificationCode: Qk
            } = this.params;
            return kk && mk ? {
              temporaryProof: kk,
              phoneNumber: mk
            } : {
              sessionInfo: Gk,
              code: Qk
            }
          }
          toJSON() {
            const kk = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (kk.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (kk.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (kk.verificationCode = this.params.verificationCode), this.params.verificationId && (kk.verificationId = this.params.verificationId), kk
          }
          static fromJSON(kk) {
            "string" === typeof kk && (kk = JSON.parse(kk));
            const {
              verificationId: mk,
              verificationCode: Gk,
              phoneNumber: Qk,
              temporaryProof: hk
            } = kk;
            return Gk || mk || Qk || hk ? new rm({
              verificationId: mk,
              verificationCode: Gk,
              phoneNumber: Qk,
              temporaryProof: hk
            }) : null
          }
        }
        class sm {
          constructor(kk) {
            var mk, Gk, hk, ck, xk, Hk;
            const Jk = (0, Qk.ab)((0, Qk.A)(kk)),
              dk = null !== (mk = Jk.apiKey) && void 0 !== mk ? mk : null,
              Zk = null !== (Gk = Jk.oobCode) && void 0 !== Gk ? Gk : null,
              jk = function(kk) {
                switch (kk) {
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
              }(null !== (hk = Jk.mode) && void 0 !== hk ? hk : null);
            ik(dk && Zk && jk, "argument-error"), this.apiKey = dk, this.operation = jk, this.code = Zk, this.continueUrl = null !== (ck = Jk.continueUrl) && void 0 !== ck ? ck : null, this.languageCode = null !== (xk = Jk.languageCode) && void 0 !== xk ? xk : null, this.tenantId = null !== (Hk = Jk.tenantId) && void 0 !== Hk ? Hk : null
          }
          static parseLink(kk) {
            const mk = function(kk) {
              const mk = (0, Qk.ab)((0, Qk.A)(kk)).link,
                Gk = mk ? (0, Qk.ab)((0, Qk.A)(mk)).deep_link_id : null,
                hk = (0, Qk.ab)((0, Qk.A)(kk)).deep_link_id;
              return (hk ? (0, Qk.ab)((0, Qk.A)(hk)).link : null) || hk || Gk || mk || kk
            }(kk);
            try {
              return new sm(mk)
            } catch (Gk) {
              return null
            }
          }
        }

        function kG(kk) {
          return sm.parseLink(kk)
        }
        class mG {
          constructor() {
            this.providerId = mG.PROVIDER_ID
          }
          static credential(kk, mk) {
            return Am._fromEmailAndPassword(kk, mk)
          }
          static credentialWithLink(kk, mk) {
            const Gk = sm.parseLink(mk);
            return ik(Gk, "argument-error"), Am._fromEmailAndCode(kk, Gk.code, Gk.tenantId)
          }
        }
        mG.PROVIDER_ID = "password", mG.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", mG.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class GG {
          constructor(kk) {
            this.providerId = kk, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(kk) {
            this.defaultLanguageCode = kk
          }
          setCustomParameters(kk) {
            return this.customParameters = kk, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class QG extends GG {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(kk) {
            return this.scopes.includes(kk) || this.scopes.push(kk), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class hG extends QG {
          static credentialFromJSON(kk) {
            const mk = "string" === typeof kk ? JSON.parse(kk) : kk;
            return ik("providerId" in mk && "signInMethod" in mk, "argument-error"), Fm._fromParams(mk)
          }
          credential(kk) {
            return this._credential(Object.assign(Object.assign({}, kk), {
              nonce: kk.rawNonce
            }))
          }
          _credential(kk) {
            return ik(kk.idToken || kk.accessToken, "argument-error"), Fm._fromParams(Object.assign(Object.assign({}, kk), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(kk) {
            return hG.oauthCredentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return hG.oauthCredentialFromTaggedObject(kk.customData || {})
          }
          static oauthCredentialFromTaggedObject(kk) {
            let {
              _tokenResponse: mk
            } = kk;
            if (!mk) return null;
            const {
              oauthIdToken: Gk,
              oauthAccessToken: Qk,
              oauthTokenSecret: hk,
              pendingToken: ck,
              nonce: xk,
              providerId: Hk
            } = mk;
            if (!Qk && !hk && !Gk && !ck) return null;
            if (!Hk) return null;
            try {
              return new hG(Hk)._credential({
                idToken: Gk,
                accessToken: Qk,
                nonce: xk,
                pendingToken: ck
              })
            } catch (Jk) {
              return null
            }
          }
        }
        class cG extends QG {
          constructor() {
            super("facebook.com")
          }
          static credential(kk) {
            return Fm._fromParams({
              providerId: cG.PROVIDER_ID,
              signInMethod: cG.FACEBOOK_SIGN_IN_METHOD,
              accessToken: kk
            })
          }
          static credentialFromResult(kk) {
            return cG.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return cG.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: mk
            } = kk;
            if (!mk || !("oauthAccessToken" in mk)) return null;
            if (!mk.oauthAccessToken) return null;
            try {
              return cG.credential(mk.oauthAccessToken)
            } catch (Gk) {
              return null
            }
          }
        }
        cG.FACEBOOK_SIGN_IN_METHOD = "facebook.com", cG.PROVIDER_ID = "facebook.com";
        class xG extends QG {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(kk, mk) {
            return Fm._fromParams({
              providerId: xG.PROVIDER_ID,
              signInMethod: xG.GOOGLE_SIGN_IN_METHOD,
              idToken: kk,
              accessToken: mk
            })
          }
          static credentialFromResult(kk) {
            return xG.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return xG.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: mk
            } = kk;
            if (!mk) return null;
            const {
              oauthIdToken: Gk,
              oauthAccessToken: Qk
            } = mk;
            if (!Gk && !Qk) return null;
            try {
              return xG.credential(Gk, Qk)
            } catch (hk) {
              return null
            }
          }
        }
        xG.GOOGLE_SIGN_IN_METHOD = "google.com", xG.PROVIDER_ID = "google.com";
        class HG extends QG {
          constructor() {
            super("github.com")
          }
          static credential(kk) {
            return Fm._fromParams({
              providerId: HG.PROVIDER_ID,
              signInMethod: HG.GITHUB_SIGN_IN_METHOD,
              accessToken: kk
            })
          }
          static credentialFromResult(kk) {
            return HG.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return HG.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: mk
            } = kk;
            if (!mk || !("oauthAccessToken" in mk)) return null;
            if (!mk.oauthAccessToken) return null;
            try {
              return HG.credential(mk.oauthAccessToken)
            } catch (Gk) {
              return null
            }
          }
        }
        HG.GITHUB_SIGN_IN_METHOD = "github.com", HG.PROVIDER_ID = "github.com";
        class JG extends bm {
          constructor(kk, mk) {
            super(kk, kk), this.pendingToken = mk
          }
          _getIdTokenResponse(kk) {
            return ym(kk, this.buildRequest())
          }
          _linkToIdToken(kk, mk) {
            const Gk = this.buildRequest();
            return Gk.idToken = mk, ym(kk, Gk)
          }
          _getReauthenticationResolver(kk) {
            const mk = this.buildRequest();
            return mk.autoCreate = !1, ym(kk, mk)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(kk) {
            const mk = "string" === typeof kk ? JSON.parse(kk) : kk,
              {
                providerId: Gk,
                signInMethod: Qk,
                pendingToken: hk
              } = mk;
            return Gk && Qk && hk && Gk === Qk ? new JG(Gk, hk) : null
          }
          static _create(kk, mk) {
            return new JG(kk, mk)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class dG extends GG {
          constructor(kk) {
            ik(kk.startsWith("saml."), "argument-error"), super(kk)
          }
          static credentialFromResult(kk) {
            return dG.samlCredentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return dG.samlCredentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromJSON(kk) {
            const mk = JG.fromJSON(kk);
            return ik(mk, "argument-error"), mk
          }
          static samlCredentialFromTaggedObject(kk) {
            let {
              _tokenResponse: mk
            } = kk;
            if (!mk) return null;
            const {
              pendingToken: Gk,
              providerId: Qk
            } = mk;
            if (!Gk || !Qk) return null;
            try {
              return JG._create(Qk, Gk)
            } catch (hk) {
              return null
            }
          }
        }
        class ZG extends QG {
          constructor() {
            super("twitter.com")
          }
          static credential(kk, mk) {
            return Fm._fromParams({
              providerId: ZG.PROVIDER_ID,
              signInMethod: ZG.TWITTER_SIGN_IN_METHOD,
              oauthToken: kk,
              oauthTokenSecret: mk
            })
          }
          static credentialFromResult(kk) {
            return ZG.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return ZG.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: mk
            } = kk;
            if (!mk) return null;
            const {
              oauthAccessToken: Gk,
              oauthTokenSecret: Qk
            } = mk;
            if (!Gk || !Qk) return null;
            try {
              return ZG.credential(Gk, Qk)
            } catch (hk) {
              return null
            }
          }
        }
        async function jG(kk, mk) {
          return tk(kk, "POST", "/v1/accounts:signUp", Ok(kk, mk))
        }
        ZG.TWITTER_SIGN_IN_METHOD = "twitter.com", ZG.PROVIDER_ID = "twitter.com";
        class MG {
          constructor(kk) {
            this.user = kk.user, this.providerId = kk.providerId, this._tokenResponse = kk._tokenResponse, this.operationType = kk.operationType
          }
          static async _fromIdTokenResponse(kk, mk, Gk) {
            let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const hk = await hm._fromIdTokenResponse(kk, Gk, Qk),
              ck = nG(Gk);
            return new MG({
              user: hk,
              providerId: ck,
              _tokenResponse: Gk,
              operationType: mk
            })
          }
          static async _forOperation(kk, mk, Gk) {
            await kk._updateTokensIfNecessary(Gk, !0);
            const Qk = nG(Gk);
            return new MG({
              user: kk,
              providerId: Qk,
              _tokenResponse: Gk,
              operationType: mk
            })
          }
        }

        function nG(kk) {
          return kk.providerId ? kk.providerId : "phoneNumber" in kk ? "phone" : null
        }
        async function eG(kk) {
          var mk;
          const Gk = am(kk);
          if (await Gk._initializationPromise, null === (mk = Gk.currentUser) || void 0 === mk ? void 0 : mk.isAnonymous) return new MG({
            user: Gk.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Qk = await jG(Gk, {
              returnSecureToken: !0
            }),
            hk = await MG._fromIdTokenResponse(Gk, "signIn", Qk, !0);
          return await Gk._updateCurrentUser(hk.user), hk
        }
        class XG extends Qk.d {
          constructor(kk, mk, Gk, Qk) {
            var hk;
            super(mk.code, mk.message), this.operationType = Gk, this.user = Qk, Object.setPrototypeOf(this, XG.prototype), this.customData = {
              appName: kk.name,
              tenantId: null !== (hk = kk.tenantId) && void 0 !== hk ? hk : void 0,
              _serverResponse: mk.customData._serverResponse,
              operationType: Gk
            }
          }
          static _fromErrorAndOperation(kk, mk, Gk, Qk) {
            return new XG(kk, mk, Gk, Qk)
          }
        }

        function UG(kk, mk, Gk, Qk) {
          return ("reauthenticate" === mk ? Gk._getReauthenticationResolver(kk) : Gk._getIdTokenResponse(kk)).catch((Gk => {
            if ("auth/multi-factor-auth-required" === Gk.code) throw XG._fromErrorAndOperation(kk, Gk, mk, Qk);
            throw Gk
          }))
        }

        function gG(kk) {
          return new Set(kk.map((kk => {
            let {
              providerId: mk
            } = kk;
            return mk
          })).filter((kk => !!kk)))
        }
        async function lG(kk, mk) {
          const Gk = (0, Qk.I)(kk);
          await qG(!0, Gk, mk);
          const {
            providerUserInfo: hk
          } = await async function(kk, mk) {
            return Kk(kk, "POST", "/v1/accounts:update", mk)
          }(Gk.auth, {
            idToken: await Gk.getIdToken(),
            deleteProvider: [mk]
          }), ck = gG(hk || []);
          return Gk.providerData = Gk.providerData.filter((kk => ck.has(kk.providerId))), ck.has("phone") || (Gk.phoneNumber = null), await Gk.auth._persistUserIfCurrent(Gk), Gk
        }
        async function pG(kk, mk) {
          let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Qk = await fk(kk, mk._linkToIdToken(kk.auth, await kk.getIdToken()), Gk);
          return MG._forOperation(kk, "link", Qk)
        }
        async function qG(kk, mk, Gk) {
          await km(mk);
          const Qk = !1 === kk ? "provider-already-linked" : "no-such-provider";
          ik(gG(mk.providerData).has(Gk) === kk, mk.auth, Qk)
        }
        async function CG(kk, mk) {
          let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Qk
          } = kk, hk = "reauthenticate";
          try {
            const ck = await fk(kk, UG(Qk, hk, mk, kk), Gk);
            ik(ck.idToken, Qk, "internal-error");
            const xk = Fk(ck.idToken);
            ik(xk, Qk, "internal-error");
            const {
              sub: Hk
            } = xk;
            return ik(kk.uid === Hk, Qk, "user-mismatch"), MG._forOperation(kk, hk, ck)
          } catch (ck) {
            throw "auth/user-not-found" === (null === ck || void 0 === ck ? void 0 : ck.code) && qk(Qk, "user-mismatch"), ck
          }
        }
        async function oG(kk, mk) {
          let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Qk = "signIn",
            hk = await UG(kk, Qk, mk),
            ck = await MG._fromIdTokenResponse(kk, Qk, hk);
          return Gk || await kk._updateCurrentUser(ck.user), ck
        }
        async function RG(kk, mk) {
          return oG(am(kk), mk)
        }
        async function PG(kk, mk) {
          const Gk = (0, Qk.I)(kk);
          return await qG(!1, Gk, mk.providerId), pG(Gk, mk)
        }
        async function LG(kk, mk) {
          return CG((0, Qk.I)(kk), mk)
        }
        async function iG(kk, mk) {
          const Gk = am(kk),
            Qk = await async function(kk, mk) {
              return tk(kk, "POST", "/v1/accounts:signInWithCustomToken", Ok(kk, mk))
            }(Gk, {
              token: mk,
              returnSecureToken: !0
            }), hk = await MG._fromIdTokenResponse(Gk, "signIn", Qk);
          return await Gk._updateCurrentUser(hk.user), hk
        }
        class IG {
          constructor(kk, mk) {
            this.factorId = kk, this.uid = mk.mfaEnrollmentId, this.enrollmentTime = new Date(mk.enrolledAt).toUTCString(), this.displayName = mk.displayName
          }
          static _fromServerResponse(kk, mk) {
            return "phoneInfo" in mk ? TG._fromServerResponse(kk, mk) : "totpInfo" in mk ? vG._fromServerResponse(kk, mk) : qk(kk, "internal-error")
          }
        }
        class TG extends IG {
          constructor(kk) {
            super("phone", kk), this.phoneNumber = kk.phoneInfo
          }
          static _fromServerResponse(kk, mk) {
            return new TG(mk)
          }
        }
        class vG extends IG {
          constructor(kk) {
            super("totp", kk)
          }
          static _fromServerResponse(kk, mk) {
            return new vG(mk)
          }
        }

        function SG(kk, mk, Gk) {
          var Qk;
          ik((null === (Qk = Gk.url) || void 0 === Qk ? void 0 : Qk.length) > 0, kk, "invalid-continue-uri"), ik("undefined" === typeof Gk.dynamicLinkDomain || Gk.dynamicLinkDomain.length > 0, kk, "invalid-dynamic-link-domain"), mk.continueUrl = Gk.url, mk.dynamicLinkDomain = Gk.dynamicLinkDomain, mk.canHandleCodeInApp = Gk.handleCodeInApp, Gk.iOS && (ik(Gk.iOS.bundleId.length > 0, kk, "missing-ios-bundle-id"), mk.iOSBundleId = Gk.iOS.bundleId), Gk.android && (ik(Gk.android.packageName.length > 0, kk, "missing-android-pkg-name"), mk.androidInstallApp = Gk.android.installApp, mk.androidMinimumVersionCode = Gk.android.minimumVersion, mk.androidPackageName = Gk.android.packageName)
        }
        async function uG(kk, mk, Gk) {
          var Qk;
          const hk = am(kk),
            ck = {
              requestType: "PASSWORD_RESET",
              email: mk,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Qk = hk._getRecaptchaConfig()) || void 0 === Qk ? void 0 : Qk.emailPasswordEnabled) {
            const kk = await Sm(hk, ck, "getOobCode", !0);
            Gk && SG(hk, kk, Gk), await Vm(hk, kk)
          } else Gk && SG(hk, ck, Gk), await Vm(hk, ck).catch((async kk => {
            if ("auth/missing-recaptcha-token" !== kk.code) return Promise.reject(kk);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const kk = await Sm(hk, ck, "getOobCode", !0);
              Gk && SG(hk, kk, Gk), await Vm(hk, kk)
            }
          }))
        }
        async function DG(kk, mk, Gk) {
          await tm((0, Qk.I)(kk), {
            oobCode: mk,
            newPassword: Gk
          })
        }
        async function aG(kk, mk) {
          await async function(kk, mk) {
            return Kk(kk, "POST", "/v1/accounts:update", Ok(kk, mk))
          }((0, Qk.I)(kk), {
            oobCode: mk
          })
        }
        async function wG(kk, mk) {
          const Gk = (0, Qk.I)(kk),
            hk = await tm(Gk, {
              oobCode: mk
            }),
            ck = hk.requestType;
          switch (ik(ck, Gk, "internal-error"), ck) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              ik(hk.newEmail, Gk, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              ik(hk.mfaInfo, Gk, "internal-error");
            default:
              ik(hk.email, Gk, "internal-error")
          }
          let xk = null;
          return hk.mfaInfo && (xk = IG._fromServerResponse(am(Gk), hk.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === hk.requestType ? hk.newEmail : hk.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === hk.requestType ? hk.email : hk.newEmail) || null,
              multiFactorInfo: xk
            },
            operation: ck
          }
        }
        async function EG(kk, mk) {
          const {
            data: Gk
          } = await wG((0, Qk.I)(kk), mk);
          return Gk.email
        }
        async function YG(kk, mk, Gk) {
          var Qk;
          const hk = am(kk),
            ck = {
              returnSecureToken: !0,
              email: mk,
              password: Gk,
              clientType: "CLIENT_TYPE_WEB"
            };
          let xk;
          if (null === (Qk = hk._getRecaptchaConfig()) || void 0 === Qk ? void 0 : Qk.emailPasswordEnabled) {
            const kk = await Sm(hk, ck, "signUpPassword");
            xk = jG(hk, kk)
          } else xk = jG(hk, ck).catch((async kk => {
            if ("auth/missing-recaptcha-token" === kk.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const kk = await Sm(hk, ck, "signUpPassword");
              return jG(hk, kk)
            }
            return Promise.reject(kk)
          }));
          const Hk = await xk.catch((kk => Promise.reject(kk))),
            Jk = await MG._fromIdTokenResponse(hk, "signIn", Hk);
          return await hk._updateCurrentUser(Jk.user), Jk
        }

        function OG(kk, mk, Gk) {
          return RG((0, Qk.I)(kk), mG.credential(mk, Gk))
        }
        async function KG(kk, mk, Gk) {
          var Qk;
          const hk = am(kk),
            ck = {
              requestType: "EMAIL_SIGNIN",
              email: mk,
              clientType: "CLIENT_TYPE_WEB"
            };

          function xk(kk, mk) {
            ik(mk.handleCodeInApp, hk, "argument-error"), mk && SG(hk, kk, mk)
          }
          if (null === (Qk = hk._getRecaptchaConfig()) || void 0 === Qk ? void 0 : Qk.emailPasswordEnabled) {
            const kk = await Sm(hk, ck, "getOobCode", !0);
            xk(kk, Gk), await zm(hk, kk)
          } else xk(ck, Gk), await zm(hk, ck).catch((async kk => {
            if ("auth/missing-recaptcha-token" !== kk.code) return Promise.reject(kk);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const kk = await Sm(hk, ck, "getOobCode", !0);
              xk(kk, Gk), await zm(hk, kk)
            }
          }))
        }

        function bG(kk, mk) {
          const Gk = sm.parseLink(mk);
          return "EMAIL_SIGNIN" === (null === Gk || void 0 === Gk ? void 0 : Gk.operation)
        }
        async function tG(kk, mk, Gk) {
          const hk = (0, Qk.I)(kk),
            ck = mG.credentialWithLink(mk, Gk || vk());
          return ik(ck._tenantId === (hk.tenantId || null), hk, "tenant-id-mismatch"), RG(hk, ck)
        }
        async function BG(kk, mk) {
          const Gk = {
              identifier: mk,
              continueUri: Sk() ? vk() : "http://localhost"
            },
            {
              signinMethods: hk
            } = await async function(kk, mk) {
              return Kk(kk, "POST", "/v1/accounts:createAuthUri", Ok(kk, mk))
            }((0, Qk.I)(kk), Gk);
          return hk || []
        }
        async function NG(kk, mk) {
          const Gk = (0, Qk.I)(kk),
            hk = {
              requestType: "VERIFY_EMAIL",
              idToken: await kk.getIdToken()
            };
          mk && SG(Gk.auth, hk, mk);
          const {
            email: ck
          } = await async function(kk, mk) {
            return Wm(kk, mk)
          }(Gk.auth, hk);
          ck !== kk.email && await kk.reload()
        }
        async function WG(kk, mk, Gk) {
          const hk = (0, Qk.I)(kk),
            ck = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await kk.getIdToken(),
              newEmail: mk
            };
          Gk && SG(hk.auth, ck, Gk);
          const {
            email: xk
          } = await async function(kk, mk) {
            return Wm(kk, mk)
          }(hk.auth, ck);
          xk !== kk.email && await kk.reload()
        }
        async function VG(kk, mk) {
          let {
            displayName: Gk,
            photoURL: hk
          } = mk;
          if (void 0 === Gk && void 0 === hk) return;
          const ck = (0, Qk.I)(kk),
            xk = {
              idToken: await ck.getIdToken(),
              displayName: Gk,
              photoUrl: hk,
              returnSecureToken: !0
            },
            Hk = await fk(ck, async function(kk, mk) {
              return Kk(kk, "POST", "/v1/accounts:update", mk)
            }(ck.auth, xk));
          ck.displayName = Hk.displayName || null, ck.photoURL = Hk.photoUrl || null;
          const Jk = ck.providerData.find((kk => {
            let {
              providerId: mk
            } = kk;
            return "password" === mk
          }));
          Jk && (Jk.displayName = ck.displayName, Jk.photoURL = ck.photoURL), await ck._updateTokensIfNecessary(Hk)
        }

        function zG(kk, mk) {
          return yG((0, Qk.I)(kk), mk, null)
        }

        function AG(kk, mk) {
          return yG((0, Qk.I)(kk), null, mk)
        }
        async function yG(kk, mk, Gk) {
          const {
            auth: Qk
          } = kk, hk = {
            idToken: await kk.getIdToken(),
            returnSecureToken: !0
          };
          mk && (hk.email = mk), Gk && (hk.password = Gk);
          const ck = await fk(kk, Bm(Qk, hk));
          await kk._updateTokensIfNecessary(ck, !0)
        }
        class FG {
          constructor(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = kk, this.providerId = mk, this.profile = Gk
          }
        }
        class fG extends FG {
          constructor(kk, mk, Gk, Qk) {
            super(kk, mk, Gk), this.username = Qk
          }
        }
        class rG extends FG {
          constructor(kk, mk) {
            super(kk, "facebook.com", mk)
          }
        }
        class sG extends fG {
          constructor(kk, mk) {
            super(kk, "github.com", mk, "string" === typeof(null === mk || void 0 === mk ? void 0 : mk.login) ? null === mk || void 0 === mk ? void 0 : mk.login : null)
          }
        }
        class kQ extends FG {
          constructor(kk, mk) {
            super(kk, "google.com", mk)
          }
        }
        class mQ extends fG {
          constructor(kk, mk, Gk) {
            super(kk, "twitter.com", mk, Gk)
          }
        }

        function GQ(kk) {
          const {
            user: mk,
            _tokenResponse: Gk
          } = kk;
          return mk.isAnonymous && !Gk ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(kk) {
            var mk, Gk;
            if (!kk) return null;
            const {
              providerId: Qk
            } = kk, hk = kk.rawUserInfo ? JSON.parse(kk.rawUserInfo) : {}, ck = kk.isNewUser || "identitytoolkit#SignupNewUserResponse" === kk.kind;
            if (!Qk && (null === kk || void 0 === kk ? void 0 : kk.idToken)) {
              const Qk = null === (Gk = null === (mk = Fk(kk.idToken)) || void 0 === mk ? void 0 : mk.firebase) || void 0 === Gk ? void 0 : Gk.sign_in_provider;
              if (Qk) return new FG(ck, "anonymous" !== Qk && "custom" !== Qk ? Qk : null)
            }
            if (!Qk) return null;
            switch (Qk) {
              case "facebook.com":
                return new rG(ck, hk);
              case "github.com":
                return new sG(ck, hk);
              case "google.com":
                return new kQ(ck, hk);
              case "twitter.com":
                return new mQ(ck, hk, kk.screenName || null);
              case "custom":
              case "anonymous":
                return new FG(ck, null);
              default:
                return new FG(ck, Qk, hk)
            }
          }(Gk)
        }

        function QQ(kk, mk) {
          return (0, Qk.I)(kk).setPersistence(mk)
        }

        function hQ(kk) {
          return am(kk).initializeRecaptchaConfig()
        }

        function cQ(kk, mk, Gk, hk) {
          return (0, Qk.I)(kk).onIdTokenChanged(mk, Gk, hk)
        }

        function xQ(kk, mk, Gk) {
          return (0, Qk.I)(kk).beforeAuthStateChanged(mk, Gk)
        }

        function HQ(kk, mk, Gk, hk) {
          return (0, Qk.I)(kk).onAuthStateChanged(mk, Gk, hk)
        }

        function JQ(kk) {
          (0, Qk.I)(kk).useDeviceLanguage()
        }

        function dQ(kk, mk) {
          return (0, Qk.I)(kk).updateCurrentUser(mk)
        }

        function ZQ(kk) {
          return (0, Qk.I)(kk).signOut()
        }
        async function jQ(kk) {
          return (0, Qk.I)(kk).delete()
        }
        class MQ {
          constructor(kk, mk, Gk) {
            this.type = kk, this.credential = mk, this.auth = Gk
          }
          static _fromIdtoken(kk, mk) {
            return new MQ("enroll", kk, mk)
          }
          static _fromMfaPendingCredential(kk) {
            return new MQ("signin", kk)
          }
          toJSON() {
            const kk = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [kk]: this.credential
              }
            }
          }
          static fromJSON(kk) {
            var mk, Gk;
            if (null === kk || void 0 === kk ? void 0 : kk.multiFactorSession) {
              if (null === (mk = kk.multiFactorSession) || void 0 === mk ? void 0 : mk.pendingCredential) return MQ._fromMfaPendingCredential(kk.multiFactorSession.pendingCredential);
              if (null === (Gk = kk.multiFactorSession) || void 0 === Gk ? void 0 : Gk.idToken) return MQ._fromIdtoken(kk.multiFactorSession.idToken)
            }
            return null
          }
        }
        class nQ {
          constructor(kk, mk, Gk) {
            this.session = kk, this.hints = mk, this.signInResolver = Gk
          }
          static _fromError(kk, mk) {
            const Gk = am(kk),
              Qk = mk.customData._serverResponse,
              hk = (Qk.mfaInfo || []).map((kk => IG._fromServerResponse(Gk, kk)));
            ik(Qk.mfaPendingCredential, Gk, "internal-error");
            const ck = MQ._fromMfaPendingCredential(Qk.mfaPendingCredential);
            return new nQ(ck, hk, (async kk => {
              const hk = await kk._process(Gk, ck);
              delete Qk.mfaInfo, delete Qk.mfaPendingCredential;
              const xk = Object.assign(Object.assign({}, Qk), {
                idToken: hk.idToken,
                refreshToken: hk.refreshToken
              });
              switch (mk.operationType) {
                case "signIn":
                  const kk = await MG._fromIdTokenResponse(Gk, mk.operationType, xk);
                  return await Gk._updateCurrentUser(kk.user), kk;
                case "reauthenticate":
                  return ik(mk.user, Gk, "internal-error"), MG._forOperation(mk.user, mk.operationType, xk);
                default:
                  qk(Gk, "internal-error")
              }
            }))
          }
          async resolveSignIn(kk) {
            const mk = kk;
            return this.signInResolver(mk)
          }
        }

        function eQ(kk, mk) {
          var Gk;
          const hk = (0, Qk.I)(kk),
            ck = mk;
          return ik(mk.customData.operationType, hk, "argument-error"), ik(null === (Gk = ck.customData._serverResponse) || void 0 === Gk ? void 0 : Gk.mfaPendingCredential, hk, "argument-error"), nQ._fromError(hk, ck)
        }
        class XQ {
          constructor(kk) {
            this.user = kk, this.enrolledFactors = [], kk._onReload((mk => {
              mk.mfaInfo && (this.enrolledFactors = mk.mfaInfo.map((mk => IG._fromServerResponse(kk.auth, mk))))
            }))
          }
          static _fromUser(kk) {
            return new XQ(kk)
          }
          async getSession() {
            return MQ._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(kk, mk) {
            const Gk = kk,
              Qk = await this.getSession(),
              hk = await fk(this.user, Gk._process(this.user.auth, Qk, mk));
            return await this.user._updateTokensIfNecessary(hk), this.user.reload()
          }
          async unenroll(kk) {
            const mk = "string" === typeof kk ? kk : kk.uid,
              Gk = await this.user.getIdToken();
            try {
              const kk = await fk(this.user, (Qk = this.user.auth, hk = {
                idToken: Gk,
                mfaEnrollmentId: mk
              }, Kk(Qk, "POST", "/v2/accounts/mfaEnrollment:withdraw", Ok(Qk, hk))));
              this.enrolledFactors = this.enrolledFactors.filter((kk => {
                let {
                  uid: Gk
                } = kk;
                return Gk !== mk
              })), await this.user._updateTokensIfNecessary(kk), await this.user.reload()
            } catch (ck) {
              throw ck
            }
            var Qk, hk
          }
        }
        const UQ = new WeakMap;

        function gQ(kk) {
          const mk = (0, Qk.I)(kk);
          return UQ.has(mk) || UQ.set(mk, XQ._fromUser(mk)), UQ.get(mk)
        }
        const lQ = "__sak";
        class pQ {
          constructor(kk, mk) {
            this.storageRetriever = kk, this.type = mk
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(lQ, "1"), this.storage.removeItem(lQ), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (kk) {
              return Promise.resolve(!1)
            }
          }
          _set(kk, mk) {
            return this.storage.setItem(kk, JSON.stringify(mk)), Promise.resolve()
          }
          _get(kk) {
            const mk = this.storage.getItem(kk);
            return Promise.resolve(mk ? JSON.parse(mk) : null)
          }
          _remove(kk) {
            return this.storage.removeItem(kk), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class qQ extends pQ {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (kk, mk) => this.onStorageEvent(kk, mk), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const kk = (0, Qk.K)();
              return nm(kk) || pm(kk)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (kk) {
                return !1
              }
            }(), this.fallbackToPolling = qm(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(kk) {
            for (const mk of Object.keys(this.listeners)) {
              const Gk = this.storage.getItem(mk),
                Qk = this.localCache[mk];
              Gk !== Qk && kk(mk, Qk, Gk)
            }
          }
          onStorageEvent(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!kk.key) return void this.forAllChangedKeys(((kk, mk, Gk) => {
              this.notifyListeners(kk, Gk)
            }));
            const Gk = kk.key;
            if (mk ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Qk = this.storage.getItem(Gk);
              if (kk.newValue !== Qk) null !== kk.newValue ? this.storage.setItem(Gk, kk.newValue) : this.storage.removeItem(Gk);
              else if (this.localCache[Gk] === kk.newValue && !mk) return
            }
            const hk = () => {
                const kk = this.storage.getItem(Gk);
                (mk || this.localCache[Gk] !== kk) && this.notifyListeners(Gk, kk)
              },
              ck = this.storage.getItem(Gk);
            (0, Qk.T)() && 10 === document.documentMode && ck !== kk.newValue && kk.newValue !== kk.oldValue ? setTimeout(hk, 10) : hk()
          }
          notifyListeners(kk, mk) {
            this.localCache[kk] = mk;
            const Gk = this.listeners[kk];
            if (Gk)
              for (const Qk of Array.from(Gk)) Qk(mk ? JSON.parse(mk) : mk)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((kk, mk, Gk) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: kk,
                  oldValue: mk,
                  newValue: Gk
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
          _addListener(kk, mk) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[kk] || (this.listeners[kk] = new Set, this.localCache[kk] = this.storage.getItem(kk)), this.listeners[kk].add(mk)
          }
          _removeListener(kk, mk) {
            this.listeners[kk] && (this.listeners[kk].delete(mk), 0 === this.listeners[kk].size && delete this.listeners[kk]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(kk, mk) {
            await super._set(kk, mk), this.localCache[kk] = JSON.stringify(mk)
          }
          async _get(kk) {
            const mk = await super._get(kk);
            return this.localCache[kk] = JSON.stringify(mk), mk
          }
          async _remove(kk) {
            await super._remove(kk), delete this.localCache[kk]
          }
        }
        qQ.type = "LOCAL";
        const CQ = qQ;
        class oQ extends pQ {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(kk, mk) {}
          _removeListener(kk, mk) {}
        }
        oQ.type = "SESSION";
        const RQ = oQ;
        class PQ {
          constructor(kk) {
            this.eventTarget = kk, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(kk) {
            const mk = this.receivers.find((mk => mk.isListeningto(kk)));
            if (mk) return mk;
            const Gk = new PQ(kk);
            return this.receivers.push(Gk), Gk
          }
          isListeningto(kk) {
            return this.eventTarget === kk
          }
          async handleEvent(kk) {
            const mk = kk,
              {
                eventId: Gk,
                eventType: Qk,
                data: hk
              } = mk.data,
              ck = this.handlersMap[Qk];
            if (!(null === ck || void 0 === ck ? void 0 : ck.size)) return;
            mk.ports[0].postMessage({
              status: "ack",
              eventId: Gk,
              eventType: Qk
            });
            const xk = Array.from(ck).map((async kk => kk(mk.origin, hk))),
              Hk = await
            function(kk) {
              return Promise.all(kk.map((async kk => {
                try {
                  return {
                    fulfilled: !0,
                    value: await kk
                  }
                } catch (mk) {
                  return {
                    fulfilled: !1,
                    reason: mk
                  }
                }
              })))
            }(xk);
            mk.ports[0].postMessage({
              status: "done",
              eventId: Gk,
              eventType: Qk,
              response: Hk
            })
          }
          _subscribe(kk, mk) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[kk] || (this.handlersMap[kk] = new Set), this.handlersMap[kk].add(mk)
          }
          _unsubscribe(kk, mk) {
            this.handlersMap[kk] && mk && this.handlersMap[kk].delete(mk), mk && 0 !== this.handlersMap[kk].size || delete this.handlersMap[kk], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function LQ() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Gk = "";
          for (let Qk = 0; Qk < mk; Qk++) Gk += Math.floor(10 * Math.random());
          return kk + Gk
        }
        PQ.receivers = [];
        class iQ {
          constructor(kk) {
            this.target = kk, this.handlers = new Set
          }
          removeMessageHandler(kk) {
            kk.messageChannel && (kk.messageChannel.port1.removeEventListener("message", kk.oM), kk.messageChannel.port1.close()), this.handlers.delete(kk)
          }
          async _send(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Qk = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Qk) throw new Error("connection_unavailable");
            let hk, ck;
            return new Promise(((xk, Hk) => {
              const Jk = LQ("", 20);
              Qk.port1.start();
              const dk = setTimeout((() => {
                Hk(new Error("unsupported_event"))
              }), Gk);
              ck = {
                messageChannel: Qk,
                oM(kk) {
                  const mk = kk;
                  if (mk.data.eventId === Jk) switch (mk.data.status) {
                    case "ack":
                      clearTimeout(dk), hk = setTimeout((() => {
                        Hk(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(hk), xk(mk.data.response);
                      break;
                    default:
                      clearTimeout(dk), clearTimeout(hk), Hk(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(ck), Qk.port1.addEventListener("message", ck.oM), this.target.postMessage({
                eventType: kk,
                eventId: Jk,
                data: mk
              }, [Qk.port2])
            })).finally((() => {
              ck && this.removeMessageHandler(ck)
            }))
          }
        }

        function IQ() {
          return window
        }

        function TQ() {
          return "undefined" !== typeof IQ().WorkerGlobalScope && "function" === typeof IQ().importScripts
        }
        const vQ = "firebaseLocalStorageDb",
          SQ = "firebaseLocalStorage",
          uQ = "fbase_key";
        class DQ {
          constructor(kk) {
            this.request = kk
          }
          toPromise() {
            return new Promise(((kk, mk) => {
              this.request.addEventListener("success", (() => {
                kk(this.request.result)
              })), this.request.addEventListener("error", (() => {
                mk(this.request.error)
              }))
            }))
          }
        }

        function aQ(kk, mk) {
          return kk.transaction([SQ], mk ? "readwrite" : "readonly").objectStore(SQ)
        }

        function wQ() {
          const kk = indexedDB.open(vQ, 1);
          return new Promise(((mk, Gk) => {
            kk.addEventListener("error", (() => {
              Gk(kk.error)
            })), kk.addEventListener("upgradeneeded", (() => {
              const mk = kk.result;
              try {
                mk.createObjectStore(SQ, {
                  keyPath: uQ
                })
              } catch (Qk) {
                Gk(Qk)
              }
            })), kk.addEventListener("success", (async () => {
              const Gk = kk.result;
              Gk.objectStoreNames.contains(SQ) ? mk(Gk) : (Gk.close(), await
                function() {
                  const kk = indexedDB.deleteDatabase(vQ);
                  return new DQ(kk).toPromise()
                }(), mk(await wQ()))
            }))
          }))
        }
        async function EQ(kk, mk, Gk) {
          const Qk = aQ(kk, !0).put({
            [uQ]: mk,
            value: Gk
          });
          return new DQ(Qk).toPromise()
        }

        function YQ(kk, mk) {
          const Gk = aQ(kk, !0).delete(mk);
          return new DQ(Gk).toPromise()
        }
        class OQ {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await wQ()), this.db
          }
          async _withRetries(kk) {
            let mk = 0;
            for (;;) try {
              const mk = await this._openDb();
              return await kk(mk)
            } catch (Gk) {
              if (mk++ > 3) throw Gk;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return TQ() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = PQ._getInstance(TQ() ? self : null), this.receiver._subscribe("keyChanged", (async (kk, mk) => ({
              keyProcessed: (await this._poll()).includes(mk.key)
            }))), this.receiver._subscribe("ping", (async (kk, mk) => ["keyChanged"]))
          }
          async initializeSender() {
            var kk, mk;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (kk) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new iQ(this.activeServiceWorker);
            const Gk = await this.sender._send("ping", {}, 800);
            Gk && (null === (kk = Gk[0]) || void 0 === kk ? void 0 : kk.fulfilled) && (null === (mk = Gk[0]) || void 0 === mk ? void 0 : mk.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(kk) {
            if (this.sender && this.activeServiceWorker && function() {
                var kk;
                return (null === (kk = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === kk ? void 0 : kk.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: kk
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (mk) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const kk = await wQ();
              return await EQ(kk, lQ, "1"), await YQ(kk, lQ), !0
            } catch (kk) {}
            return !1
          }
          async _withPendingWrite(kk) {
            this.pendingWrites++;
            try {
              await kk()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(kk, mk) {
            return this._withPendingWrite((async () => (await this._withRetries((Gk => EQ(Gk, kk, mk))), this.localCache[kk] = mk, this.notifyServiceWorker(kk))))
          }
          async _get(kk) {
            const mk = await this._withRetries((mk => async function(kk, mk) {
              const Gk = aQ(kk, !1).get(mk),
                Qk = await new DQ(Gk).toPromise();
              return void 0 === Qk ? null : Qk.value
            }(mk, kk)));
            return this.localCache[kk] = mk, mk
          }
          async _remove(kk) {
            return this._withPendingWrite((async () => (await this._withRetries((mk => YQ(mk, kk))), delete this.localCache[kk], this.notifyServiceWorker(kk))))
          }
          async _poll() {
            const kk = await this._withRetries((kk => {
              const mk = aQ(kk, !1).getAll();
              return new DQ(mk).toPromise()
            }));
            if (!kk) return [];
            if (0 !== this.pendingWrites) return [];
            const mk = [],
              Gk = new Set;
            for (const {
                fbase_key: Qk,
                value: hk
              }
              of kk) Gk.add(Qk), JSON.stringify(this.localCache[Qk]) !== JSON.stringify(hk) && (this.notifyListeners(Qk, hk), mk.push(Qk));
            for (const Qk of Object.keys(this.localCache)) this.localCache[Qk] && !Gk.has(Qk) && (this.notifyListeners(Qk, null), mk.push(Qk));
            return mk
          }
          notifyListeners(kk, mk) {
            this.localCache[kk] = mk;
            const Gk = this.listeners[kk];
            if (Gk)
              for (const Qk of Array.from(Gk)) Qk(mk)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(kk, mk) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[kk] || (this.listeners[kk] = new Set, this._get(kk)), this.listeners[kk].add(mk)
          }
          _removeListener(kk, mk) {
            this.listeners[kk] && (this.listeners[kk].delete(mk), 0 === this.listeners[kk].size && delete this.listeners[kk]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        OQ.type = "LOCAL";
        const KQ = OQ;
        const bQ = 1e12;
        class tQ {
          constructor(kk) {
            this.auth = kk, this.counter = bQ, this._widgets = new Map
          }
          render(kk, mk) {
            const Gk = this.counter;
            return this._widgets.set(Gk, new BQ(kk, this.auth.name, mk || {})), this.counter++, Gk
          }
          reset(kk) {
            var mk;
            const Gk = kk || bQ;
            null === (mk = this._widgets.get(Gk)) || void 0 === mk || mk.delete(), this._widgets.delete(Gk)
          }
          getResponse(kk) {
            var mk;
            const Gk = kk || bQ;
            return (null === (mk = this._widgets.get(Gk)) || void 0 === mk ? void 0 : mk.getResponse()) || ""
          }
          async execute(kk) {
            var mk;
            const Gk = kk || bQ;
            return null === (mk = this._widgets.get(Gk)) || void 0 === mk || mk.execute(), ""
          }
        }
        class BQ {
          constructor(kk, mk, Gk) {
            this.params = Gk, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Qk = "string" === typeof kk ? document.getElementById(kk) : kk;
            ik(Qk, "argument-error", {
              appName: mk
            }), this.container = Qk, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(kk) {
                const mk = [],
                  Gk = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Qk = 0; Qk < kk; Qk++) mk.push(Gk.charAt(Math.floor(Math.random() * Gk.length)));
                return mk.join("")
              }(50);
              const {
                callback: kk,
                "expired-callback": mk
              } = this.params;
              if (kk) try {
                kk(this.responseToken)
              } catch (Gk) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, mk) try {
                  mk()
                } catch (Gk) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const NQ = Im("rcb"),
          WQ = new Dk(3e4, 6e4);
        class VQ {
          constructor() {
            var kk;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (kk = IQ().grecaptcha) || void 0 === kk ? void 0 : kk.render)
          }
          load(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return ik(function(kk) {
              return kk.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(kk)
            }(mk), kk, "argument-error"), this.shouldResolveImmediately(mk) && Rm(IQ().grecaptcha) ? Promise.resolve(IQ().grecaptcha) : new Promise(((Gk, hk) => {
              const ck = IQ().setTimeout((() => {
                hk(Ck(kk, "network-request-failed"))
              }), WQ.get());
              IQ()[NQ] = () => {
                IQ().clearTimeout(ck), delete IQ()[NQ];
                const Qk = IQ().grecaptcha;
                if (!Qk || !Rm(Qk)) return void hk(Ck(kk, "internal-error"));
                const xk = Qk.render;
                Qk.render = (kk, mk) => {
                  const Gk = xk(kk, mk);
                  return this.counter++, Gk
                }, this.hostLanguage = mk, Gk(Qk)
              };
              im(`https://www.google.com/recaptcha/api.js??${(0,Qk.eb)({onload:NQ,render:"explicit",hl:mk})}`).catch((() => {
                clearTimeout(ck), hk(Ck(kk, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(kk) {
            var mk;
            return !!(null === (mk = IQ().grecaptcha) || void 0 === mk ? void 0 : mk.render) && (kk === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class zQ {
          async load(kk) {
            return new tQ(kk)
          }
          clearedOneInstance() {}
        }
        const AQ = "recaptcha",
          yQ = {
            theme: "light",
            type: "image"
          };
        class FQ {
          constructor(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, yQ),
              Gk = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = mk, this.type = AQ, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = am(Gk), this.isInvisible = "invisible" === this.parameters.size, ik("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Qk = "string" === typeof kk ? document.getElementById(kk) : kk;
            ik(Qk, this.auth, "argument-error"), this.container = Qk, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new zQ : new VQ, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const kk = await this.render(),
              mk = this.getAssertedRecaptcha(),
              Gk = mk.getResponse(kk);
            return Gk || new Promise((Gk => {
              const Qk = kk => {
                kk && (this.tokenChangeListeners.delete(Qk), Gk(kk))
              };
              this.tokenChangeListeners.add(Qk), this.isInvisible && mk.execute(kk)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (kk) {
              return Promise.reject(kk)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((kk => {
              throw this.renderPromise = null, kk
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((kk => {
              this.container.removeChild(kk)
            }))
          }
          validateStartingState() {
            ik(!this.parameters.sitekey, this.auth, "argument-error"), ik(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), ik("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(kk) {
            return mk => {
              if (this.tokenChangeListeners.forEach((kk => kk(mk))), "function" === typeof kk) kk(mk);
              else if ("string" === typeof kk) {
                const Gk = IQ()[kk];
                "function" === typeof Gk && Gk(mk)
              }
            }
          }
          assertNotDestroyed() {
            ik(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let kk = this.container;
              if (!this.isInvisible) {
                const mk = document.createElement("div");
                kk.appendChild(mk), kk = mk
              }
              this.widgetId = this.getAssertedRecaptcha().render(kk, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            ik(Sk() && !TQ(), this.auth, "internal-error"), await
            function() {
              let kk = null;
              return new Promise((mk => {
                "complete" !== document.readyState ? (kk = () => mk(), window.addEventListener("load", kk)) : mk()
              })).catch((mk => {
                throw kk && window.removeEventListener("load", kk), mk
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const kk = await async function(kk) {
              return (await Kk(kk, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            ik(kk, this.auth, "internal-error"), this.parameters.sitekey = kk
          }
          getAssertedRecaptcha() {
            return ik(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class fQ {
          constructor(kk, mk) {
            this.verificationId = kk, this.onConfirmation = mk
          }
          confirm(kk) {
            const mk = rm._fromVerification(this.verificationId, kk);
            return this.onConfirmation(mk)
          }
        }
        async function rQ(kk, mk, Gk) {
          const hk = am(kk),
            ck = await mh(hk, mk, (0, Qk.I)(Gk));
          return new fQ(ck, (kk => RG(hk, kk)))
        }
        async function sQ(kk, mk, Gk) {
          const hk = (0, Qk.I)(kk);
          await qG(!1, hk, "phone");
          const ck = await mh(hk.auth, mk, (0, Qk.I)(Gk));
          return new fQ(ck, (kk => PG(hk, kk)))
        }
        async function kh(kk, mk, Gk) {
          const hk = (0, Qk.I)(kk),
            ck = await mh(hk.auth, mk, (0, Qk.I)(Gk));
          return new fQ(ck, (kk => LG(hk, kk)))
        }
        async function mh(kk, mk, Gk) {
          var Qk;
          const hk = await Gk.verify();
          try {
            let ck;
            if (ik("string" === typeof hk, kk, "argument-error"), ik(Gk.type === AQ, kk, "argument-error"), ck = "string" === typeof mk ? {
                phoneNumber: mk
              } : mk, "session" in ck) {
              const mk = ck.session;
              if ("phoneNumber" in ck) {
                ik("enroll" === mk.type, kk, "internal-error");
                const Gk = await
                function(kk, mk) {
                  return Kk(kk, "POST", "/v2/accounts/mfaEnrollment:start", Ok(kk, mk))
                }(kk, {
                  idToken: mk.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: ck.phoneNumber,
                    recaptchaToken: hk
                  }
                });
                return Gk.phoneSessionInfo.sessionInfo
              } {
                ik("signin" === mk.type, kk, "internal-error");
                const Gk = (null === (Qk = ck.multiFactorHint) || void 0 === Qk ? void 0 : Qk.uid) || ck.multiFactorUid;
                ik(Gk, kk, "missing-multi-factor-info");
                const xk = await
                function(kk, mk) {
                  return Kk(kk, "POST", "/v2/accounts/mfaSignIn:start", Ok(kk, mk))
                }(kk, {
                  mfaPendingCredential: mk.credential,
                  mfaEnrollmentId: Gk,
                  phoneSignInInfo: {
                    recaptchaToken: hk
                  }
                });
                return xk.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: mk
              } = await async function(kk, mk) {
                return Kk(kk, "POST", "/v1/accounts:sendVerificationCode", Ok(kk, mk))
              }(kk, {
                phoneNumber: ck.phoneNumber,
                recaptchaToken: hk
              });
              return mk
            }
          } finally {
            Gk._reset()
          }
        }
        async function Gh(kk, mk) {
          await pG((0, Qk.I)(kk), mk)
        }
        class Qh {
          constructor(kk) {
            this.providerId = Qh.PROVIDER_ID, this.auth = am(kk)
          }
          verifyPhoneNumber(kk, mk) {
            return mh(this.auth, kk, (0, Qk.I)(mk))
          }
          static credential(kk, mk) {
            return rm._fromVerification(kk, mk)
          }
          static credentialFromResult(kk) {
            const mk = kk;
            return Qh.credentialFromTaggedObject(mk)
          }
          static credentialFromError(kk) {
            return Qh.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: mk
            } = kk;
            if (!mk) return null;
            const {
              phoneNumber: Gk,
              temporaryProof: Qk
            } = mk;
            return Gk && Qk ? rm._fromTokenResponse(Gk, Qk) : null
          }
        }

        function hh(kk, mk) {
          return mk ? xm(mk) : (ik(kk._popupRedirectResolver, kk, "argument-error"), kk._popupRedirectResolver)
        }
        Qh.PROVIDER_ID = "phone", Qh.PHONE_SIGN_IN_METHOD = "phone";
        class ch extends bm {
          constructor(kk) {
            super("custom", "custom"), this.params = kk
          }
          _getIdTokenResponse(kk) {
            return ym(kk, this._buildIdpRequest())
          }
          _linkToIdToken(kk, mk) {
            return ym(kk, this._buildIdpRequest(mk))
          }
          _getReauthenticationResolver(kk) {
            return ym(kk, this._buildIdpRequest())
          }
          _buildIdpRequest(kk) {
            const mk = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return kk && (mk.idToken = kk), mk
          }
        }

        function xh(kk) {
          return oG(kk.auth, new ch(kk), kk.bypassAuthState)
        }

        function Hh(kk) {
          const {
            auth: mk,
            user: Gk
          } = kk;
          return ik(Gk, mk, "internal-error"), CG(Gk, new ch(kk), kk.bypassAuthState)
        }
        async function Jh(kk) {
          const {
            auth: mk,
            user: Gk
          } = kk;
          return ik(Gk, mk, "internal-error"), pG(Gk, new ch(kk), kk.bypassAuthState)
        }
        class dh {
          constructor(kk, mk, Gk, Qk) {
            let hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = kk, this.resolver = Gk, this.user = Qk, this.bypassAuthState = hk, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(mk) ? mk : [mk]
          }
          execute() {
            return new Promise((async (kk, mk) => {
              this.pendingPromise = {
                resolve: kk,
                reject: mk
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Gk) {
                this.reject(Gk)
              }
            }))
          }
          async onAuthEvent(kk) {
            const {
              urlResponse: mk,
              sessionId: Gk,
              postBody: Qk,
              tenantId: hk,
              error: ck,
              type: xk
            } = kk;
            if (ck) return void this.reject(ck);
            const Hk = {
              auth: this.auth,
              requestUri: mk,
              sessionId: Gk,
              tenantId: hk || void 0,
              postBody: Qk || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(xk)(Hk))
            } catch (Jk) {
              this.reject(Jk)
            }
          }
          onError(kk) {
            this.reject(kk)
          }
          getIdpTask(kk) {
            switch (kk) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return xh;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Jh;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Hh;
              default:
                qk(this.auth, "internal-error")
            }
          }
          resolve(kk) {
            Tk(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(kk), this.unregisterAndCleanUp()
          }
          reject(kk) {
            Tk(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(kk), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const Zh = new Dk(2e3, 1e4);
        async function jh(kk, mk, Gk) {
          const Qk = am(kk);
          Pk(kk, mk, GG);
          const hk = hh(Qk, Gk);
          return new eh(Qk, "signInViaPopup", mk, hk).executeNotNull()
        }
        async function Mh(kk, mk, Gk) {
          const hk = (0, Qk.I)(kk);
          Pk(hk.auth, mk, GG);
          const ck = hh(hk.auth, Gk);
          return new eh(hk.auth, "reauthViaPopup", mk, ck, hk).executeNotNull()
        }
        async function nh(kk, mk, Gk) {
          const hk = (0, Qk.I)(kk);
          Pk(hk.auth, mk, GG);
          const ck = hh(hk.auth, Gk);
          return new eh(hk.auth, "linkViaPopup", mk, ck, hk).executeNotNull()
        }
        class eh extends dh {
          constructor(kk, mk, Gk, Qk, hk) {
            super(kk, mk, Qk, hk), this.provider = Gk, this.authWindow = null, this.pollId = null, eh.currentPopupAction && eh.currentPopupAction.cancel(), eh.currentPopupAction = this
          }
          async executeNotNull() {
            const kk = await this.execute();
            return ik(kk, this.auth, "internal-error"), kk
          }
          async onExecution() {
            Tk(1 === this.filter.length, "Popup operations only handle one event");
            const kk = LQ();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], kk), this.authWindow.associatedEvent = kk, this.resolver._originValidation(this.auth).catch((kk => {
              this.reject(kk)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (kk => {
              kk || this.reject(Ck(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var kk;
            return (null === (kk = this.authWindow) || void 0 === kk ? void 0 : kk.associatedEvent) || null
          }
          cancel() {
            this.reject(Ck(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, eh.currentPopupAction = null
          }
          pollUserCancellation() {
            const kk = () => {
              var mk, Gk;
              (null === (Gk = null === (mk = this.authWindow) || void 0 === mk ? void 0 : mk.window) || void 0 === Gk ? void 0 : Gk.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Ck(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(kk, Zh.get())
            };
            kk()
          }
        }
        eh.currentPopupAction = null;
        const Xh = "pendingRedirect",
          Uh = new Map;
        class gh extends dh {
          constructor(kk, mk) {
            super(kk, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], mk, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let kk = Uh.get(this.auth._key());
            if (!kk) {
              try {
                const mk = await async function(kk, mk) {
                  const Gk = Ch(mk),
                    Qk = qh(kk);
                  if (!await Qk._isAvailable()) return !1;
                  const hk = "true" === await Qk._get(Gk);
                  return await Qk._remove(Gk), hk
                }(this.resolver, this.auth) ? await super.execute() : null;
                kk = () => Promise.resolve(mk)
              } catch (mk) {
                kk = () => Promise.reject(mk)
              }
              Uh.set(this.auth._key(), kk)
            }
            return this.bypassAuthState || Uh.set(this.auth._key(), (() => Promise.resolve(null))), kk()
          }
          async onAuthEvent(kk) {
            if ("signInViaRedirect" === kk.type) return super.onAuthEvent(kk);
            if ("unknown" !== kk.type) {
              if (kk.eventId) {
                const mk = await this.auth._redirectUserForId(kk.eventId);
                if (mk) return this.user = mk, super.onAuthEvent(kk);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function lh(kk, mk) {
          return qh(kk)._set(Ch(mk), "true")
        }

        function ph(kk, mk) {
          Uh.set(kk._key(), mk)
        }

        function qh(kk) {
          return xm(kk._redirectPersistence)
        }

        function Ch(kk) {
          return dm(Xh, kk.config.apiKey, kk.name)
        }

        function oh(kk, mk, Gk) {
          return async function(kk, mk, Gk) {
            const Qk = am(kk);
            Pk(kk, mk, GG), await Qk._initializationPromise;
            const hk = hh(Qk, Gk);
            return await lh(hk, Qk), hk._openRedirect(Qk, mk, "signInViaRedirect")
          }(kk, mk, Gk)
        }

        function Rh(kk, mk, Gk) {
          return async function(kk, mk, Gk) {
            const hk = (0, Qk.I)(kk);
            Pk(hk.auth, mk, GG), await hk.auth._initializationPromise;
            const ck = hh(hk.auth, Gk);
            await lh(ck, hk.auth);
            const xk = await Ih(hk);
            return ck._openRedirect(hk.auth, mk, "reauthViaRedirect", xk)
          }(kk, mk, Gk)
        }

        function Ph(kk, mk, Gk) {
          return async function(kk, mk, Gk) {
            const hk = (0, Qk.I)(kk);
            Pk(hk.auth, mk, GG), await hk.auth._initializationPromise;
            const ck = hh(hk.auth, Gk);
            await qG(!1, hk, mk.providerId), await lh(ck, hk.auth);
            const xk = await Ih(hk);
            return ck._openRedirect(hk.auth, mk, "linkViaRedirect", xk)
          }(kk, mk, Gk)
        }
        async function Lh(kk, mk) {
          return await am(kk)._initializationPromise, ih(kk, mk, !1)
        }
        async function ih(kk, mk) {
          let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Qk = am(kk),
            hk = hh(Qk, mk),
            ck = new gh(Qk, hk, Gk),
            xk = await ck.execute();
          return xk && !Gk && (delete xk.user._redirectEventId, await Qk._persistUserIfCurrent(xk.user), await Qk._setRedirectUser(null, mk)), xk
        }
        async function Ih(kk) {
          const mk = LQ(`${kk.uid}:::`);
          return kk._redirectEventId = mk, await kk.auth._setRedirectUser(kk), await kk.auth._persistUserIfCurrent(kk), mk
        }
        class Th {
          constructor(kk) {
            this.auth = kk, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(kk) {
            this.consumers.add(kk), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, kk) && (this.sendToConsumer(this.queuedRedirectEvent, kk), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(kk) {
            this.consumers.delete(kk)
          }
          onEvent(kk) {
            if (this.hasEventBeenHandled(kk)) return !1;
            let mk = !1;
            return this.consumers.forEach((Gk => {
              this.isEventForConsumer(kk, Gk) && (mk = !0, this.sendToConsumer(kk, Gk), this.saveEventToCache(kk))
            })), this.hasHandledPotentialRedirect || ! function(kk) {
              switch (kk.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Sh(kk);
                default:
                  return !1
              }
            }(kk) || (this.hasHandledPotentialRedirect = !0, mk || (this.queuedRedirectEvent = kk, mk = !0)), mk
          }
          sendToConsumer(kk, mk) {
            var Gk;
            if (kk.error && !Sh(kk)) {
              const Qk = (null === (Gk = kk.error.code) || void 0 === Gk ? void 0 : Gk.split("auth/")[1]) || "internal-error";
              mk.onError(Ck(this.auth, Qk))
            } else mk.onAuthEvent(kk)
          }
          isEventForConsumer(kk, mk) {
            const Gk = null === mk.eventId || !!kk.eventId && kk.eventId === mk.eventId;
            return mk.filter.includes(kk.type) && Gk
          }
          hasEventBeenHandled(kk) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(vh(kk))
          }
          saveEventToCache(kk) {
            this.cachedEventUids.add(vh(kk)), this.lastProcessedEventTime = Date.now()
          }
        }

        function vh(kk) {
          return [kk.type, kk.eventId, kk.sessionId, kk.tenantId].filter((kk => kk)).join("-")
        }

        function Sh(kk) {
          let {
            type: mk,
            error: Gk
          } = kk;
          return "unknown" === mk && "auth/no-auth-event" === (null === Gk || void 0 === Gk ? void 0 : Gk.code)
        }
        const uh = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Dh = /^https?/;
        async function ah(kk) {
          if (kk.config.emulator) return;
          const {
            authorizedDomains: mk
          } = await async function(kk) {
            return Kk(kk, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(kk);
          for (const Qk of mk) try {
            if (wh(Qk)) return
          } catch (Gk) {}
          qk(kk, "unauthorized-domain")
        }

        function wh(kk) {
          const mk = vk(),
            {
              protocol: Gk,
              hostname: Qk
            } = new URL(mk);
          if (kk.startsWith("chrome-extension://")) {
            const hk = new URL(kk);
            return "" === hk.hostname && "" === Qk ? "chrome-extension:" === Gk && kk.replace("chrome-extension://", "") === mk.replace("chrome-extension://", "") : "chrome-extension:" === Gk && hk.hostname === Qk
          }
          if (!Dh.test(Gk)) return !1;
          if (uh.test(kk)) return Qk === kk;
          const hk = kk.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + hk + "|" + hk + ")$", "i").test(Qk)
        }
        const Eh = new Dk(3e4, 6e4);

        function Yh() {
          const kk = IQ().___jsl;
          if (null === kk || void 0 === kk ? void 0 : kk.H)
            for (const mk of Object.keys(kk.H))
              if (kk.H[mk].r = kk.H[mk].r || [], kk.H[mk].L = kk.H[mk].L || [], kk.H[mk].r = [...kk.H[mk].L], kk.CP)
                for (let Gk = 0; Gk < kk.CP.length; Gk++) kk.CP[Gk] = null
        }
        let Oh = null;

        function Kh(kk) {
          return Oh = Oh || function(kk) {
            return new Promise(((mk, Gk) => {
              var Qk, hk, ck;

              function xk() {
                Yh(), gapi.load("gapi.iframes", {
                  callback: () => {
                    mk(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Yh(), Gk(Ck(kk, "network-request-failed"))
                  },
                  timeout: Eh.get()
                })
              }
              if (null === (hk = null === (Qk = IQ().gapi) || void 0 === Qk ? void 0 : Qk.iframes) || void 0 === hk ? void 0 : hk.Iframe) mk(gapi.iframes.getContext());
              else {
                if (!(null === (ck = IQ().gapi) || void 0 === ck ? void 0 : ck.load)) {
                  const mk = Im("iframefcb");
                  return IQ()[mk] = () => {
                    gapi.load ? xk() : Gk(Ck(kk, "network-request-failed"))
                  }, im(`https://apis.google.com/js/api.js?onload=${mk}`).catch((kk => Gk(kk)))
                }
                xk()
              }
            })).catch((kk => {
              throw Oh = null, kk
            }))
          }(kk), Oh
        }
        const bh = new Dk(5e3, 15e3),
          th = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Bh = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Nh(kk) {
          const mk = kk.config;
          ik(mk.authDomain, kk, "auth-domain-config-required");
          const Gk = mk.emulator ? ak(mk, "emulator/auth/iframe") : `https://${kk.config.authDomain}/__/auth/iframe`,
            ck = {
              apiKey: mk.apiKey,
              appName: kk.name,
              v: hk.e
            },
            xk = Bh.get(kk.config.apiHost);
          xk && (ck.eid = xk);
          const Hk = kk._getFrameworks();
          return Hk.length && (ck.fw = Hk.join(",")), `${Gk}?${(0,Qk.eb)(ck).slice(1)}`
        }
        const Wh = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Vh {
          constructor(kk) {
            this.window = kk, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (kk) {}
          }
        }

        function zh(kk, mk, Gk) {
          let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const xk = Math.max((window.screen.availHeight - ck) / 2, 0).toString(),
            Hk = Math.max((window.screen.availWidth - hk) / 2, 0).toString();
          let Jk = "";
          const dk = Object.assign(Object.assign({}, Wh), {
              width: hk.toString(),
              height: ck.toString(),
              top: xk,
              left: Hk
            }),
            Zk = (0, Qk.K)().toLowerCase();
          Gk && (Jk = em(Zk) ? "_blank" : Gk), Mm(Zk) && (mk = mk || "http://localhost", dk.scrollbars = "yes");
          const jk = Object.entries(dk).reduce(((kk, mk) => {
            let [Gk, Qk] = mk;
            return `${kk}${Gk}=${Qk},`
          }), "");
          if (function() {
              var kk;
              return pm(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.K)()) && !!(null === (kk = window.navigator) || void 0 === kk ? void 0 : kk.standalone)
            }(Zk) && "_self" !== Jk) return function(kk, mk) {
            const Gk = document.createElement("a");
            Gk.href = kk, Gk.target = mk;
            const Qk = document.createEvent("MouseEvent");
            Qk.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Gk.dispatchEvent(Qk)
          }(mk || "", Jk), new Vh(null);
          const Mk = window.open(mk || "", Jk, jk);
          ik(Mk, kk, "popup-blocked");
          try {
            Mk.focus()
          } catch (nk) {}
          return new Vh(Mk)
        }
        const Ah = "__/auth/handler",
          yh = "emulator/auth/handler",
          Fh = encodeURIComponent("fac");
        async function fh(kk, mk, Gk, ck, xk, Hk) {
            ik(kk.config.authDomain, kk, "auth-domain-config-required"), ik(kk.config.apiKey, kk, "invalid-api-key");
            const Jk = {
              apiKey: kk.config.apiKey,
              appName: kk.name,
              authType: Gk,
              redirectUrl: ck,
              v: hk.e,
              eventId: xk
            };
            if (mk instanceof GG) {
              mk.setDefaultLanguage(kk.languageCode), Jk.providerId = mk.providerId || "", (0, Qk.S)(mk.getCustomParameters()) || (Jk.customParameters = JSON.stringify(mk.getCustomParameters()));
              for (const [kk, mk] of Object.entries(Hk || {})) Jk[kk] = mk
            }
            if (mk instanceof QG) {
              const kk = mk.getScopes().filter((kk => "" !== kk));
              kk.length > 0 && (Jk.scopes = kk.join(","))
            }
            kk.tenantId && (Jk.tid = kk.tenantId);
            const dk = Jk;
            for (const Qk of Object.keys(dk)) void 0 === dk[Qk] && delete dk[Qk];
            const Zk = await kk._getAppCheckToken(),
              jk = Zk ? `#${Fh}=${encodeURIComponent(Zk)}` : "";
            return `${function(kk){let{config:mk}=kk;if(!mk.emulator)return`
            https: //${mk.authDomain}/${Ah}`;return ak(mk,yh)}(kk)}?${(0,Qk.eb)(dk).slice(1)}${jk}`}const rh="webStorageSupport";const sh=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=RQ,this._completeRedirectFn=ih,this._overrideRedirectResult=ph}async _openPopup(kk,mk,Gk,Qk){var hk;Tk(null===(hk=this.eventManagers[kk._key()])||void 0===hk?void 0:hk.manager,"_initialize() not called before _openPopup()");return zh(kk,await fh(kk,mk,Gk,vk(),Qk),LQ())}async _openRedirect(kk,mk,Gk,Qk){await this._originValidation(kk);return function(kk){IQ().location.href=kk}(await fh(kk,mk,Gk,vk(),Qk)),new Promise((()=>{}))}_initialize(kk){const mk=kk._key();if(this.eventManagers[mk]){const{manager:kk,promise:Gk}=this.eventManagers[mk];return kk?Promise.resolve(kk):(Tk(Gk,"If manager is not set, promise should be"),Gk)}const Gk=this.initAndGetManager(kk);return this.eventManagers[mk]={promise:Gk},Gk.catch((()=>{delete this.eventManagers[mk]})),Gk}async initAndGetManager(kk){const mk=await async function(kk){const mk=await Kh(kk),Gk=IQ().gapi;return ik(Gk,kk,"internal-error"),mk.open({where:document.body,url:Nh(kk),messageHandlersFilter:Gk.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:th,dontclear:!0},(mk=>new Promise((async(Gk,Qk)=>{await mk.restyle({setHideOnLeave:!1});const hk=Ck(kk,"network-request-failed"),ck=IQ().setTimeout((()=>{Qk(hk)}),bh.get());function xk(){IQ().clearTimeout(ck),Gk(mk)}mk.ping(xk).then(xk,(()=>{Qk(hk)}))}))))}(kk),Gk=new Th(kk);return mk.register("authEvent",(mk=>{ik(null===mk||void 0===mk?void 0:mk.authEvent,kk,"invalid-auth-event");return{status:Gk.onEvent(mk.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[kk._key()]={manager:Gk},this.iframes[kk._key()]=mk,Gk}_isIframeWebStorageSupported(kk,mk){this.iframes[kk._key()].send(rh,{type:rh},(Gk=>{var Qk;const hk=null===(Qk=null===Gk||void 0===Gk?void 0:Gk[0])||void 0===Qk?void 0:Qk[rh];void 0!==hk&&mk(!!hk),qk(kk,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(kk){const mk=kk._key();return this.originValidationPromises[mk]||(this.originValidationPromises[mk]=ah(kk)),this.originValidationPromises[mk]}get _shouldInitProactively(){return qm()||nm()||pm()}};class kc{constructor(kk){this.factorId=kk}_process(kk,mk,Gk){switch(mk.type){case"enroll":return this._finalizeEnroll(kk,mk.credential,Gk);case"signin":return this._finalizeSignIn(kk,mk.credential);default:return Ik("unexpected MultiFactorSessionType")}}}class mc extends kc{constructor(kk){super("phone"),this.credential=kk}static _fromCredential(kk){return new mc(kk)}_finalizeEnroll(kk,mk,Gk){return function(kk,mk){return Kk(kk,"POST","/v2/accounts/mfaEnrollment:finalize",Ok(kk,mk))}(kk,{idToken:mk,displayName:Gk,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(kk,mk){return function(kk,mk){return Kk(kk,"POST","/v2/accounts/mfaSignIn:finalize",Ok(kk,mk))}(kk,{mfaPendingCredential:mk,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Gc{constructor(){}static assertion(kk){return mc._fromCredential(kk)}}Gc.FACTOR_ID="phone";class Qc{static assertionForEnrollment(kk,mk){return hc._fromSecret(kk,mk)}static assertionForSignIn(kk,mk){return hc._fromEnrollmentId(kk,mk)}static async generateSecret(kk){const mk=kk;ik("undefined"!==typeof mk.auth,"internal-error");const Gk=await(Qk=mk.auth,hk={idToken:mk.credential,totpEnrollmentInfo:{}},Kk(Qk,"POST","/v2/accounts/mfaEnrollment:start",Ok(Qk,hk)));var Qk,hk;return cc._fromStartTotpMfaEnrollmentResponse(Gk,mk.auth)}}Qc.FACTOR_ID="totp";class hc extends kc{constructor(kk,mk,Gk){super("totp"),this.otp=kk,this.enrollmentId=mk,this.secret=Gk}static _fromSecret(kk,mk){return new hc(mk,void 0,kk)}static _fromEnrollmentId(kk,mk){return new hc(mk,kk)}async _finalizeEnroll(kk,mk,Gk){return ik("undefined"!==typeof this.secret,kk,"argument-error"),function(kk,mk){return Kk(kk,"POST","/v2/accounts/mfaEnrollment:finalize",Ok(kk,mk))}(kk,{idToken:mk,displayName:Gk,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(kk,mk){ik(void 0!==this.enrollmentId&&void 0!==this.otp,kk,"argument-error");const Gk={verificationCode:this.otp};return function(kk,mk){return Kk(kk,"POST","/v2/accounts/mfaSignIn:finalize",Ok(kk,mk))}(kk,{mfaPendingCredential:mk,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Gk})}}class cc{constructor(kk,mk,Gk,Qk,hk,ck,xk){this.sessionInfo=ck,this.auth=xk,this.secretKey=kk,this.hashingAlgorithm=mk,this.codeLength=Gk,this.codeIntervalSeconds=Qk,this.enrollmentCompletionDeadline=hk}static _fromStartTotpMfaEnrollmentResponse(kk,mk){return new cc(kk.totpSessionInfo.sharedSecretKey,kk.totpSessionInfo.hashingAlgorithm,kk.totpSessionInfo.verificationCodeLength,kk.totpSessionInfo.periodSec,new Date(kk.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),kk.totpSessionInfo.sessionInfo,mk)}_makeTotpVerificationInfo(kk){return{sessionInfo:this.sessionInfo,verificationCode:kk}}generateQrCodeUrl(kk,mk){var Gk;let Qk=!1;return(xc(kk)||xc(mk))&&(Qk=!0),Qk&&(xc(kk)&&(kk=(null===(Gk=this.auth.currentUser)||void 0===Gk?void 0:Gk.email)||"unknownuser"),xc(mk)&&(mk=this.auth.name)),`otpauth://totp/${mk}:${kk}?secret=${this.secretKey}&issuer=${mk}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function xc(kk){return"undefined"===typeof kk||0===(null===kk||void 0===kk?void 0:kk.length)}var Hc="@firebase/auth",Jc="0.23.2";class dc{constructor(kk){this.auth=kk,this.internalListeners=new Map}getUid(){var kk;return this.assertAuthConfigured(),(null===(kk=this.auth.currentUser)||void 0===kk?void 0:kk.uid)||null}async getToken(kk){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(kk)}}addAuthTokenListener(kk){if(this.assertAuthConfigured(),this.internalListeners.has(kk))return;const mk=this.auth.onIdTokenChanged((mk=>{kk((null===mk||void 0===mk?void 0:mk.stsTokenManager.accessToken)||null)}));this.internalListeners.set(kk,mk),this.updateProactiveRefresh()}removeAuthTokenListener(kk){this.assertAuthConfigured();const mk=this.internalListeners.get(kk);mk&&(this.internalListeners.delete(kk),mk(),this.updateProactiveRefresh())}assertAuthConfigured(){ik(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Zc=(0,Qk.H)("authIdTokenMaxAge")||300;let jc=null;const Mc=kk=>async mk=>{const Gk=mk&&await mk.getIdTokenResult(),Qk=Gk&&((new Date).getTime()-Date.parse(Gk.issuedAtTime))/1e3;if(Qk&&Qk>Zc)return;const hk=null===Gk||void 0===Gk?void 0:Gk.token;jc!==hk&&(jc=hk,await fetch(kk,{method:hk?"POST":"DELETE",headers:hk?{Authorization:`Bearer ${hk}`}:{}}))};function nc(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,hk.D)();const mk=(0,hk.q)(kk,"auth");if(mk.isInitialized())return mk.getImmediate();const Gk=Em(kk,{popupRedirectResolver:sh,persistence:[KQ,CQ,RQ]}),ck=(0,Qk.H)("authTokenSyncURL");if(ck){const kk=Mc(ck);xQ(Gk,kk,(()=>kk(Gk.currentUser))),cQ(Gk,(mk=>kk(mk)))}const xk=(0,Qk.F)("auth");return xk&&Ym(Gk,`http://${xk}`),Gk}var ec;ec="Browser",(0,hk.s)(new Hk.i("auth",((kk,mk)=>{let{options:Gk}=mk;const Qk=kk.getProvider("app").getImmediate(),hk=kk.getProvider("heartbeat"),ck=kk.getProvider("app-check-internal"),{apiKey:xk,authDomain:Hk}=Qk.options;ik(xk&&!xk.includes(":"),"invalid-api-key",{appName:Qk.name});const Jk={apiKey:xk,authDomain:Hk,clientPlatform:ec,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Cm(ec)},dk=new Dm(Qk,hk,ck,Jk);return function(kk,mk){const Gk=(null===mk||void 0===mk?void 0:mk.persistence)||[],Qk=(Array.isArray(Gk)?Gk:[Gk]).map(xm);(null===mk||void 0===mk?void 0:mk.errorMap)&&kk._updateErrorMap(mk.errorMap),kk._initializeWithPersistence(Qk,null===mk||void 0===mk?void 0:mk.popupRedirectResolver)}(dk,Gk),dk}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((kk,mk,Gk)=>{kk.getProvider("auth-internal").initialize()}))),(0,hk.s)(new Hk.i("auth-internal",(kk=>(kk=>new dc(kk))(am(kk.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,hk.M)(Hc,Jc,function(kk){switch(kk){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(ec)),(0,hk.M)(Hc,Jc,"esm2017")}};Object.freeze(modules);for(const kk in modules)Object.freeze(modules[kk]);
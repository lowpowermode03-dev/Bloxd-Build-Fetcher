/*! For license information please see 1snwdh.347.6752f96f.chunk.js.LICENSE.txt */
export const id = 347;
export const ids = [347];
export const modules = {
    44724: (DD, ED, aD) => {
        aD.r(ED), aD.d(ED, {
          ActionCodeOperation: () => yD,
          ActionCodeURL: () => ZE,
          AuthCredential: () => oE,
          AuthErrorCodes: () => VD,
          EmailAuthCredential: () => hE,
          EmailAuthProvider: () => dE,
          FacebookAuthProvider: () => ca,
          FactorId: () => nD,
          GithubAuthProvider: () => ka,
          GoogleAuthProvider: () => ma,
          OAuthCredential: () => UE,
          OAuthProvider: () => aa,
          OperationType: () => uD,
          PhoneAuthCredential: () => gE,
          PhoneAuthProvider: () => Em,
          PhoneMultiFactorGenerator: () => Ek,
          ProviderId: () => sD,
          RecaptchaVerifier: () => Uc,
          SAMLAuthProvider: () => va,
          SignInMethod: () => ID,
          TotpMultiFactorGenerator: () => ak,
          TotpSecret: () => mk,
          TwitterAuthProvider: () => na,
          applyActionCode: () => ra,
          beforeAuthStateChanged: () => mc,
          browserLocalPersistence: () => bc,
          browserPopupRedirectResolver: () => Om,
          browserSessionPersistence: () => wc,
          checkActionCode: () => qa,
          confirmPasswordReset: () => Qa,
          connectAuthEmulator: () => JE,
          createUserWithEmailAndPassword: () => Ja,
          debugErrorMap: () => CD,
          deleteUser: () => sc,
          fetchSignInMethodsForEmail: () => xa,
          getAdditionalUserInfo: () => Dc,
          getAuth: () => yk,
          getIdToken: () => hD,
          getIdTokenResult: () => YD,
          getMultiFactorResolver: () => yc,
          getRedirectResult: () => Pm,
          inMemoryPersistence: () => vE,
          indexedDBLocalPersistence: () => Xc,
          initializeAuth: () => BE,
          initializeRecaptchaConfig: () => ac,
          isSignInWithEmailLink: () => oa,
          linkWithCredential: () => Ma,
          linkWithPhoneNumber: () => Zc,
          linkWithPopup: () => ym,
          linkWithRedirect: () => Am,
          multiFactor: () => Fc,
          onAuthStateChanged: () => kc,
          onIdTokenChanged: () => cc,
          parseActionCodeURL: () => OE,
          prodErrorMap: () => FD,
          reauthenticateWithCredential: () => Aa,
          reauthenticateWithPhoneNumber: () => Oc,
          reauthenticateWithPopup: () => um,
          reauthenticateWithRedirect: () => Mm,
          reload: () => DE,
          sendEmailVerification: () => ia,
          sendPasswordResetEmail: () => Ha,
          sendSignInLinkToEmail: () => Xa,
          setPersistence: () => Ec,
          signInAnonymously: () => ya,
          signInWithCredential: () => wa,
          signInWithCustomToken: () => Pa,
          signInWithEmailAndPassword: () => Ra,
          signInWithEmailLink: () => La,
          signInWithPhoneNumber: () => gc,
          signInWithPopup: () => Im,
          signInWithRedirect: () => wm,
          signOut: () => nc,
          unlink: () => ja,
          updateCurrentUser: () => vc,
          updateEmail: () => la,
          updatePassword: () => ha,
          updatePhoneNumber: () => Dm,
          updateProfile: () => fa,
          useDeviceLanguage: () => Tc,
          verifyBeforeUpdateEmail: () => za,
          verifyPasswordResetCode: () => Ba
        });
        var cD = aD(44710),
          mD = aD(44694);

        function kD(DD, ED) {
          var aD = {};
          for (var cD in DD) Object.prototype.hasOwnProperty.call(DD, cD) && ED.indexOf(cD) < 0 && (aD[cD] = DD[cD]);
          if (null != DD && "function" === typeof Object.getOwnPropertySymbols) {
            var mD = 0;
            for (cD = Object.getOwnPropertySymbols(DD); mD < cD.length; mD++) ED.indexOf(cD[mD]) < 0 && Object.prototype.propertyIsEnumerable.call(DD, cD[mD]) && (aD[cD[mD]] = DD[cD[mD]])
          }
          return aD
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var TD = aD(44716),
          vD = aD(44703);
        const nD = {
            PHONE: "phone",
            TOTP: "totp"
          },
          sD = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          ID = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          uD = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          yD = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function SD() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const CD = function() {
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
          FD = SD,
          jD = new cD.e("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          VD = {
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
          eD = new TD.i("@firebase/auth");

        function bD(DD) {
          if (eD.logLevel <= TD.e.ERROR) {
            for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
            eD.error(`Auth (${mD.g}): ${DD}`, ...aD)
          }
        }

        function WD(DD) {
          for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
          throw PD(DD, ...aD)
        }

        function wD(DD) {
          for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
          return PD(DD, ...aD)
        }

        function MD(DD, ED, aD) {
          const mD = Object.assign(Object.assign({}, FD()), {
            [ED]: aD
          });
          return new cD.e("auth", "Firebase", mD).create(ED, {
            appName: DD.name
          })
        }

        function AD(DD, ED, aD) {
          if (!(ED instanceof aD)) throw aD.name !== ED.constructor.name && WD(DD, "argument-error"), MD(DD, "argument-error", `Type of ${ED.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function PD(DD) {
          for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
          if ("string" !== typeof DD) {
            const ED = aD[0],
              cD = [...aD.slice(1)];
            return cD[0] && (cD[0].appName = DD.name), DD._errorFactory.create(ED, ...cD)
          }
          return jD.create(DD, ...aD)
        }

        function ND(DD, ED) {
          if (!DD) {
            for (var aD = arguments.length, cD = new Array(aD > 2 ? aD - 2 : 0), mD = 2; mD < aD; mD++) cD[mD - 2] = arguments[mD];
            throw PD(ED, ...cD)
          }
        }

        function GD(DD) {
          const ED = "INTERNAL ASSERTION FAILED: " + DD;
          throw bD(ED), new Error(ED)
        }

        function tD(DD, ED) {
          DD || GD(ED)
        }

        function KD() {
          var DD;
          return "undefined" !== typeof self && (null === (DD = self.location) || void 0 === DD ? void 0 : DD.href) || ""
        }

        function HD() {
          return "http:" === QD() || "https:" === QD()
        }

        function QD() {
          var DD;
          return "undefined" !== typeof self && (null === (DD = self.location) || void 0 === DD ? void 0 : DD.protocol) || null
        }
        class rD {
          constructor(DD, ED) {
            this.shortDelay = DD, this.longDelay = ED, tD(ED > DD, "Short delay should be less than long delay!"), this.isMobile = (0, cD.fb)() || (0, cD.jb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (HD() || (0, cD.U)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function qD(DD, ED) {
          tD(DD.emulator, "Emulator should always be set here");
          const {
            url: aD
          } = DD.emulator;
          return ED ? `${aD}${ED.startsWith("/")?ED.slice(1):ED}` : aD
        }
        class BD {
          static initialize(DD, ED, aD) {
            this.fetchImpl = DD, ED && (this.headersImpl = ED), aD && (this.responseImpl = aD)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void GD("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void GD("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void GD("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const JD = {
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
          RD = new rD(3e4, 6e4);

        function XD(DD, ED) {
          return DD.tenantId && !ED.tenantId ? Object.assign(Object.assign({}, ED), {
            tenantId: DD.tenantId
          }) : ED
        }
        async function oD(DD, ED, aD, mD) {
          return LD(DD, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let kD = {},
              TD = {};
            mD && ("GET" === ED ? TD = mD : kD = {
              body: JSON.stringify(mD)
            });
            const vD = (0, cD.qb)(Object.assign({
                key: DD.config.apiKey
              }, TD)).slice(1),
              nD = await DD._getAdditionalHeaders();
            return nD["Content-Type"] = "application/json", DD.languageCode && (nD["X-Firebase-Locale"] = DD.languageCode), BD.fetch()(iD(DD, DD.config.apiHost, aD, vD), Object.assign({
              method: ED,
              headers: nD,
              referrerPolicy: "no-referrer"
            }, kD))
          }))
        }
        async function LD(DD, ED, aD) {
          DD._canInitEmulator = !1;
          const mD = Object.assign(Object.assign({}, JD), ED);
          try {
            const ED = new zD(DD),
              cD = await Promise.race([aD(), ED.promise]);
            ED.clearNetworkTimeout();
            const kD = await cD.json();
            if ("needConfirmation" in kD) throw fD(DD, "account-exists-with-different-credential", kD);
            if (cD.ok && !("errorMessage" in kD)) return kD;
            {
              const ED = cD.ok ? kD.errorMessage : kD.error.message,
                [aD, TD] = ED.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === aD) throw fD(DD, "credential-already-in-use", kD);
              if ("EMAIL_EXISTS" === aD) throw fD(DD, "email-already-in-use", kD);
              if ("USER_DISABLED" === aD) throw fD(DD, "user-disabled", kD);
              const vD = mD[aD] || aD.toLowerCase().replace(/[_\s]+/g, "-");
              if (TD) throw MD(DD, vD, TD);
              WD(DD, vD)
            }
          } catch (kD) {
            if (kD instanceof cD.h) throw kD;
            WD(DD, "network-request-failed", {
              message: String(kD)
            })
          }
        }
        async function xD(DD, ED, aD, cD) {
          let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const kD = await oD(DD, ED, aD, cD, mD);
          return "mfaPendingCredential" in kD && WD(DD, "multi-factor-auth-required", {
            _serverResponse: kD
          }), kD
        }

        function iD(DD, ED, aD, cD) {
          const mD = `${ED}${aD}?${cD}`;
          return DD.config.emulator ? qD(DD.config, mD) : `${DD.config.apiScheme}://${mD}`
        }
        class zD {
          constructor(DD) {
            this.auth = DD, this.timer = null, this.promise = new Promise(((DD, ED) => {
              this.timer = setTimeout((() => ED(wD(this.auth, "network-request-failed"))), RD.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function fD(DD, ED, aD) {
          const cD = {
            appName: DD.name
          };
          aD.email && (cD.email = aD.email), aD.phoneNumber && (cD.phoneNumber = aD.phoneNumber);
          const mD = wD(DD, ED, cD);
          return mD.customData._tokenResponse = aD, mD
        }

        function lD(DD) {
          if (DD) try {
            const ED = new Date(Number(DD));
            if (!isNaN(ED.getTime())) return ED.toUTCString()
          } catch (ED) {}
        }

        function hD(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, cD.N)(DD).getIdToken(ED)
        }
        async function YD(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const aD = (0, cD.N)(DD),
            mD = await aD.getIdToken(ED),
            kD = pD(mD);
          ND(kD && kD.exp && kD.auth_time && kD.iat, aD.auth, "internal-error");
          const TD = "object" === typeof kD.firebase ? kD.firebase : void 0,
            vD = null === TD || void 0 === TD ? void 0 : TD.sign_in_provider;
          return {
            claims: kD,
            token: mD,
            authTime: lD(UD(kD.auth_time)),
            issuedAtTime: lD(UD(kD.iat)),
            expirationTime: lD(UD(kD.exp)),
            signInProvider: vD || null,
            signInSecondFactor: (null === TD || void 0 === TD ? void 0 : TD.sign_in_second_factor) || null
          }
        }

        function UD(DD) {
          return 1e3 * Number(DD)
        }

        function pD(DD) {
          const [ED, aD, mD] = DD.split(".");
          if (void 0 === ED || void 0 === aD || void 0 === mD) return bD("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const DD = (0, cD.p)(aD);
            return DD ? JSON.parse(DD) : (bD("Failed to decode base64 JWT payload"), null)
          } catch (kD) {
            return bD("Caught error parsing JWT payload as JSON", null === kD || void 0 === kD ? void 0 : kD.toString()), null
          }
        }
        async function gD(DD, ED) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return ED;
          try {
            return await ED
          } catch (aD) {
            throw aD instanceof cD.h && function(DD) {
              let {
                code: ED
              } = DD;
              return "auth/user-disabled" === ED || "auth/user-token-expired" === ED
            }(aD) && DD.auth.currentUser === DD && await DD.auth.signOut(), aD
          }
        }
        class ZD {
          constructor(DD) {
            this.user = DD, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(DD) {
            var ED;
            if (DD) {
              const DD = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), DD
            } {
              this.errorBackoff = 3e4;
              const DD = (null !== (ED = this.user.stsTokenManager.expirationTime) && void 0 !== ED ? ED : 0) - Date.now() - 3e5;
              return Math.max(0, DD)
            }
          }
          schedule() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const ED = this.getInterval(DD);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), ED)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (DD) {
              return void("auth/network-request-failed" === (null === DD || void 0 === DD ? void 0 : DD.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class OD {
          constructor(DD, ED) {
            this.createdAt = DD, this.lastLoginAt = ED, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = lD(this.lastLoginAt), this.creationTime = lD(this.createdAt)
          }
          _copy(DD) {
            this.createdAt = DD.createdAt, this.lastLoginAt = DD.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function dD(DD) {
          var ED;
          const aD = DD.auth,
            cD = await DD.getIdToken(),
            mD = await gD(DD, async function(DD, ED) {
              return oD(DD, "POST", "/v1/accounts:lookup", ED)
            }(aD, {
              idToken: cD
            }));
          ND(null === mD || void 0 === mD ? void 0 : mD.users.length, aD, "internal-error");
          const TD = mD.users[0];
          DD._notifyReloadListener(TD);
          const vD = (null === (ED = TD.providerUserInfo) || void 0 === ED ? void 0 : ED.length) ? TD.providerUserInfo.map((DD => {
            var {
              providerId: ED
            } = DD, aD = kD(DD, ["providerId"]);
            return {
              providerId: ED,
              uid: aD.rawId || "",
              displayName: aD.displayName || null,
              email: aD.email || null,
              phoneNumber: aD.phoneNumber || null,
              photoURL: aD.photoUrl || null
            }
          })) : [];
          const nD = (sD = DD.providerData, ID = vD, [...sD.filter((DD => !ID.some((ED => ED.providerId === DD.providerId)))), ...ID]);
          var sD, ID;
          const uD = DD.isAnonymous,
            yD = !(DD.email && TD.passwordHash) && !(null === nD || void 0 === nD ? void 0 : nD.length),
            SD = !!uD && yD,
            CD = {
              uid: TD.localId,
              displayName: TD.displayName || null,
              photoURL: TD.photoUrl || null,
              email: TD.email || null,
              emailVerified: TD.emailVerified || !1,
              phoneNumber: TD.phoneNumber || null,
              tenantId: TD.tenantId || null,
              providerData: nD,
              metadata: new OD(TD.createdAt, TD.lastLoginAt),
              isAnonymous: SD
            };
          Object.assign(DD, CD)
        }
        async function DE(DD) {
          const ED = (0, cD.N)(DD);
          await dD(ED), await ED.auth._persistUserIfCurrent(ED), ED.auth._notifyListenersIfCurrent(ED)
        }
        class EE {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(DD) {
            ND(DD.idToken, "internal-error"), ND("undefined" !== typeof DD.idToken, "internal-error"), ND("undefined" !== typeof DD.refreshToken, "internal-error");
            const ED = "expiresIn" in DD && "undefined" !== typeof DD.expiresIn ? Number(DD.expiresIn) : function(DD) {
              const ED = pD(DD);
              return ND(ED, "internal-error"), ND("undefined" !== typeof ED.exp, "internal-error"), ND("undefined" !== typeof ED.iat, "internal-error"), Number(ED.exp) - Number(ED.iat)
            }(DD.idToken);
            this.updateTokensAndExpiration(DD.idToken, DD.refreshToken, ED)
          }
          async getToken(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return ND(!this.accessToken || this.refreshToken, DD, "user-token-expired"), ED || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(DD, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(DD, ED) {
            const {
              accessToken: aD,
              refreshToken: mD,
              expiresIn: kD
            } = await async function(DD, ED) {
              const aD = await LD(DD, {}, (async () => {
                const aD = (0, cD.qb)({
                    grant_type: "refresh_token",
                    refresh_token: ED
                  }).slice(1),
                  {
                    tokenApiHost: mD,
                    apiKey: kD
                  } = DD.config,
                  TD = iD(DD, mD, "/v1/token", `key=${kD}`),
                  vD = await DD._getAdditionalHeaders();
                return vD["Content-Type"] = "application/x-www-form-urlencoded", BD.fetch()(TD, {
                  method: "POST",
                  headers: vD,
                  body: aD
                })
              }));
              return {
                accessToken: aD.access_token,
                expiresIn: aD.expires_in,
                refreshToken: aD.refresh_token
              }
            }(DD, ED);
            this.updateTokensAndExpiration(aD, mD, Number(kD))
          }
          updateTokensAndExpiration(DD, ED, aD) {
            this.refreshToken = ED || null, this.accessToken = DD || null, this.expirationTime = Date.now() + 1e3 * aD
          }
          static fromJSON(DD, ED) {
            const {
              refreshToken: aD,
              accessToken: cD,
              expirationTime: mD
            } = ED, kD = new EE;
            return aD && (ND("string" === typeof aD, "internal-error", {
              appName: DD
            }), kD.refreshToken = aD), cD && (ND("string" === typeof cD, "internal-error", {
              appName: DD
            }), kD.accessToken = cD), mD && (ND("number" === typeof mD, "internal-error", {
              appName: DD
            }), kD.expirationTime = mD), kD
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(DD) {
            this.accessToken = DD.accessToken, this.refreshToken = DD.refreshToken, this.expirationTime = DD.expirationTime
          }
          _clone() {
            return Object.assign(new EE, this.toJSON())
          }
          _performRefresh() {
            return GD("not implemented")
          }
        }

        function aE(DD, ED) {
          ND("string" === typeof DD || "undefined" === typeof DD, "internal-error", {
            appName: ED
          })
        }
        class cE {
          constructor(DD) {
            var {
              uid: ED,
              auth: aD,
              stsTokenManager: cD
            } = DD, mD = kD(DD, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new ZD(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = ED, this.auth = aD, this.stsTokenManager = cD, this.accessToken = cD.accessToken, this.displayName = mD.displayName || null, this.email = mD.email || null, this.emailVerified = mD.emailVerified || !1, this.phoneNumber = mD.phoneNumber || null, this.photoURL = mD.photoURL || null, this.isAnonymous = mD.isAnonymous || !1, this.tenantId = mD.tenantId || null, this.providerData = mD.providerData ? [...mD.providerData] : [], this.metadata = new OD(mD.createdAt || void 0, mD.lastLoginAt || void 0)
          }
          async getIdToken(DD) {
            const ED = await gD(this, this.stsTokenManager.getToken(this.auth, DD));
            return ND(ED, this.auth, "internal-error"), this.accessToken !== ED && (this.accessToken = ED, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), ED
          }
          getIdTokenResult(DD) {
            return YD(this, DD)
          }
          reload() {
            return DE(this)
          }
          _assign(DD) {
            this !== DD && (ND(this.uid === DD.uid, this.auth, "internal-error"), this.displayName = DD.displayName, this.photoURL = DD.photoURL, this.email = DD.email, this.emailVerified = DD.emailVerified, this.phoneNumber = DD.phoneNumber, this.isAnonymous = DD.isAnonymous, this.tenantId = DD.tenantId, this.providerData = DD.providerData.map((DD => Object.assign({}, DD))), this.metadata._copy(DD.metadata), this.stsTokenManager._assign(DD.stsTokenManager))
          }
          _clone(DD) {
            const ED = new cE(Object.assign(Object.assign({}, this), {
              auth: DD,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return ED.metadata._copy(this.metadata), ED
          }
          _onReload(DD) {
            ND(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = DD, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(DD) {
            this.reloadListener ? this.reloadListener(DD) : this.reloadUserInfo = DD
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              aD = !1;
            DD.idToken && DD.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(DD), aD = !0), ED && await dD(this), await this.auth._persistUserIfCurrent(this), aD && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const DD = await this.getIdToken();
            return await gD(this, async function(DD, ED) {
              return oD(DD, "POST", "/v1/accounts:delete", ED)
            }(this.auth, {
              idToken: DD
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
              providerData: this.providerData.map((DD => Object.assign({}, DD))),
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
          static _fromJSON(DD, ED) {
            var aD, cD, mD, kD, TD, vD, nD, sD;
            const ID = null !== (aD = ED.displayName) && void 0 !== aD ? aD : void 0,
              uD = null !== (cD = ED.email) && void 0 !== cD ? cD : void 0,
              yD = null !== (mD = ED.phoneNumber) && void 0 !== mD ? mD : void 0,
              SD = null !== (kD = ED.photoURL) && void 0 !== kD ? kD : void 0,
              CD = null !== (TD = ED.tenantId) && void 0 !== TD ? TD : void 0,
              FD = null !== (vD = ED._redirectEventId) && void 0 !== vD ? vD : void 0,
              jD = null !== (nD = ED.createdAt) && void 0 !== nD ? nD : void 0,
              VD = null !== (sD = ED.lastLoginAt) && void 0 !== sD ? sD : void 0,
              {
                uid: eD,
                emailVerified: bD,
                isAnonymous: WD,
                providerData: wD,
                stsTokenManager: MD
              } = ED;
            ND(eD && MD, DD, "internal-error");
            const AD = EE.fromJSON(this.name, MD);
            ND("string" === typeof eD, DD, "internal-error"), aE(ID, DD.name), aE(uD, DD.name), ND("boolean" === typeof bD, DD, "internal-error"), ND("boolean" === typeof WD, DD, "internal-error"), aE(yD, DD.name), aE(SD, DD.name), aE(CD, DD.name), aE(FD, DD.name), aE(jD, DD.name), aE(VD, DD.name);
            const PD = new cE({
              uid: eD,
              auth: DD,
              email: uD,
              emailVerified: bD,
              displayName: ID,
              isAnonymous: WD,
              photoURL: SD,
              phoneNumber: yD,
              tenantId: CD,
              stsTokenManager: AD,
              createdAt: jD,
              lastLoginAt: VD
            });
            return wD && Array.isArray(wD) && (PD.providerData = wD.map((DD => Object.assign({}, DD)))), FD && (PD._redirectEventId = FD), PD
          }
          static async _fromIdTokenResponse(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const cD = new EE;
            cD.updateFromServerResponse(ED);
            const mD = new cE({
              uid: ED.localId,
              auth: DD,
              stsTokenManager: cD,
              isAnonymous: aD
            });
            return await dD(mD), mD
          }
        }
        const mE = new Map;

        function kE(DD) {
          tD(DD instanceof Function, "Expected a class definition");
          let ED = mE.get(DD);
          return ED ? (tD(ED instanceof DD, "Instance stored in cache mismatched with class"), ED) : (ED = new DD, mE.set(DD, ED), ED)
        }
        class TE {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(DD, ED) {
            this.storage[DD] = ED
          }
          async _get(DD) {
            const ED = this.storage[DD];
            return void 0 === ED ? null : ED
          }
          async _remove(DD) {
            delete this.storage[DD]
          }
          _addListener(DD, ED) {}
          _removeListener(DD, ED) {}
        }
        TE.type = "NONE";
        const vE = TE;

        function nE(DD, ED, aD) {
          return `firebase:${DD}:${ED}:${aD}`
        }
        class sE {
          constructor(DD, ED, aD) {
            this.persistence = DD, this.auth = ED, this.userKey = aD;
            const {
              config: cD,
              name: mD
            } = this.auth;
            this.fullUserKey = nE(this.userKey, cD.apiKey, mD), this.fullPersistenceKey = nE("persistence", cD.apiKey, mD), this.boundEventHandler = ED._onStorageEvent.bind(ED), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(DD) {
            return this.persistence._set(this.fullUserKey, DD.toJSON())
          }
          async getCurrentUser() {
            const DD = await this.persistence._get(this.fullUserKey);
            return DD ? cE._fromJSON(this.auth, DD) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(DD) {
            if (this.persistence === DD) return;
            const ED = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = DD, ED ? this.setCurrentUser(ED) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!ED.length) return new sE(kE(vE), DD, aD);
            const cD = (await Promise.all(ED.map((async DD => {
              if (await DD._isAvailable()) return DD
            })))).filter((DD => DD));
            let mD = cD[0] || kE(vE);
            const kD = nE(aD, DD.config.apiKey, DD.name);
            let TD = null;
            for (const sD of ED) try {
              const ED = await sD._get(kD);
              if (ED) {
                const aD = cE._fromJSON(DD, ED);
                sD !== mD && (TD = aD), mD = sD;
                break
              }
            } catch (nD) {}
            const vD = cD.filter((DD => DD._shouldAllowMigration));
            return mD._shouldAllowMigration && vD.length ? (mD = vD[0], TD && await mD._set(kD, TD.toJSON()), await Promise.all(ED.map((async DD => {
              if (DD !== mD) try {
                await DD._remove(kD)
              } catch (nD) {}
            }))), new sE(mD, DD, aD)) : new sE(mD, DD, aD)
          }
        }

        function IE(DD) {
          const ED = DD.toLowerCase();
          if (ED.includes("opera/") || ED.includes("opr/") || ED.includes("opios/")) return "Opera";
          if (CE(ED)) return "IEMobile";
          if (ED.includes("msie") || ED.includes("trident/")) return "IE";
          if (ED.includes("edge/")) return "Edge";
          if (uE(ED)) return "Firefox";
          if (ED.includes("silk/")) return "Silk";
          if (jE(ED)) return "Blackberry";
          if (VE(ED)) return "Webos";
          if (yE(ED)) return "Safari";
          if ((ED.includes("chrome/") || SE(ED)) && !ED.includes("edge/")) return "Chrome";
          if (FE(ED)) return "Android";
          {
            const ED = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              aD = DD.match(ED);
            if (2 === (null === aD || void 0 === aD ? void 0 : aD.length)) return aD[1]
          }
          return "Other"
        }

        function uE() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.Q)();
          return /firefox\//i.test(DD)
        }

        function yE() {
          const DD = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.Q)()).toLowerCase();
          return DD.includes("safari/") && !DD.includes("chrome/") && !DD.includes("crios/") && !DD.includes("android")
        }

        function SE() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.Q)();
          return /crios\//i.test(DD)
        }

        function CE() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.Q)();
          return /iemobile/i.test(DD)
        }

        function FE() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.Q)();
          return /android/i.test(DD)
        }

        function jE() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.Q)();
          return /blackberry/i.test(DD)
        }

        function VE() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.Q)();
          return /webos/i.test(DD)
        }

        function eE() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.Q)();
          return /iphone|ipad|ipod/i.test(DD) || /macintosh/i.test(DD) && /mobile/i.test(DD)
        }

        function bE() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.Q)();
          return eE(DD) || FE(DD) || VE(DD) || jE(DD) || /windows phone/i.test(DD) || CE(DD)
        }

        function WE(DD) {
          let ED, aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (DD) {
            case "Browser":
              ED = IE((0, cD.Q)());
              break;
            case "Worker":
              ED = `${IE((0,cD.Q)())}-${DD}`;
              break;
            default:
              ED = DD
          }
          const kD = aD.length ? aD.join(",") : "FirebaseCore-web";
          return `${ED}/JsCore/${mD.g}/${kD}`
        }
        async function wE(DD, ED) {
          return oD(DD, "GET", "/v2/recaptchaConfig", XD(DD, ED))
        }

        function ME(DD) {
          return void 0 !== DD && void 0 !== DD.getResponse
        }

        function AE(DD) {
          return void 0 !== DD && void 0 !== DD.enterprise
        }
        class PE {
          constructor(DD) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === DD.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = DD.recaptchaKey.split("/")[3], this.emailPasswordEnabled = DD.recaptchaEnforcementState.some((DD => "EMAIL_PASSWORD_PROVIDER" === DD.provider && "OFF" !== DD.enforcementState))
          }
        }

        function NE(DD) {
          return new Promise(((ED, aD) => {
            const cD = document.createElement("script");
            cD.setAttribute("src", DD), cD.onload = ED, cD.onerror = DD => {
                const ED = wD("internal-error");
                ED.customData = DD, aD(ED)
              }, cD.type = "text/javascript", cD.charset = "UTF-8",
              function() {
                var DD, ED;
                return null !== (ED = null === (DD = document.getElementsByTagName("head")) || void 0 === DD ? void 0 : DD[0]) && void 0 !== ED ? ED : document
              }().appendChild(cD)
          }))
        }

        function GE(DD) {
          return `__${DD}${Math.floor(1e6*Math.random())}`
        }
        class tE {
          constructor(DD) {
            this.type = "recaptcha-enterprise", this.auth = rE(DD)
          }
          async verify() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function aD(ED, aD, cD) {
              const mD = window.grecaptcha;
              AE(mD) ? mD.enterprise.ready((() => {
                mD.enterprise.execute(ED, {
                  action: DD
                }).then((DD => {
                  aD(DD)
                })).catch((() => {
                  aD("NO_RECAPTCHA")
                }))
              })) : cD(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((DD, cD) => {
              (async function(DD) {
                if (!ED) {
                  if (null == DD.tenantId && null != DD._agentRecaptchaConfig) return DD._agentRecaptchaConfig.siteKey;
                  if (null != DD.tenantId && void 0 !== DD._tenantRecaptchaConfigs[DD.tenantId]) return DD._tenantRecaptchaConfigs[DD.tenantId].siteKey
                }
                return new Promise((async (ED, aD) => {
                  wE(DD, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((cD => {
                    if (void 0 !== cD.recaptchaKey) {
                      const aD = new PE(cD);
                      return null == DD.tenantId ? DD._agentRecaptchaConfig = aD : DD._tenantRecaptchaConfigs[DD.tenantId] = aD, ED(aD.siteKey)
                    }
                    aD(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((DD => {
                    aD(DD)
                  }))
                }))
              })(this.auth).then((mD => {
                if (!ED && AE(window.grecaptcha)) aD(mD, DD, cD);
                else {
                  if ("undefined" === typeof window) return void cD(new Error("RecaptchaVerifier is only supported in browser"));
                  NE("https://www.google.com/recaptcha/enterprise.js?render=" + mD).then((() => {
                    aD(mD, DD, cD)
                  })).catch((DD => {
                    cD(DD)
                  }))
                }
              })).catch((DD => {
                cD(DD)
              }))
            }))
          }
        }
        async function KE(DD, ED, aD) {
          let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const mD = new tE(DD);
          let kD;
          try {
            kD = await mD.verify(aD)
          } catch (vD) {
            kD = await mD.verify(aD, !0)
          }
          const TD = Object.assign({}, ED);
          return cD ? Object.assign(TD, {
            captchaResp: kD
          }) : Object.assign(TD, {
            captchaResponse: kD
          }), Object.assign(TD, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(TD, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), TD
        }
        class HE {
          constructor(DD) {
            this.auth = DD, this.queue = []
          }
          pushCallback(DD, ED) {
            const aD = ED => new Promise(((aD, cD) => {
              try {
                aD(DD(ED))
              } catch (mD) {
                cD(mD)
              }
            }));
            aD.onAbort = ED, this.queue.push(aD);
            const cD = this.queue.length - 1;
            return () => {
              this.queue[cD] = () => Promise.resolve()
            }
          }
          async runMiddleware(DD) {
            if (this.auth.currentUser === DD) return;
            const ED = [];
            try {
              for (const aD of this.queue) await aD(DD), aD.onAbort && ED.push(aD.onAbort)
            } catch (aD) {
              ED.reverse();
              for (const DD of ED) try {
                DD()
              } catch (cD) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === aD || void 0 === aD ? void 0 : aD.message
              })
            }
          }
        }
        class QE {
          constructor(DD, ED, aD, cD) {
            this.app = DD, this.heartbeatServiceProvider = ED, this.appCheckServiceProvider = aD, this.config = cD, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new qE(this), this.idTokenSubscription = new qE(this), this.beforeStateQueue = new HE(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = jD, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = DD.name, this.clientVersion = cD.sdkClientVersion
          }
          _initializeWithPersistence(DD, ED) {
            return ED && (this._popupRedirectResolver = kE(ED)), this._initializationPromise = this.queue((async () => {
              var aD, cD;
              if (!this._deleted && (this.persistenceManager = await sE.create(this, DD), !this._deleted)) {
                if (null === (aD = this._popupRedirectResolver) || void 0 === aD ? void 0 : aD._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (mD) {}
                await this.initializeCurrentUser(ED), this.lastNotifiedUid = (null === (cD = this.currentUser) || void 0 === cD ? void 0 : cD.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const DD = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || DD ? this.currentUser && DD && this.currentUser.uid === DD.uid ? (this._currentUser._assign(DD), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(DD, !0) : void 0
          }
          async initializeCurrentUser(DD) {
            var ED;
            const aD = await this.assertedPersistence.getCurrentUser();
            let cD = aD,
              mD = !1;
            if (DD && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const aD = null === (ED = this.redirectUser) || void 0 === ED ? void 0 : ED._redirectEventId,
                kD = null === cD || void 0 === cD ? void 0 : cD._redirectEventId,
                TD = await this.tryRedirectSignIn(DD);
              aD && aD !== kD || !(null === TD || void 0 === TD ? void 0 : TD.user) || (cD = TD.user, mD = !0)
            }
            if (!cD) return this.directlySetCurrentUser(null);
            if (!cD._redirectEventId) {
              if (mD) try {
                await this.beforeStateQueue.runMiddleware(cD)
              } catch (kD) {
                cD = aD, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(kD)))
              }
              return cD ? this.reloadAndSetCurrentUserOrClear(cD) : this.directlySetCurrentUser(null)
            }
            return ND(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === cD._redirectEventId ? this.directlySetCurrentUser(cD) : this.reloadAndSetCurrentUserOrClear(cD)
          }
          async tryRedirectSignIn(DD) {
            let ED = null;
            try {
              ED = await this._popupRedirectResolver._completeRedirectFn(this, DD, !0)
            } catch (aD) {
              await this._setRedirectUser(null)
            }
            return ED
          }
          async reloadAndSetCurrentUserOrClear(DD) {
            try {
              await dD(DD)
            } catch (ED) {
              if ("auth/network-request-failed" !== (null === ED || void 0 === ED ? void 0 : ED.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(DD)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const DD = navigator;
              return DD.languages && DD.languages[0] || DD.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(DD) {
            const ED = DD ? (0, cD.N)(DD) : null;
            return ED && ND(ED.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(ED && ED._clone(this))
          }
          async _updateCurrentUser(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return DD && ND(this.tenantId === DD.tenantId, this, "tenant-id-mismatch"), ED || await this.beforeStateQueue.runMiddleware(DD), this.queue((async () => {
              await this.directlySetCurrentUser(DD), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(DD) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(kE(DD))
            }))
          }
          async initializeRecaptchaConfig() {
            const DD = await wE(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              ED = new PE(DD);
            if (null == this.tenantId ? this._agentRecaptchaConfig = ED : this._tenantRecaptchaConfigs[this.tenantId] = ED, ED.emailPasswordEnabled) {
              new tE(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(DD) {
            this._errorFactory = new cD.e("auth", "Firebase", DD())
          }
          onAuthStateChanged(DD, ED, aD) {
            return this.registerStateListener(this.authStateSubscription, DD, ED, aD)
          }
          beforeAuthStateChanged(DD, ED) {
            return this.beforeStateQueue.pushCallback(DD, ED)
          }
          onIdTokenChanged(DD, ED, aD) {
            return this.registerStateListener(this.idTokenSubscription, DD, ED, aD)
          }
          toJSON() {
            var DD;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (DD = this._currentUser) || void 0 === DD ? void 0 : DD.toJSON()
            }
          }
          async _setRedirectUser(DD, ED) {
            const aD = await this.getOrInitRedirectPersistenceManager(ED);
            return null === DD ? aD.removeCurrentUser() : aD.setCurrentUser(DD)
          }
          async getOrInitRedirectPersistenceManager(DD) {
            if (!this.redirectPersistenceManager) {
              const ED = DD && kE(DD) || this._popupRedirectResolver;
              ND(ED, this, "argument-error"), this.redirectPersistenceManager = await sE.create(this, [kE(ED._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(DD) {
            var ED, aD;
            return this._isInitialized && await this.queue((async () => {})), (null === (ED = this._currentUser) || void 0 === ED ? void 0 : ED._redirectEventId) === DD ? this._currentUser : (null === (aD = this.redirectUser) || void 0 === aD ? void 0 : aD._redirectEventId) === DD ? this.redirectUser : null
          }
          async _persistUserIfCurrent(DD) {
            if (DD === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(DD)))
          }
          _notifyListenersIfCurrent(DD) {
            DD === this.currentUser && this.notifyAuthListeners()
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
            var DD, ED;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const aD = null !== (ED = null === (DD = this.currentUser) || void 0 === DD ? void 0 : DD.uid) && void 0 !== ED ? ED : null;
            this.lastNotifiedUid !== aD && (this.lastNotifiedUid = aD, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(DD, ED, aD, cD) {
            if (this._deleted) return () => {};
            const mD = "function" === typeof ED ? ED : ED.next.bind(ED),
              kD = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return ND(kD, this, "internal-error"), kD.then((() => mD(this.currentUser))), "function" === typeof ED ? DD.addObserver(ED, aD, cD) : DD.addObserver(ED)
          }
          async directlySetCurrentUser(DD) {
            this.currentUser && this.currentUser !== DD && this._currentUser._stopProactiveRefresh(), DD && this.isProactiveRefreshEnabled && DD._startProactiveRefresh(), this.currentUser = DD, DD ? await this.assertedPersistence.setCurrentUser(DD) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(DD) {
            return this.operations = this.operations.then(DD, DD), this.operations
          }
          get assertedPersistence() {
            return ND(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(DD) {
            DD && !this.frameworks.includes(DD) && (this.frameworks.push(DD), this.frameworks.sort(), this.clientVersion = WE(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var DD;
            const ED = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (ED["X-Firebase-gmpid"] = this.app.options.appId);
            const aD = await (null === (DD = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === DD ? void 0 : DD.getHeartbeatsHeader());
            aD && (ED["X-Firebase-Client"] = aD);
            const cD = await this._getAppCheckToken();
            return cD && (ED["X-Firebase-AppCheck"] = cD), ED
          }
          async _getAppCheckToken() {
            var DD;
            const ED = await (null === (DD = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === DD ? void 0 : DD.getToken());
            return (null === ED || void 0 === ED ? void 0 : ED.error) && function(DD) {
              if (eD.logLevel <= TD.e.WARN) {
                for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
                eD.warn(`Auth (${mD.g}): ${DD}`, ...aD)
              }
            }(`Error while retrieving App Check token: ${ED.error}`), null === ED || void 0 === ED ? void 0 : ED.token
          }
        }

        function rE(DD) {
          return (0, cD.N)(DD)
        }
        class qE {
          constructor(DD) {
            this.auth = DD, this.observer = null, this.addObserver = (0, cD.v)((DD => this.observer = DD))
          }
          get next() {
            return ND(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function BE(DD, ED) {
          const aD = (0, mD.y)(DD, "auth");
          if (aD.isInitialized()) {
            const DD = aD.getImmediate(),
              mD = aD.getOptions();
            if ((0, cD.z)(mD, null !== ED && void 0 !== ED ? ED : {})) return DD;
            WD(DD, "already-initialized")
          }
          return aD.initialize({
            options: ED
          })
        }

        function JE(DD, ED, aD) {
          const cD = rE(DD);
          ND(cD._canInitEmulator, cD, "emulator-config-failed"), ND(/^https?:\/\//.test(ED), cD, "invalid-emulator-scheme");
          const mD = !!(null === aD || void 0 === aD ? void 0 : aD.disableWarnings),
            kD = RE(ED),
            {
              host: TD,
              port: vD
            } = function(DD) {
              const ED = RE(DD),
                aD = /(\/\/)?([^?#/]+)/.exec(DD.substr(ED.length));
              if (!aD) return {
                host: "",
                port: null
              };
              const cD = aD[2].split("@").pop() || "",
                mD = /^(\[[^\]]+\])(:|$)/.exec(cD);
              if (mD) {
                const DD = mD[1];
                return {
                  host: DD,
                  port: XE(cD.substr(DD.length + 1))
                }
              } {
                const [DD, ED] = cD.split(":");
                return {
                  host: DD,
                  port: XE(ED)
                }
              }
            }(ED),
            nD = null === vD ? "" : `:${vD}`;
          cD.config.emulator = {
            url: `${kD}//${TD}${nD}/`
          }, cD.settings.appVerificationDisabledForTesting = !0, cD.emulatorConfig = Object.freeze({
            host: TD,
            port: vD,
            protocol: kD.replace(":", ""),
            options: Object.freeze({
              disableWarnings: mD
            })
          }), mD || function() {
            function DD() {
              const DD = document.createElement("p"),
                ED = DD.style;
              DD.innerText = "Running in emulator mode. Do not use with production credentials.", ED.position = "fixed", ED.width = "100%", ED.backgroundColor = "#ffffff", ED.border = ".1em solid #000000", ED.color = "#b50000", ED.bottom = "0px", ED.left = "0px", ED.margin = "0px", ED.zIndex = "10000", ED.textAlign = "center", DD.classList.add("firebase-emulator-warning"), document.body.appendChild(DD)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", DD) : DD())
          }()
        }

        function RE(DD) {
          const ED = DD.indexOf(":");
          return ED < 0 ? "" : DD.substr(0, ED + 1)
        }

        function XE(DD) {
          if (!DD) return null;
          const ED = Number(DD);
          return isNaN(ED) ? null : ED
        }
        class oE {
          constructor(DD, ED) {
            this.providerId = DD, this.signInMethod = ED
          }
          toJSON() {
            return GD("not implemented")
          }
          _getIdTokenResponse(DD) {
            return GD("not implemented")
          }
          _linkToIdToken(DD, ED) {
            return GD("not implemented")
          }
          _getReauthenticationResolver(DD) {
            return GD("not implemented")
          }
        }
        async function LE(DD, ED) {
          return oD(DD, "POST", "/v1/accounts:resetPassword", XD(DD, ED))
        }
        async function xE(DD, ED) {
          return oD(DD, "POST", "/v1/accounts:update", ED)
        }
        async function iE(DD, ED) {
          return xD(DD, "POST", "/v1/accounts:signInWithPassword", XD(DD, ED))
        }
        async function zE(DD, ED) {
          return oD(DD, "POST", "/v1/accounts:sendOobCode", XD(DD, ED))
        }
        async function fE(DD, ED) {
          return zE(DD, ED)
        }
        async function lE(DD, ED) {
          return zE(DD, ED)
        }
        class hE extends oE {
          constructor(DD, ED, aD) {
            let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", aD), this._email = DD, this._password = ED, this._tenantId = cD
          }
          static _fromEmailAndPassword(DD, ED) {
            return new hE(DD, ED, "password")
          }
          static _fromEmailAndCode(DD, ED) {
            return new hE(DD, ED, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(DD) {
            const ED = "string" === typeof DD ? JSON.parse(DD) : DD;
            if ((null === ED || void 0 === ED ? void 0 : ED.email) && (null === ED || void 0 === ED ? void 0 : ED.password)) {
              if ("password" === ED.signInMethod) return this._fromEmailAndPassword(ED.email, ED.password);
              if ("emailLink" === ED.signInMethod) return this._fromEmailAndCode(ED.email, ED.password, ED.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(DD) {
            var ED;
            switch (this.signInMethod) {
              case "password":
                const aD = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (ED = DD._getRecaptchaConfig()) || void 0 === ED ? void 0 : ED.emailPasswordEnabled) {
                  const ED = await KE(DD, aD, "signInWithPassword");
                  return iE(DD, ED)
                }
                return iE(DD, aD).catch((async ED => {
                  if ("auth/missing-recaptcha-token" === ED.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const ED = await KE(DD, aD, "signInWithPassword");
                    return iE(DD, ED)
                  }
                  return Promise.reject(ED)
                }));
              case "emailLink":
                return async function(DD, ED) {
                  return xD(DD, "POST", "/v1/accounts:signInWithEmailLink", XD(DD, ED))
                }(DD, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                WD(DD, "internal-error")
            }
          }
          async _linkToIdToken(DD, ED) {
            switch (this.signInMethod) {
              case "password":
                return xE(DD, {
                  idToken: ED,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(DD, ED) {
                  return xD(DD, "POST", "/v1/accounts:signInWithEmailLink", XD(DD, ED))
                }(DD, {
                  idToken: ED,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                WD(DD, "internal-error")
            }
          }
          _getReauthenticationResolver(DD) {
            return this._getIdTokenResponse(DD)
          }
        }
        async function YE(DD, ED) {
          return xD(DD, "POST", "/v1/accounts:signInWithIdp", XD(DD, ED))
        }
        class UE extends oE {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(DD) {
            const ED = new UE(DD.providerId, DD.signInMethod);
            return DD.idToken || DD.accessToken ? (DD.idToken && (ED.idToken = DD.idToken), DD.accessToken && (ED.accessToken = DD.accessToken), DD.nonce && !DD.pendingToken && (ED.nonce = DD.nonce), DD.pendingToken && (ED.pendingToken = DD.pendingToken)) : DD.oauthToken && DD.oauthTokenSecret ? (ED.accessToken = DD.oauthToken, ED.secret = DD.oauthTokenSecret) : WD("argument-error"), ED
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
          static fromJSON(DD) {
            const ED = "string" === typeof DD ? JSON.parse(DD) : DD,
              {
                providerId: aD,
                signInMethod: cD
              } = ED,
              mD = kD(ED, ["providerId", "signInMethod"]);
            if (!aD || !cD) return null;
            const TD = new UE(aD, cD);
            return TD.idToken = mD.idToken || void 0, TD.accessToken = mD.accessToken || void 0, TD.secret = mD.secret, TD.nonce = mD.nonce, TD.pendingToken = mD.pendingToken || null, TD
          }
          _getIdTokenResponse(DD) {
            return YE(DD, this.buildRequest())
          }
          _linkToIdToken(DD, ED) {
            const aD = this.buildRequest();
            return aD.idToken = ED, YE(DD, aD)
          }
          _getReauthenticationResolver(DD) {
            const ED = this.buildRequest();
            return ED.autoCreate = !1, YE(DD, ED)
          }
          buildRequest() {
            const DD = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) DD.pendingToken = this.pendingToken;
            else {
              const ED = {};
              this.idToken && (ED.id_token = this.idToken), this.accessToken && (ED.access_token = this.accessToken), this.secret && (ED.oauth_token_secret = this.secret), ED.providerId = this.providerId, this.nonce && !this.pendingToken && (ED.nonce = this.nonce), DD.postBody = (0, cD.qb)(ED)
            }
            return DD
          }
        }
        const pE = {
          USER_NOT_FOUND: "user-not-found"
        };
        class gE extends oE {
          constructor(DD) {
            super("phone", "phone"), this.params = DD
          }
          static _fromVerification(DD, ED) {
            return new gE({
              verificationId: DD,
              verificationCode: ED
            })
          }
          static _fromTokenResponse(DD, ED) {
            return new gE({
              phoneNumber: DD,
              temporaryProof: ED
            })
          }
          _getIdTokenResponse(DD) {
            return async function(DD, ED) {
              return xD(DD, "POST", "/v1/accounts:signInWithPhoneNumber", XD(DD, ED))
            }(DD, this._makeVerificationRequest())
          }
          _linkToIdToken(DD, ED) {
            return async function(DD, ED) {
              const aD = await xD(DD, "POST", "/v1/accounts:signInWithPhoneNumber", XD(DD, ED));
              if (aD.temporaryProof) throw fD(DD, "account-exists-with-different-credential", aD);
              return aD
            }(DD, Object.assign({
              idToken: ED
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(DD) {
            return async function(DD, ED) {
              return xD(DD, "POST", "/v1/accounts:signInWithPhoneNumber", XD(DD, Object.assign(Object.assign({}, ED), {
                operation: "REAUTH"
              })), pE)
            }(DD, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: DD,
              phoneNumber: ED,
              verificationId: aD,
              verificationCode: cD
            } = this.params;
            return DD && ED ? {
              temporaryProof: DD,
              phoneNumber: ED
            } : {
              sessionInfo: aD,
              code: cD
            }
          }
          toJSON() {
            const DD = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (DD.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (DD.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (DD.verificationCode = this.params.verificationCode), this.params.verificationId && (DD.verificationId = this.params.verificationId), DD
          }
          static fromJSON(DD) {
            "string" === typeof DD && (DD = JSON.parse(DD));
            const {
              verificationId: ED,
              verificationCode: aD,
              phoneNumber: cD,
              temporaryProof: mD
            } = DD;
            return aD || ED || cD || mD ? new gE({
              verificationId: ED,
              verificationCode: aD,
              phoneNumber: cD,
              temporaryProof: mD
            }) : null
          }
        }
        class ZE {
          constructor(DD) {
            var ED, aD, mD, kD, TD, vD;
            const nD = (0, cD.mb)((0, cD.A)(DD)),
              sD = null !== (ED = nD.apiKey) && void 0 !== ED ? ED : null,
              ID = null !== (aD = nD.oobCode) && void 0 !== aD ? aD : null,
              uD = function(DD) {
                switch (DD) {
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
              }(null !== (mD = nD.mode) && void 0 !== mD ? mD : null);
            ND(sD && ID && uD, "argument-error"), this.apiKey = sD, this.operation = uD, this.code = ID, this.continueUrl = null !== (kD = nD.continueUrl) && void 0 !== kD ? kD : null, this.languageCode = null !== (TD = nD.languageCode) && void 0 !== TD ? TD : null, this.tenantId = null !== (vD = nD.tenantId) && void 0 !== vD ? vD : null
          }
          static parseLink(DD) {
            const ED = function(DD) {
              const ED = (0, cD.mb)((0, cD.A)(DD)).link,
                aD = ED ? (0, cD.mb)((0, cD.A)(ED)).deep_link_id : null,
                mD = (0, cD.mb)((0, cD.A)(DD)).deep_link_id;
              return (mD ? (0, cD.mb)((0, cD.A)(mD)).link : null) || mD || aD || ED || DD
            }(DD);
            try {
              return new ZE(ED)
            } catch (aD) {
              return null
            }
          }
        }

        function OE(DD) {
          return ZE.parseLink(DD)
        }
        class dE {
          constructor() {
            this.providerId = dE.PROVIDER_ID
          }
          static credential(DD, ED) {
            return hE._fromEmailAndPassword(DD, ED)
          }
          static credentialWithLink(DD, ED) {
            const aD = ZE.parseLink(ED);
            return ND(aD, "argument-error"), hE._fromEmailAndCode(DD, aD.code, aD.tenantId)
          }
        }
        dE.PROVIDER_ID = "password", dE.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", dE.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Da {
          constructor(DD) {
            this.providerId = DD, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(DD) {
            this.defaultLanguageCode = DD
          }
          setCustomParameters(DD) {
            return this.customParameters = DD, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Ea extends Da {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(DD) {
            return this.scopes.includes(DD) || this.scopes.push(DD), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class aa extends Ea {
          static credentialFromJSON(DD) {
            const ED = "string" === typeof DD ? JSON.parse(DD) : DD;
            return ND("providerId" in ED && "signInMethod" in ED, "argument-error"), UE._fromParams(ED)
          }
          credential(DD) {
            return this._credential(Object.assign(Object.assign({}, DD), {
              nonce: DD.rawNonce
            }))
          }
          _credential(DD) {
            return ND(DD.idToken || DD.accessToken, "argument-error"), UE._fromParams(Object.assign(Object.assign({}, DD), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(DD) {
            return aa.oauthCredentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return aa.oauthCredentialFromTaggedObject(DD.customData || {})
          }
          static oauthCredentialFromTaggedObject(DD) {
            let {
              _tokenResponse: ED
            } = DD;
            if (!ED) return null;
            const {
              oauthIdToken: aD,
              oauthAccessToken: cD,
              oauthTokenSecret: mD,
              pendingToken: kD,
              nonce: TD,
              providerId: vD
            } = ED;
            if (!cD && !mD && !aD && !kD) return null;
            if (!vD) return null;
            try {
              return new aa(vD)._credential({
                idToken: aD,
                accessToken: cD,
                nonce: TD,
                pendingToken: kD
              })
            } catch (nD) {
              return null
            }
          }
        }
        class ca extends Ea {
          constructor() {
            super("facebook.com")
          }
          static credential(DD) {
            return UE._fromParams({
              providerId: ca.PROVIDER_ID,
              signInMethod: ca.FACEBOOK_SIGN_IN_METHOD,
              accessToken: DD
            })
          }
          static credentialFromResult(DD) {
            return ca.credentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return ca.credentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromTaggedObject(DD) {
            let {
              _tokenResponse: ED
            } = DD;
            if (!ED || !("oauthAccessToken" in ED)) return null;
            if (!ED.oauthAccessToken) return null;
            try {
              return ca.credential(ED.oauthAccessToken)
            } catch (aD) {
              return null
            }
          }
        }
        ca.FACEBOOK_SIGN_IN_METHOD = "facebook.com", ca.PROVIDER_ID = "facebook.com";
        class ma extends Ea {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(DD, ED) {
            return UE._fromParams({
              providerId: ma.PROVIDER_ID,
              signInMethod: ma.GOOGLE_SIGN_IN_METHOD,
              idToken: DD,
              accessToken: ED
            })
          }
          static credentialFromResult(DD) {
            return ma.credentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return ma.credentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromTaggedObject(DD) {
            let {
              _tokenResponse: ED
            } = DD;
            if (!ED) return null;
            const {
              oauthIdToken: aD,
              oauthAccessToken: cD
            } = ED;
            if (!aD && !cD) return null;
            try {
              return ma.credential(aD, cD)
            } catch (mD) {
              return null
            }
          }
        }
        ma.GOOGLE_SIGN_IN_METHOD = "google.com", ma.PROVIDER_ID = "google.com";
        class ka extends Ea {
          constructor() {
            super("github.com")
          }
          static credential(DD) {
            return UE._fromParams({
              providerId: ka.PROVIDER_ID,
              signInMethod: ka.GITHUB_SIGN_IN_METHOD,
              accessToken: DD
            })
          }
          static credentialFromResult(DD) {
            return ka.credentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return ka.credentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromTaggedObject(DD) {
            let {
              _tokenResponse: ED
            } = DD;
            if (!ED || !("oauthAccessToken" in ED)) return null;
            if (!ED.oauthAccessToken) return null;
            try {
              return ka.credential(ED.oauthAccessToken)
            } catch (aD) {
              return null
            }
          }
        }
        ka.GITHUB_SIGN_IN_METHOD = "github.com", ka.PROVIDER_ID = "github.com";
        class Ta extends oE {
          constructor(DD, ED) {
            super(DD, DD), this.pendingToken = ED
          }
          _getIdTokenResponse(DD) {
            return YE(DD, this.buildRequest())
          }
          _linkToIdToken(DD, ED) {
            const aD = this.buildRequest();
            return aD.idToken = ED, YE(DD, aD)
          }
          _getReauthenticationResolver(DD) {
            const ED = this.buildRequest();
            return ED.autoCreate = !1, YE(DD, ED)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(DD) {
            const ED = "string" === typeof DD ? JSON.parse(DD) : DD,
              {
                providerId: aD,
                signInMethod: cD,
                pendingToken: mD
              } = ED;
            return aD && cD && mD && aD === cD ? new Ta(aD, mD) : null
          }
          static _create(DD, ED) {
            return new Ta(DD, ED)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class va extends Da {
          constructor(DD) {
            ND(DD.startsWith("saml."), "argument-error"), super(DD)
          }
          static credentialFromResult(DD) {
            return va.samlCredentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return va.samlCredentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromJSON(DD) {
            const ED = Ta.fromJSON(DD);
            return ND(ED, "argument-error"), ED
          }
          static samlCredentialFromTaggedObject(DD) {
            let {
              _tokenResponse: ED
            } = DD;
            if (!ED) return null;
            const {
              pendingToken: aD,
              providerId: cD
            } = ED;
            if (!aD || !cD) return null;
            try {
              return Ta._create(cD, aD)
            } catch (mD) {
              return null
            }
          }
        }
        class na extends Ea {
          constructor() {
            super("twitter.com")
          }
          static credential(DD, ED) {
            return UE._fromParams({
              providerId: na.PROVIDER_ID,
              signInMethod: na.TWITTER_SIGN_IN_METHOD,
              oauthToken: DD,
              oauthTokenSecret: ED
            })
          }
          static credentialFromResult(DD) {
            return na.credentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return na.credentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromTaggedObject(DD) {
            let {
              _tokenResponse: ED
            } = DD;
            if (!ED) return null;
            const {
              oauthAccessToken: aD,
              oauthTokenSecret: cD
            } = ED;
            if (!aD || !cD) return null;
            try {
              return na.credential(aD, cD)
            } catch (mD) {
              return null
            }
          }
        }
        async function sa(DD, ED) {
          return xD(DD, "POST", "/v1/accounts:signUp", XD(DD, ED))
        }
        na.TWITTER_SIGN_IN_METHOD = "twitter.com", na.PROVIDER_ID = "twitter.com";
        class Ia {
          constructor(DD) {
            this.user = DD.user, this.providerId = DD.providerId, this._tokenResponse = DD._tokenResponse, this.operationType = DD.operationType
          }
          static async _fromIdTokenResponse(DD, ED, aD) {
            let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const mD = await cE._fromIdTokenResponse(DD, aD, cD),
              kD = ua(aD);
            return new Ia({
              user: mD,
              providerId: kD,
              _tokenResponse: aD,
              operationType: ED
            })
          }
          static async _forOperation(DD, ED, aD) {
            await DD._updateTokensIfNecessary(aD, !0);
            const cD = ua(aD);
            return new Ia({
              user: DD,
              providerId: cD,
              _tokenResponse: aD,
              operationType: ED
            })
          }
        }

        function ua(DD) {
          return DD.providerId ? DD.providerId : "phoneNumber" in DD ? "phone" : null
        }
        async function ya(DD) {
          var ED;
          const aD = rE(DD);
          if (await aD._initializationPromise, null === (ED = aD.currentUser) || void 0 === ED ? void 0 : ED.isAnonymous) return new Ia({
            user: aD.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const cD = await sa(aD, {
              returnSecureToken: !0
            }),
            mD = await Ia._fromIdTokenResponse(aD, "signIn", cD, !0);
          return await aD._updateCurrentUser(mD.user), mD
        }
        class Sa extends cD.h {
          constructor(DD, ED, aD, cD) {
            var mD;
            super(ED.code, ED.message), this.operationType = aD, this.user = cD, Object.setPrototypeOf(this, Sa.prototype), this.customData = {
              appName: DD.name,
              tenantId: null !== (mD = DD.tenantId) && void 0 !== mD ? mD : void 0,
              _serverResponse: ED.customData._serverResponse,
              operationType: aD
            }
          }
          static _fromErrorAndOperation(DD, ED, aD, cD) {
            return new Sa(DD, ED, aD, cD)
          }
        }

        function Ca(DD, ED, aD, cD) {
          return ("reauthenticate" === ED ? aD._getReauthenticationResolver(DD) : aD._getIdTokenResponse(DD)).catch((aD => {
            if ("auth/multi-factor-auth-required" === aD.code) throw Sa._fromErrorAndOperation(DD, aD, ED, cD);
            throw aD
          }))
        }

        function Fa(DD) {
          return new Set(DD.map((DD => {
            let {
              providerId: ED
            } = DD;
            return ED
          })).filter((DD => !!DD)))
        }
        async function ja(DD, ED) {
          const aD = (0, cD.N)(DD);
          await ea(!0, aD, ED);
          const {
            providerUserInfo: mD
          } = await async function(DD, ED) {
            return oD(DD, "POST", "/v1/accounts:update", ED)
          }(aD.auth, {
            idToken: await aD.getIdToken(),
            deleteProvider: [ED]
          }), kD = Fa(mD || []);
          return aD.providerData = aD.providerData.filter((DD => kD.has(DD.providerId))), kD.has("phone") || (aD.phoneNumber = null), await aD.auth._persistUserIfCurrent(aD), aD
        }
        async function Va(DD, ED) {
          let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const cD = await gD(DD, ED._linkToIdToken(DD.auth, await DD.getIdToken()), aD);
          return Ia._forOperation(DD, "link", cD)
        }
        async function ea(DD, ED, aD) {
          await dD(ED);
          const cD = !1 === DD ? "provider-already-linked" : "no-such-provider";
          ND(Fa(ED.providerData).has(aD) === DD, ED.auth, cD)
        }
        async function ba(DD, ED) {
          let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: cD
          } = DD, mD = "reauthenticate";
          try {
            const kD = await gD(DD, Ca(cD, mD, ED, DD), aD);
            ND(kD.idToken, cD, "internal-error");
            const TD = pD(kD.idToken);
            ND(TD, cD, "internal-error");
            const {
              sub: vD
            } = TD;
            return ND(DD.uid === vD, cD, "user-mismatch"), Ia._forOperation(DD, mD, kD)
          } catch (kD) {
            throw "auth/user-not-found" === (null === kD || void 0 === kD ? void 0 : kD.code) && WD(cD, "user-mismatch"), kD
          }
        }
        async function Wa(DD, ED) {
          let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const cD = "signIn",
            mD = await Ca(DD, cD, ED),
            kD = await Ia._fromIdTokenResponse(DD, cD, mD);
          return aD || await DD._updateCurrentUser(kD.user), kD
        }
        async function wa(DD, ED) {
          return Wa(rE(DD), ED)
        }
        async function Ma(DD, ED) {
          const aD = (0, cD.N)(DD);
          return await ea(!1, aD, ED.providerId), Va(aD, ED)
        }
        async function Aa(DD, ED) {
          return ba((0, cD.N)(DD), ED)
        }
        async function Pa(DD, ED) {
          const aD = rE(DD),
            cD = await async function(DD, ED) {
              return xD(DD, "POST", "/v1/accounts:signInWithCustomToken", XD(DD, ED))
            }(aD, {
              token: ED,
              returnSecureToken: !0
            }), mD = await Ia._fromIdTokenResponse(aD, "signIn", cD);
          return await aD._updateCurrentUser(mD.user), mD
        }
        class Na {
          constructor(DD, ED) {
            this.factorId = DD, this.uid = ED.mfaEnrollmentId, this.enrollmentTime = new Date(ED.enrolledAt).toUTCString(), this.displayName = ED.displayName
          }
          static _fromServerResponse(DD, ED) {
            return "phoneInfo" in ED ? Ga._fromServerResponse(DD, ED) : "totpInfo" in ED ? ta._fromServerResponse(DD, ED) : WD(DD, "internal-error")
          }
        }
        class Ga extends Na {
          constructor(DD) {
            super("phone", DD), this.phoneNumber = DD.phoneInfo
          }
          static _fromServerResponse(DD, ED) {
            return new Ga(ED)
          }
        }
        class ta extends Na {
          constructor(DD) {
            super("totp", DD)
          }
          static _fromServerResponse(DD, ED) {
            return new ta(ED)
          }
        }

        function Ka(DD, ED, aD) {
          var cD;
          ND((null === (cD = aD.url) || void 0 === cD ? void 0 : cD.length) > 0, DD, "invalid-continue-uri"), ND("undefined" === typeof aD.dynamicLinkDomain || aD.dynamicLinkDomain.length > 0, DD, "invalid-dynamic-link-domain"), ED.continueUrl = aD.url, ED.dynamicLinkDomain = aD.dynamicLinkDomain, ED.canHandleCodeInApp = aD.handleCodeInApp, aD.iOS && (ND(aD.iOS.bundleId.length > 0, DD, "missing-ios-bundle-id"), ED.iOSBundleId = aD.iOS.bundleId), aD.android && (ND(aD.android.packageName.length > 0, DD, "missing-android-pkg-name"), ED.androidInstallApp = aD.android.installApp, ED.androidMinimumVersionCode = aD.android.minimumVersion, ED.androidPackageName = aD.android.packageName)
        }
        async function Ha(DD, ED, aD) {
          var cD;
          const mD = rE(DD),
            kD = {
              requestType: "PASSWORD_RESET",
              email: ED,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (cD = mD._getRecaptchaConfig()) || void 0 === cD ? void 0 : cD.emailPasswordEnabled) {
            const DD = await KE(mD, kD, "getOobCode", !0);
            aD && Ka(mD, DD, aD), await fE(mD, DD)
          } else aD && Ka(mD, kD, aD), await fE(mD, kD).catch((async DD => {
            if ("auth/missing-recaptcha-token" !== DD.code) return Promise.reject(DD);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const DD = await KE(mD, kD, "getOobCode", !0);
              aD && Ka(mD, DD, aD), await fE(mD, DD)
            }
          }))
        }
        async function Qa(DD, ED, aD) {
          await LE((0, cD.N)(DD), {
            oobCode: ED,
            newPassword: aD
          })
        }
        async function ra(DD, ED) {
          await async function(DD, ED) {
            return oD(DD, "POST", "/v1/accounts:update", XD(DD, ED))
          }((0, cD.N)(DD), {
            oobCode: ED
          })
        }
        async function qa(DD, ED) {
          const aD = (0, cD.N)(DD),
            mD = await LE(aD, {
              oobCode: ED
            }),
            kD = mD.requestType;
          switch (ND(kD, aD, "internal-error"), kD) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              ND(mD.newEmail, aD, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              ND(mD.mfaInfo, aD, "internal-error");
            default:
              ND(mD.email, aD, "internal-error")
          }
          let TD = null;
          return mD.mfaInfo && (TD = Na._fromServerResponse(rE(aD), mD.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === mD.requestType ? mD.newEmail : mD.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === mD.requestType ? mD.email : mD.newEmail) || null,
              multiFactorInfo: TD
            },
            operation: kD
          }
        }
        async function Ba(DD, ED) {
          const {
            data: aD
          } = await qa((0, cD.N)(DD), ED);
          return aD.email
        }
        async function Ja(DD, ED, aD) {
          var cD;
          const mD = rE(DD),
            kD = {
              returnSecureToken: !0,
              email: ED,
              password: aD,
              clientType: "CLIENT_TYPE_WEB"
            };
          let TD;
          if (null === (cD = mD._getRecaptchaConfig()) || void 0 === cD ? void 0 : cD.emailPasswordEnabled) {
            const DD = await KE(mD, kD, "signUpPassword");
            TD = sa(mD, DD)
          } else TD = sa(mD, kD).catch((async DD => {
            if ("auth/missing-recaptcha-token" === DD.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const DD = await KE(mD, kD, "signUpPassword");
              return sa(mD, DD)
            }
            return Promise.reject(DD)
          }));
          const vD = await TD.catch((DD => Promise.reject(DD))),
            nD = await Ia._fromIdTokenResponse(mD, "signIn", vD);
          return await mD._updateCurrentUser(nD.user), nD
        }

        function Ra(DD, ED, aD) {
          return wa((0, cD.N)(DD), dE.credential(ED, aD))
        }
        async function Xa(DD, ED, aD) {
          var cD;
          const mD = rE(DD),
            kD = {
              requestType: "EMAIL_SIGNIN",
              email: ED,
              clientType: "CLIENT_TYPE_WEB"
            };

          function TD(DD, ED) {
            ND(ED.handleCodeInApp, mD, "argument-error"), ED && Ka(mD, DD, ED)
          }
          if (null === (cD = mD._getRecaptchaConfig()) || void 0 === cD ? void 0 : cD.emailPasswordEnabled) {
            const DD = await KE(mD, kD, "getOobCode", !0);
            TD(DD, aD), await lE(mD, DD)
          } else TD(kD, aD), await lE(mD, kD).catch((async DD => {
            if ("auth/missing-recaptcha-token" !== DD.code) return Promise.reject(DD);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const DD = await KE(mD, kD, "getOobCode", !0);
              TD(DD, aD), await lE(mD, DD)
            }
          }))
        }

        function oa(DD, ED) {
          const aD = ZE.parseLink(ED);
          return "EMAIL_SIGNIN" === (null === aD || void 0 === aD ? void 0 : aD.operation)
        }
        async function La(DD, ED, aD) {
          const mD = (0, cD.N)(DD),
            kD = dE.credentialWithLink(ED, aD || KD());
          return ND(kD._tenantId === (mD.tenantId || null), mD, "tenant-id-mismatch"), wa(mD, kD)
        }
        async function xa(DD, ED) {
          const aD = {
              identifier: ED,
              continueUri: HD() ? KD() : "http://localhost"
            },
            {
              signinMethods: mD
            } = await async function(DD, ED) {
              return oD(DD, "POST", "/v1/accounts:createAuthUri", XD(DD, ED))
            }((0, cD.N)(DD), aD);
          return mD || []
        }
        async function ia(DD, ED) {
          const aD = (0, cD.N)(DD),
            mD = {
              requestType: "VERIFY_EMAIL",
              idToken: await DD.getIdToken()
            };
          ED && Ka(aD.auth, mD, ED);
          const {
            email: kD
          } = await async function(DD, ED) {
            return zE(DD, ED)
          }(aD.auth, mD);
          kD !== DD.email && await DD.reload()
        }
        async function za(DD, ED, aD) {
          const mD = (0, cD.N)(DD),
            kD = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await DD.getIdToken(),
              newEmail: ED
            };
          aD && Ka(mD.auth, kD, aD);
          const {
            email: TD
          } = await async function(DD, ED) {
            return zE(DD, ED)
          }(mD.auth, kD);
          TD !== DD.email && await DD.reload()
        }
        async function fa(DD, ED) {
          let {
            displayName: aD,
            photoURL: mD
          } = ED;
          if (void 0 === aD && void 0 === mD) return;
          const kD = (0, cD.N)(DD),
            TD = {
              idToken: await kD.getIdToken(),
              displayName: aD,
              photoUrl: mD,
              returnSecureToken: !0
            },
            vD = await gD(kD, async function(DD, ED) {
              return oD(DD, "POST", "/v1/accounts:update", ED)
            }(kD.auth, TD));
          kD.displayName = vD.displayName || null, kD.photoURL = vD.photoUrl || null;
          const nD = kD.providerData.find((DD => {
            let {
              providerId: ED
            } = DD;
            return "password" === ED
          }));
          nD && (nD.displayName = kD.displayName, nD.photoURL = kD.photoURL), await kD._updateTokensIfNecessary(vD)
        }

        function la(DD, ED) {
          return Ya((0, cD.N)(DD), ED, null)
        }

        function ha(DD, ED) {
          return Ya((0, cD.N)(DD), null, ED)
        }
        async function Ya(DD, ED, aD) {
          const {
            auth: cD
          } = DD, mD = {
            idToken: await DD.getIdToken(),
            returnSecureToken: !0
          };
          ED && (mD.email = ED), aD && (mD.password = aD);
          const kD = await gD(DD, xE(cD, mD));
          await DD._updateTokensIfNecessary(kD, !0)
        }
        class Ua {
          constructor(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = DD, this.providerId = ED, this.profile = aD
          }
        }
        class pa extends Ua {
          constructor(DD, ED, aD, cD) {
            super(DD, ED, aD), this.username = cD
          }
        }
        class ga extends Ua {
          constructor(DD, ED) {
            super(DD, "facebook.com", ED)
          }
        }
        class Za extends pa {
          constructor(DD, ED) {
            super(DD, "github.com", ED, "string" === typeof(null === ED || void 0 === ED ? void 0 : ED.login) ? null === ED || void 0 === ED ? void 0 : ED.login : null)
          }
        }
        class Oa extends Ua {
          constructor(DD, ED) {
            super(DD, "google.com", ED)
          }
        }
        class da extends pa {
          constructor(DD, ED, aD) {
            super(DD, "twitter.com", ED, aD)
          }
        }

        function Dc(DD) {
          const {
            user: ED,
            _tokenResponse: aD
          } = DD;
          return ED.isAnonymous && !aD ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(DD) {
            var ED, aD;
            if (!DD) return null;
            const {
              providerId: cD
            } = DD, mD = DD.rawUserInfo ? JSON.parse(DD.rawUserInfo) : {}, kD = DD.isNewUser || "identitytoolkit#SignupNewUserResponse" === DD.kind;
            if (!cD && (null === DD || void 0 === DD ? void 0 : DD.idToken)) {
              const cD = null === (aD = null === (ED = pD(DD.idToken)) || void 0 === ED ? void 0 : ED.firebase) || void 0 === aD ? void 0 : aD.sign_in_provider;
              if (cD) return new Ua(kD, "anonymous" !== cD && "custom" !== cD ? cD : null)
            }
            if (!cD) return null;
            switch (cD) {
              case "facebook.com":
                return new ga(kD, mD);
              case "github.com":
                return new Za(kD, mD);
              case "google.com":
                return new Oa(kD, mD);
              case "twitter.com":
                return new da(kD, mD, DD.screenName || null);
              case "custom":
              case "anonymous":
                return new Ua(kD, null);
              default:
                return new Ua(kD, cD, mD)
            }
          }(aD)
        }

        function Ec(DD, ED) {
          return (0, cD.N)(DD).setPersistence(ED)
        }

        function ac(DD) {
          return rE(DD).initializeRecaptchaConfig()
        }

        function cc(DD, ED, aD, mD) {
          return (0, cD.N)(DD).onIdTokenChanged(ED, aD, mD)
        }

        function mc(DD, ED, aD) {
          return (0, cD.N)(DD).beforeAuthStateChanged(ED, aD)
        }

        function kc(DD, ED, aD, mD) {
          return (0, cD.N)(DD).onAuthStateChanged(ED, aD, mD)
        }

        function Tc(DD) {
          (0, cD.N)(DD).useDeviceLanguage()
        }

        function vc(DD, ED) {
          return (0, cD.N)(DD).updateCurrentUser(ED)
        }

        function nc(DD) {
          return (0, cD.N)(DD).signOut()
        }
        async function sc(DD) {
          return (0, cD.N)(DD).delete()
        }
        class Ic {
          constructor(DD, ED, aD) {
            this.type = DD, this.credential = ED, this.auth = aD
          }
          static _fromIdtoken(DD, ED) {
            return new Ic("enroll", DD, ED)
          }
          static _fromMfaPendingCredential(DD) {
            return new Ic("signin", DD)
          }
          toJSON() {
            const DD = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [DD]: this.credential
              }
            }
          }
          static fromJSON(DD) {
            var ED, aD;
            if (null === DD || void 0 === DD ? void 0 : DD.multiFactorSession) {
              if (null === (ED = DD.multiFactorSession) || void 0 === ED ? void 0 : ED.pendingCredential) return Ic._fromMfaPendingCredential(DD.multiFactorSession.pendingCredential);
              if (null === (aD = DD.multiFactorSession) || void 0 === aD ? void 0 : aD.idToken) return Ic._fromIdtoken(DD.multiFactorSession.idToken)
            }
            return null
          }
        }
        class uc {
          constructor(DD, ED, aD) {
            this.session = DD, this.hints = ED, this.signInResolver = aD
          }
          static _fromError(DD, ED) {
            const aD = rE(DD),
              cD = ED.customData._serverResponse,
              mD = (cD.mfaInfo || []).map((DD => Na._fromServerResponse(aD, DD)));
            ND(cD.mfaPendingCredential, aD, "internal-error");
            const kD = Ic._fromMfaPendingCredential(cD.mfaPendingCredential);
            return new uc(kD, mD, (async DD => {
              const mD = await DD._process(aD, kD);
              delete cD.mfaInfo, delete cD.mfaPendingCredential;
              const TD = Object.assign(Object.assign({}, cD), {
                idToken: mD.idToken,
                refreshToken: mD.refreshToken
              });
              switch (ED.operationType) {
                case "signIn":
                  const DD = await Ia._fromIdTokenResponse(aD, ED.operationType, TD);
                  return await aD._updateCurrentUser(DD.user), DD;
                case "reauthenticate":
                  return ND(ED.user, aD, "internal-error"), Ia._forOperation(ED.user, ED.operationType, TD);
                default:
                  WD(aD, "internal-error")
              }
            }))
          }
          async resolveSignIn(DD) {
            const ED = DD;
            return this.signInResolver(ED)
          }
        }

        function yc(DD, ED) {
          var aD;
          const mD = (0, cD.N)(DD),
            kD = ED;
          return ND(ED.customData.operationType, mD, "argument-error"), ND(null === (aD = kD.customData._serverResponse) || void 0 === aD ? void 0 : aD.mfaPendingCredential, mD, "argument-error"), uc._fromError(mD, kD)
        }
        class Sc {
          constructor(DD) {
            this.user = DD, this.enrolledFactors = [], DD._onReload((ED => {
              ED.mfaInfo && (this.enrolledFactors = ED.mfaInfo.map((ED => Na._fromServerResponse(DD.auth, ED))))
            }))
          }
          static _fromUser(DD) {
            return new Sc(DD)
          }
          async getSession() {
            return Ic._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(DD, ED) {
            const aD = DD,
              cD = await this.getSession(),
              mD = await gD(this.user, aD._process(this.user.auth, cD, ED));
            return await this.user._updateTokensIfNecessary(mD), this.user.reload()
          }
          async unenroll(DD) {
            const ED = "string" === typeof DD ? DD : DD.uid,
              aD = await this.user.getIdToken();
            try {
              const DD = await gD(this.user, (cD = this.user.auth, mD = {
                idToken: aD,
                mfaEnrollmentId: ED
              }, oD(cD, "POST", "/v2/accounts/mfaEnrollment:withdraw", XD(cD, mD))));
              this.enrolledFactors = this.enrolledFactors.filter((DD => {
                let {
                  uid: aD
                } = DD;
                return aD !== ED
              })), await this.user._updateTokensIfNecessary(DD), await this.user.reload()
            } catch (kD) {
              throw kD
            }
            var cD, mD
          }
        }
        const Cc = new WeakMap;

        function Fc(DD) {
          const ED = (0, cD.N)(DD);
          return Cc.has(ED) || Cc.set(ED, Sc._fromUser(ED)), Cc.get(ED)
        }
        const jc = "__sak";
        class Vc {
          constructor(DD, ED) {
            this.storageRetriever = DD, this.type = ED
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(jc, "1"), this.storage.removeItem(jc), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (DD) {
              return Promise.resolve(!1)
            }
          }
          _set(DD, ED) {
            return this.storage.setItem(DD, JSON.stringify(ED)), Promise.resolve()
          }
          _get(DD) {
            const ED = this.storage.getItem(DD);
            return Promise.resolve(ED ? JSON.parse(ED) : null)
          }
          _remove(DD) {
            return this.storage.removeItem(DD), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class ec extends Vc {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (DD, ED) => this.onStorageEvent(DD, ED), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const DD = (0, cD.Q)();
              return yE(DD) || eE(DD)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (DD) {
                return !1
              }
            }(), this.fallbackToPolling = bE(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(DD) {
            for (const ED of Object.keys(this.listeners)) {
              const aD = this.storage.getItem(ED),
                cD = this.localCache[ED];
              aD !== cD && DD(ED, cD, aD)
            }
          }
          onStorageEvent(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!DD.key) return void this.forAllChangedKeys(((DD, ED, aD) => {
              this.notifyListeners(DD, aD)
            }));
            const aD = DD.key;
            if (ED ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const cD = this.storage.getItem(aD);
              if (DD.newValue !== cD) null !== DD.newValue ? this.storage.setItem(aD, DD.newValue) : this.storage.removeItem(aD);
              else if (this.localCache[aD] === DD.newValue && !ED) return
            }
            const mD = () => {
                const DD = this.storage.getItem(aD);
                (ED || this.localCache[aD] !== DD) && this.notifyListeners(aD, DD)
              },
              kD = this.storage.getItem(aD);
            (0, cD.$)() && 10 === document.documentMode && kD !== DD.newValue && DD.newValue !== DD.oldValue ? setTimeout(mD, 10) : mD()
          }
          notifyListeners(DD, ED) {
            this.localCache[DD] = ED;
            const aD = this.listeners[DD];
            if (aD)
              for (const cD of Array.from(aD)) cD(ED ? JSON.parse(ED) : ED)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((DD, ED, aD) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: DD,
                  oldValue: ED,
                  newValue: aD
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
          _addListener(DD, ED) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[DD] || (this.listeners[DD] = new Set, this.localCache[DD] = this.storage.getItem(DD)), this.listeners[DD].add(ED)
          }
          _removeListener(DD, ED) {
            this.listeners[DD] && (this.listeners[DD].delete(ED), 0 === this.listeners[DD].size && delete this.listeners[DD]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(DD, ED) {
            await super._set(DD, ED), this.localCache[DD] = JSON.stringify(ED)
          }
          async _get(DD) {
            const ED = await super._get(DD);
            return this.localCache[DD] = JSON.stringify(ED), ED
          }
          async _remove(DD) {
            await super._remove(DD), delete this.localCache[DD]
          }
        }
        ec.type = "LOCAL";
        const bc = ec;
        class Wc extends Vc {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(DD, ED) {}
          _removeListener(DD, ED) {}
        }
        Wc.type = "SESSION";
        const wc = Wc;
        class Mc {
          constructor(DD) {
            this.eventTarget = DD, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(DD) {
            const ED = this.receivers.find((ED => ED.isListeningto(DD)));
            if (ED) return ED;
            const aD = new Mc(DD);
            return this.receivers.push(aD), aD
          }
          isListeningto(DD) {
            return this.eventTarget === DD
          }
          async handleEvent(DD) {
            const ED = DD,
              {
                eventId: aD,
                eventType: cD,
                data: mD
              } = ED.data,
              kD = this.handlersMap[cD];
            if (!(null === kD || void 0 === kD ? void 0 : kD.size)) return;
            ED.ports[0].postMessage({
              status: "ack",
              eventId: aD,
              eventType: cD
            });
            const TD = Array.from(kD).map((async DD => DD(ED.origin, mD))),
              vD = await
            function(DD) {
              return Promise.all(DD.map((async DD => {
                try {
                  return {
                    fulfilled: !0,
                    value: await DD
                  }
                } catch (ED) {
                  return {
                    fulfilled: !1,
                    reason: ED
                  }
                }
              })))
            }(TD);
            ED.ports[0].postMessage({
              status: "done",
              eventId: aD,
              eventType: cD,
              response: vD
            })
          }
          _subscribe(DD, ED) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[DD] || (this.handlersMap[DD] = new Set), this.handlersMap[DD].add(ED)
          }
          _unsubscribe(DD, ED) {
            this.handlersMap[DD] && ED && this.handlersMap[DD].delete(ED), ED && 0 !== this.handlersMap[DD].size || delete this.handlersMap[DD], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Ac() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            aD = "";
          for (let cD = 0; cD < ED; cD++) aD += Math.floor(10 * Math.random());
          return DD + aD
        }
        Mc.receivers = [];
        class Pc {
          constructor(DD) {
            this.target = DD, this.handlers = new Set
          }
          removeMessageHandler(DD) {
            DD.messageChannel && (DD.messageChannel.port1.removeEventListener("message", DD.iy), DD.messageChannel.port1.close()), this.handlers.delete(DD)
          }
          async _send(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const cD = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!cD) throw new Error("connection_unavailable");
            let mD, kD;
            return new Promise(((TD, vD) => {
              const nD = Ac("", 20);
              cD.port1.start();
              const sD = setTimeout((() => {
                vD(new Error("unsupported_event"))
              }), aD);
              kD = {
                messageChannel: cD,
                iy(DD) {
                  const ED = DD;
                  if (ED.data.eventId === nD) switch (ED.data.status) {
                    case "ack":
                      clearTimeout(sD), mD = setTimeout((() => {
                        vD(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(mD), TD(ED.data.response);
                      break;
                    default:
                      clearTimeout(sD), clearTimeout(mD), vD(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(kD), cD.port1.addEventListener("message", kD.iy), this.target.postMessage({
                eventType: DD,
                eventId: nD,
                data: ED
              }, [cD.port2])
            })).finally((() => {
              kD && this.removeMessageHandler(kD)
            }))
          }
        }

        function Nc() {
          return window
        }

        function Gc() {
          return "undefined" !== typeof Nc().WorkerGlobalScope && "function" === typeof Nc().importScripts
        }
        const tc = "firebaseLocalStorageDb",
          Kc = "firebaseLocalStorage",
          Hc = "fbase_key";
        class Qc {
          constructor(DD) {
            this.request = DD
          }
          toPromise() {
            return new Promise(((DD, ED) => {
              this.request.addEventListener("success", (() => {
                DD(this.request.result)
              })), this.request.addEventListener("error", (() => {
                ED(this.request.error)
              }))
            }))
          }
        }

        function rc(DD, ED) {
          return DD.transaction([Kc], ED ? "readwrite" : "readonly").objectStore(Kc)
        }

        function qc() {
          const DD = indexedDB.open(tc, 1);
          return new Promise(((ED, aD) => {
            DD.addEventListener("error", (() => {
              aD(DD.error)
            })), DD.addEventListener("upgradeneeded", (() => {
              const ED = DD.result;
              try {
                ED.createObjectStore(Kc, {
                  keyPath: Hc
                })
              } catch (cD) {
                aD(cD)
              }
            })), DD.addEventListener("success", (async () => {
              const aD = DD.result;
              aD.objectStoreNames.contains(Kc) ? ED(aD) : (aD.close(), await
                function() {
                  const DD = indexedDB.deleteDatabase(tc);
                  return new Qc(DD).toPromise()
                }(), ED(await qc()))
            }))
          }))
        }
        async function Bc(DD, ED, aD) {
          const cD = rc(DD, !0).put({
            [Hc]: ED,
            value: aD
          });
          return new Qc(cD).toPromise()
        }

        function Jc(DD, ED) {
          const aD = rc(DD, !0).delete(ED);
          return new Qc(aD).toPromise()
        }
        class Rc {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await qc()), this.db
          }
          async _withRetries(DD) {
            let ED = 0;
            for (;;) try {
              const ED = await this._openDb();
              return await DD(ED)
            } catch (aD) {
              if (ED++ > 3) throw aD;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Gc() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Mc._getInstance(Gc() ? self : null), this.receiver._subscribe("keyChanged", (async (DD, ED) => ({
              keyProcessed: (await this._poll()).includes(ED.key)
            }))), this.receiver._subscribe("ping", (async (DD, ED) => ["keyChanged"]))
          }
          async initializeSender() {
            var DD, ED;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (DD) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Pc(this.activeServiceWorker);
            const aD = await this.sender._send("ping", {}, 800);
            aD && (null === (DD = aD[0]) || void 0 === DD ? void 0 : DD.fulfilled) && (null === (ED = aD[0]) || void 0 === ED ? void 0 : ED.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(DD) {
            if (this.sender && this.activeServiceWorker && function() {
                var DD;
                return (null === (DD = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === DD ? void 0 : DD.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: DD
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (ED) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const DD = await qc();
              return await Bc(DD, jc, "1"), await Jc(DD, jc), !0
            } catch (DD) {}
            return !1
          }
          async _withPendingWrite(DD) {
            this.pendingWrites++;
            try {
              await DD()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(DD, ED) {
            return this._withPendingWrite((async () => (await this._withRetries((aD => Bc(aD, DD, ED))), this.localCache[DD] = ED, this.notifyServiceWorker(DD))))
          }
          async _get(DD) {
            const ED = await this._withRetries((ED => async function(DD, ED) {
              const aD = rc(DD, !1).get(ED),
                cD = await new Qc(aD).toPromise();
              return void 0 === cD ? null : cD.value
            }(ED, DD)));
            return this.localCache[DD] = ED, ED
          }
          async _remove(DD) {
            return this._withPendingWrite((async () => (await this._withRetries((ED => Jc(ED, DD))), delete this.localCache[DD], this.notifyServiceWorker(DD))))
          }
          async _poll() {
            const DD = await this._withRetries((DD => {
              const ED = rc(DD, !1).getAll();
              return new Qc(ED).toPromise()
            }));
            if (!DD) return [];
            if (0 !== this.pendingWrites) return [];
            const ED = [],
              aD = new Set;
            for (const {
                fbase_key: cD,
                value: mD
              }
              of DD) aD.add(cD), JSON.stringify(this.localCache[cD]) !== JSON.stringify(mD) && (this.notifyListeners(cD, mD), ED.push(cD));
            for (const cD of Object.keys(this.localCache)) this.localCache[cD] && !aD.has(cD) && (this.notifyListeners(cD, null), ED.push(cD));
            return ED
          }
          notifyListeners(DD, ED) {
            this.localCache[DD] = ED;
            const aD = this.listeners[DD];
            if (aD)
              for (const cD of Array.from(aD)) cD(ED)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(DD, ED) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[DD] || (this.listeners[DD] = new Set, this._get(DD)), this.listeners[DD].add(ED)
          }
          _removeListener(DD, ED) {
            this.listeners[DD] && (this.listeners[DD].delete(ED), 0 === this.listeners[DD].size && delete this.listeners[DD]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Rc.type = "LOCAL";
        const Xc = Rc;
        const oc = 1e12;
        class Lc {
          constructor(DD) {
            this.auth = DD, this.counter = oc, this._widgets = new Map
          }
          render(DD, ED) {
            const aD = this.counter;
            return this._widgets.set(aD, new xc(DD, this.auth.name, ED || {})), this.counter++, aD
          }
          reset(DD) {
            var ED;
            const aD = DD || oc;
            null === (ED = this._widgets.get(aD)) || void 0 === ED || ED.delete(), this._widgets.delete(aD)
          }
          getResponse(DD) {
            var ED;
            const aD = DD || oc;
            return (null === (ED = this._widgets.get(aD)) || void 0 === ED ? void 0 : ED.getResponse()) || ""
          }
          async execute(DD) {
            var ED;
            const aD = DD || oc;
            return null === (ED = this._widgets.get(aD)) || void 0 === ED || ED.execute(), ""
          }
        }
        class xc {
          constructor(DD, ED, aD) {
            this.params = aD, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const cD = "string" === typeof DD ? document.getElementById(DD) : DD;
            ND(cD, "argument-error", {
              appName: ED
            }), this.container = cD, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(DD) {
                const ED = [],
                  aD = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let cD = 0; cD < DD; cD++) ED.push(aD.charAt(Math.floor(Math.random() * aD.length)));
                return ED.join("")
              }(50);
              const {
                callback: DD,
                "expired-callback": ED
              } = this.params;
              if (DD) try {
                DD(this.responseToken)
              } catch (aD) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, ED) try {
                  ED()
                } catch (aD) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const ic = GE("rcb"),
          zc = new rD(3e4, 6e4);
        class fc {
          constructor() {
            var DD;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (DD = Nc().grecaptcha) || void 0 === DD ? void 0 : DD.render)
          }
          load(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return ND(function(DD) {
              return DD.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(DD)
            }(ED), DD, "argument-error"), this.shouldResolveImmediately(ED) && ME(Nc().grecaptcha) ? Promise.resolve(Nc().grecaptcha) : new Promise(((aD, mD) => {
              const kD = Nc().setTimeout((() => {
                mD(wD(DD, "network-request-failed"))
              }), zc.get());
              Nc()[ic] = () => {
                Nc().clearTimeout(kD), delete Nc()[ic];
                const cD = Nc().grecaptcha;
                if (!cD || !ME(cD)) return void mD(wD(DD, "internal-error"));
                const TD = cD.render;
                cD.render = (DD, ED) => {
                  const aD = TD(DD, ED);
                  return this.counter++, aD
                }, this.hostLanguage = ED, aD(cD)
              };
              NE(`https://www.google.com/recaptcha/api.js??${(0,cD.qb)({onload:ic,render:"explicit",hl:ED})}`).catch((() => {
                clearTimeout(kD), mD(wD(DD, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(DD) {
            var ED;
            return !!(null === (ED = Nc().grecaptcha) || void 0 === ED ? void 0 : ED.render) && (DD === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class lc {
          async load(DD) {
            return new Lc(DD)
          }
          clearedOneInstance() {}
        }
        const hc = "recaptcha",
          Yc = {
            theme: "light",
            type: "image"
          };
        class Uc {
          constructor(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Yc),
              aD = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = ED, this.type = hc, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = rE(aD), this.isInvisible = "invisible" === this.parameters.size, ND("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const cD = "string" === typeof DD ? document.getElementById(DD) : DD;
            ND(cD, this.auth, "argument-error"), this.container = cD, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new lc : new fc, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const DD = await this.render(),
              ED = this.getAssertedRecaptcha(),
              aD = ED.getResponse(DD);
            return aD || new Promise((aD => {
              const cD = DD => {
                DD && (this.tokenChangeListeners.delete(cD), aD(DD))
              };
              this.tokenChangeListeners.add(cD), this.isInvisible && ED.execute(DD)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (DD) {
              return Promise.reject(DD)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((DD => {
              throw this.renderPromise = null, DD
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((DD => {
              this.container.removeChild(DD)
            }))
          }
          validateStartingState() {
            ND(!this.parameters.sitekey, this.auth, "argument-error"), ND(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), ND("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(DD) {
            return ED => {
              if (this.tokenChangeListeners.forEach((DD => DD(ED))), "function" === typeof DD) DD(ED);
              else if ("string" === typeof DD) {
                const aD = Nc()[DD];
                "function" === typeof aD && aD(ED)
              }
            }
          }
          assertNotDestroyed() {
            ND(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let DD = this.container;
              if (!this.isInvisible) {
                const ED = document.createElement("div");
                DD.appendChild(ED), DD = ED
              }
              this.widgetId = this.getAssertedRecaptcha().render(DD, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            ND(HD() && !Gc(), this.auth, "internal-error"), await
            function() {
              let DD = null;
              return new Promise((ED => {
                "complete" !== document.readyState ? (DD = () => ED(), window.addEventListener("load", DD)) : ED()
              })).catch((ED => {
                throw DD && window.removeEventListener("load", DD), ED
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const DD = await async function(DD) {
              return (await oD(DD, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            ND(DD, this.auth, "internal-error"), this.parameters.sitekey = DD
          }
          getAssertedRecaptcha() {
            return ND(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class pc {
          constructor(DD, ED) {
            this.verificationId = DD, this.onConfirmation = ED
          }
          confirm(DD) {
            const ED = gE._fromVerification(this.verificationId, DD);
            return this.onConfirmation(ED)
          }
        }
        async function gc(DD, ED, aD) {
          const mD = rE(DD),
            kD = await dc(mD, ED, (0, cD.N)(aD));
          return new pc(kD, (DD => wa(mD, DD)))
        }
        async function Zc(DD, ED, aD) {
          const mD = (0, cD.N)(DD);
          await ea(!1, mD, "phone");
          const kD = await dc(mD.auth, ED, (0, cD.N)(aD));
          return new pc(kD, (DD => Ma(mD, DD)))
        }
        async function Oc(DD, ED, aD) {
          const mD = (0, cD.N)(DD),
            kD = await dc(mD.auth, ED, (0, cD.N)(aD));
          return new pc(kD, (DD => Aa(mD, DD)))
        }
        async function dc(DD, ED, aD) {
          var cD;
          const mD = await aD.verify();
          try {
            let kD;
            if (ND("string" === typeof mD, DD, "argument-error"), ND(aD.type === hc, DD, "argument-error"), kD = "string" === typeof ED ? {
                phoneNumber: ED
              } : ED, "session" in kD) {
              const ED = kD.session;
              if ("phoneNumber" in kD) {
                ND("enroll" === ED.type, DD, "internal-error");
                const aD = await
                function(DD, ED) {
                  return oD(DD, "POST", "/v2/accounts/mfaEnrollment:start", XD(DD, ED))
                }(DD, {
                  idToken: ED.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: kD.phoneNumber,
                    recaptchaToken: mD
                  }
                });
                return aD.phoneSessionInfo.sessionInfo
              } {
                ND("signin" === ED.type, DD, "internal-error");
                const aD = (null === (cD = kD.multiFactorHint) || void 0 === cD ? void 0 : cD.uid) || kD.multiFactorUid;
                ND(aD, DD, "missing-multi-factor-info");
                const TD = await
                function(DD, ED) {
                  return oD(DD, "POST", "/v2/accounts/mfaSignIn:start", XD(DD, ED))
                }(DD, {
                  mfaPendingCredential: ED.credential,
                  mfaEnrollmentId: aD,
                  phoneSignInInfo: {
                    recaptchaToken: mD
                  }
                });
                return TD.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: ED
              } = await async function(DD, ED) {
                return oD(DD, "POST", "/v1/accounts:sendVerificationCode", XD(DD, ED))
              }(DD, {
                phoneNumber: kD.phoneNumber,
                recaptchaToken: mD
              });
              return ED
            }
          } finally {
            aD._reset()
          }
        }
        async function Dm(DD, ED) {
          await Va((0, cD.N)(DD), ED)
        }
        class Em {
          constructor(DD) {
            this.providerId = Em.PROVIDER_ID, this.auth = rE(DD)
          }
          verifyPhoneNumber(DD, ED) {
            return dc(this.auth, DD, (0, cD.N)(ED))
          }
          static credential(DD, ED) {
            return gE._fromVerification(DD, ED)
          }
          static credentialFromResult(DD) {
            const ED = DD;
            return Em.credentialFromTaggedObject(ED)
          }
          static credentialFromError(DD) {
            return Em.credentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromTaggedObject(DD) {
            let {
              _tokenResponse: ED
            } = DD;
            if (!ED) return null;
            const {
              phoneNumber: aD,
              temporaryProof: cD
            } = ED;
            return aD && cD ? gE._fromTokenResponse(aD, cD) : null
          }
        }

        function am(DD, ED) {
          return ED ? kE(ED) : (ND(DD._popupRedirectResolver, DD, "argument-error"), DD._popupRedirectResolver)
        }
        Em.PROVIDER_ID = "phone", Em.PHONE_SIGN_IN_METHOD = "phone";
        class cm extends oE {
          constructor(DD) {
            super("custom", "custom"), this.params = DD
          }
          _getIdTokenResponse(DD) {
            return YE(DD, this._buildIdpRequest())
          }
          _linkToIdToken(DD, ED) {
            return YE(DD, this._buildIdpRequest(ED))
          }
          _getReauthenticationResolver(DD) {
            return YE(DD, this._buildIdpRequest())
          }
          _buildIdpRequest(DD) {
            const ED = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return DD && (ED.idToken = DD), ED
          }
        }

        function mm(DD) {
          return Wa(DD.auth, new cm(DD), DD.bypassAuthState)
        }

        function km(DD) {
          const {
            auth: ED,
            user: aD
          } = DD;
          return ND(aD, ED, "internal-error"), ba(aD, new cm(DD), DD.bypassAuthState)
        }
        async function Tm(DD) {
          const {
            auth: ED,
            user: aD
          } = DD;
          return ND(aD, ED, "internal-error"), Va(aD, new cm(DD), DD.bypassAuthState)
        }
        class nm {
          constructor(DD, ED, aD, cD) {
            let mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = DD, this.resolver = aD, this.user = cD, this.bypassAuthState = mD, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(ED) ? ED : [ED]
          }
          execute() {
            return new Promise((async (DD, ED) => {
              this.pendingPromise = {
                resolve: DD,
                reject: ED
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (aD) {
                this.reject(aD)
              }
            }))
          }
          async onAuthEvent(DD) {
            const {
              urlResponse: ED,
              sessionId: aD,
              postBody: cD,
              tenantId: mD,
              error: kD,
              type: TD
            } = DD;
            if (kD) return void this.reject(kD);
            const vD = {
              auth: this.auth,
              requestUri: ED,
              sessionId: aD,
              tenantId: mD || void 0,
              postBody: cD || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(TD)(vD))
            } catch (nD) {
              this.reject(nD)
            }
          }
          onError(DD) {
            this.reject(DD)
          }
          getIdpTask(DD) {
            switch (DD) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return mm;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Tm;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return km;
              default:
                WD(this.auth, "internal-error")
            }
          }
          resolve(DD) {
            tD(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(DD), this.unregisterAndCleanUp()
          }
          reject(DD) {
            tD(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(DD), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const sm = new rD(2e3, 1e4);
        async function Im(DD, ED, aD) {
          const cD = rE(DD);
          AD(DD, ED, Da);
          const mD = am(cD, aD);
          return new Sm(cD, "signInViaPopup", ED, mD).executeNotNull()
        }
        async function um(DD, ED, aD) {
          const mD = (0, cD.N)(DD);
          AD(mD.auth, ED, Da);
          const kD = am(mD.auth, aD);
          return new Sm(mD.auth, "reauthViaPopup", ED, kD, mD).executeNotNull()
        }
        async function ym(DD, ED, aD) {
          const mD = (0, cD.N)(DD);
          AD(mD.auth, ED, Da);
          const kD = am(mD.auth, aD);
          return new Sm(mD.auth, "linkViaPopup", ED, kD, mD).executeNotNull()
        }
        class Sm extends nm {
          constructor(DD, ED, aD, cD, mD) {
            super(DD, ED, cD, mD), this.provider = aD, this.authWindow = null, this.pollId = null, Sm.currentPopupAction && Sm.currentPopupAction.cancel(), Sm.currentPopupAction = this
          }
          async executeNotNull() {
            const DD = await this.execute();
            return ND(DD, this.auth, "internal-error"), DD
          }
          async onExecution() {
            tD(1 === this.filter.length, "Popup operations only handle one event");
            const DD = Ac();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], DD), this.authWindow.associatedEvent = DD, this.resolver._originValidation(this.auth).catch((DD => {
              this.reject(DD)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (DD => {
              DD || this.reject(wD(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var DD;
            return (null === (DD = this.authWindow) || void 0 === DD ? void 0 : DD.associatedEvent) || null
          }
          cancel() {
            this.reject(wD(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Sm.currentPopupAction = null
          }
          pollUserCancellation() {
            const DD = () => {
              var ED, aD;
              (null === (aD = null === (ED = this.authWindow) || void 0 === ED ? void 0 : ED.window) || void 0 === aD ? void 0 : aD.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(wD(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(DD, sm.get())
            };
            DD()
          }
        }
        Sm.currentPopupAction = null;
        const Cm = "pendingRedirect",
          Fm = new Map;
        class jm extends nm {
          constructor(DD, ED) {
            super(DD, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], ED, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let DD = Fm.get(this.auth._key());
            if (!DD) {
              try {
                const ED = await async function(DD, ED) {
                  const aD = Wm(ED),
                    cD = bm(DD);
                  if (!await cD._isAvailable()) return !1;
                  const mD = "true" === await cD._get(aD);
                  return await cD._remove(aD), mD
                }(this.resolver, this.auth) ? await super.execute() : null;
                DD = () => Promise.resolve(ED)
              } catch (ED) {
                DD = () => Promise.reject(ED)
              }
              Fm.set(this.auth._key(), DD)
            }
            return this.bypassAuthState || Fm.set(this.auth._key(), (() => Promise.resolve(null))), DD()
          }
          async onAuthEvent(DD) {
            if ("signInViaRedirect" === DD.type) return super.onAuthEvent(DD);
            if ("unknown" !== DD.type) {
              if (DD.eventId) {
                const ED = await this.auth._redirectUserForId(DD.eventId);
                if (ED) return this.user = ED, super.onAuthEvent(DD);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Vm(DD, ED) {
          return bm(DD)._set(Wm(ED), "true")
        }

        function em(DD, ED) {
          Fm.set(DD._key(), ED)
        }

        function bm(DD) {
          return kE(DD._redirectPersistence)
        }

        function Wm(DD) {
          return nE(Cm, DD.config.apiKey, DD.name)
        }

        function wm(DD, ED, aD) {
          return async function(DD, ED, aD) {
            const cD = rE(DD);
            AD(DD, ED, Da), await cD._initializationPromise;
            const mD = am(cD, aD);
            return await Vm(mD, cD), mD._openRedirect(cD, ED, "signInViaRedirect")
          }(DD, ED, aD)
        }

        function Mm(DD, ED, aD) {
          return async function(DD, ED, aD) {
            const mD = (0, cD.N)(DD);
            AD(mD.auth, ED, Da), await mD.auth._initializationPromise;
            const kD = am(mD.auth, aD);
            await Vm(kD, mD.auth);
            const TD = await Gm(mD);
            return kD._openRedirect(mD.auth, ED, "reauthViaRedirect", TD)
          }(DD, ED, aD)
        }

        function Am(DD, ED, aD) {
          return async function(DD, ED, aD) {
            const mD = (0, cD.N)(DD);
            AD(mD.auth, ED, Da), await mD.auth._initializationPromise;
            const kD = am(mD.auth, aD);
            await ea(!1, mD, ED.providerId), await Vm(kD, mD.auth);
            const TD = await Gm(mD);
            return kD._openRedirect(mD.auth, ED, "linkViaRedirect", TD)
          }(DD, ED, aD)
        }
        async function Pm(DD, ED) {
          return await rE(DD)._initializationPromise, Nm(DD, ED, !1)
        }
        async function Nm(DD, ED) {
          let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const cD = rE(DD),
            mD = am(cD, ED),
            kD = new jm(cD, mD, aD),
            TD = await kD.execute();
          return TD && !aD && (delete TD.user._redirectEventId, await cD._persistUserIfCurrent(TD.user), await cD._setRedirectUser(null, ED)), TD
        }
        async function Gm(DD) {
          const ED = Ac(`${DD.uid}:::`);
          return DD._redirectEventId = ED, await DD.auth._setRedirectUser(DD), await DD.auth._persistUserIfCurrent(DD), ED
        }
        class tm {
          constructor(DD) {
            this.auth = DD, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(DD) {
            this.consumers.add(DD), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, DD) && (this.sendToConsumer(this.queuedRedirectEvent, DD), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(DD) {
            this.consumers.delete(DD)
          }
          onEvent(DD) {
            if (this.hasEventBeenHandled(DD)) return !1;
            let ED = !1;
            return this.consumers.forEach((aD => {
              this.isEventForConsumer(DD, aD) && (ED = !0, this.sendToConsumer(DD, aD), this.saveEventToCache(DD))
            })), this.hasHandledPotentialRedirect || ! function(DD) {
              switch (DD.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Hm(DD);
                default:
                  return !1
              }
            }(DD) || (this.hasHandledPotentialRedirect = !0, ED || (this.queuedRedirectEvent = DD, ED = !0)), ED
          }
          sendToConsumer(DD, ED) {
            var aD;
            if (DD.error && !Hm(DD)) {
              const cD = (null === (aD = DD.error.code) || void 0 === aD ? void 0 : aD.split("auth/")[1]) || "internal-error";
              ED.onError(wD(this.auth, cD))
            } else ED.onAuthEvent(DD)
          }
          isEventForConsumer(DD, ED) {
            const aD = null === ED.eventId || !!DD.eventId && DD.eventId === ED.eventId;
            return ED.filter.includes(DD.type) && aD
          }
          hasEventBeenHandled(DD) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Km(DD))
          }
          saveEventToCache(DD) {
            this.cachedEventUids.add(Km(DD)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Km(DD) {
          return [DD.type, DD.eventId, DD.sessionId, DD.tenantId].filter((DD => DD)).join("-")
        }

        function Hm(DD) {
          let {
            type: ED,
            error: aD
          } = DD;
          return "unknown" === ED && "auth/no-auth-event" === (null === aD || void 0 === aD ? void 0 : aD.code)
        }
        const Qm = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          rm = /^https?/;
        async function qm(DD) {
          if (DD.config.emulator) return;
          const {
            authorizedDomains: ED
          } = await async function(DD) {
            return oD(DD, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(DD);
          for (const cD of ED) try {
            if (Bm(cD)) return
          } catch (aD) {}
          WD(DD, "unauthorized-domain")
        }

        function Bm(DD) {
          const ED = KD(),
            {
              protocol: aD,
              hostname: cD
            } = new URL(ED);
          if (DD.startsWith("chrome-extension://")) {
            const mD = new URL(DD);
            return "" === mD.hostname && "" === cD ? "chrome-extension:" === aD && DD.replace("chrome-extension://", "") === ED.replace("chrome-extension://", "") : "chrome-extension:" === aD && mD.hostname === cD
          }
          if (!rm.test(aD)) return !1;
          if (Qm.test(DD)) return cD === DD;
          const mD = DD.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + mD + "|" + mD + ")$", "i").test(cD)
        }
        const Jm = new rD(3e4, 6e4);

        function Rm() {
          const DD = Nc().___jsl;
          if (null === DD || void 0 === DD ? void 0 : DD.H)
            for (const ED of Object.keys(DD.H))
              if (DD.H[ED].r = DD.H[ED].r || [], DD.H[ED].L = DD.H[ED].L || [], DD.H[ED].r = [...DD.H[ED].L], DD.CP)
                for (let aD = 0; aD < DD.CP.length; aD++) DD.CP[aD] = null
        }
        let Xm = null;

        function om(DD) {
          return Xm = Xm || function(DD) {
            return new Promise(((ED, aD) => {
              var cD, mD, kD;

              function TD() {
                Rm(), gapi.load("gapi.iframes", {
                  callback: () => {
                    ED(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Rm(), aD(wD(DD, "network-request-failed"))
                  },
                  timeout: Jm.get()
                })
              }
              if (null === (mD = null === (cD = Nc().gapi) || void 0 === cD ? void 0 : cD.iframes) || void 0 === mD ? void 0 : mD.Iframe) ED(gapi.iframes.getContext());
              else {
                if (!(null === (kD = Nc().gapi) || void 0 === kD ? void 0 : kD.load)) {
                  const ED = GE("iframefcb");
                  return Nc()[ED] = () => {
                    gapi.load ? TD() : aD(wD(DD, "network-request-failed"))
                  }, NE(`https://apis.google.com/js/api.js?onload=${ED}`).catch((DD => aD(DD)))
                }
                TD()
              }
            })).catch((DD => {
              throw Xm = null, DD
            }))
          }(DD), Xm
        }
        const Lm = new rD(5e3, 15e3),
          xm = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          im = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function zm(DD) {
          const ED = DD.config;
          ND(ED.authDomain, DD, "auth-domain-config-required");
          const aD = ED.emulator ? qD(ED, "emulator/auth/iframe") : `https://${DD.config.authDomain}/__/auth/iframe`,
            kD = {
              apiKey: ED.apiKey,
              appName: DD.name,
              v: mD.g
            },
            TD = im.get(DD.config.apiHost);
          TD && (kD.eid = TD);
          const vD = DD._getFrameworks();
          return vD.length && (kD.fw = vD.join(",")), `${aD}?${(0,cD.qb)(kD).slice(1)}`
        }
        const fm = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class lm {
          constructor(DD) {
            this.window = DD, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (DD) {}
          }
        }

        function hm(DD, ED, aD) {
          let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const TD = Math.max((window.screen.availHeight - kD) / 2, 0).toString(),
            vD = Math.max((window.screen.availWidth - mD) / 2, 0).toString();
          let nD = "";
          const sD = Object.assign(Object.assign({}, fm), {
              width: mD.toString(),
              height: kD.toString(),
              top: TD,
              left: vD
            }),
            ID = (0, cD.Q)().toLowerCase();
          aD && (nD = SE(ID) ? "_blank" : aD), uE(ID) && (ED = ED || "http://localhost", sD.scrollbars = "yes");
          const uD = Object.entries(sD).reduce(((DD, ED) => {
            let [aD, cD] = ED;
            return `${DD}${aD}=${cD},`
          }), "");
          if (function() {
              var DD;
              return eE(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.Q)()) && !!(null === (DD = window.navigator) || void 0 === DD ? void 0 : DD.standalone)
            }(ID) && "_self" !== nD) return function(DD, ED) {
            const aD = document.createElement("a");
            aD.href = DD, aD.target = ED;
            const cD = document.createEvent("MouseEvent");
            cD.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), aD.dispatchEvent(cD)
          }(ED || "", nD), new lm(null);
          const yD = window.open(ED || "", nD, uD);
          ND(yD, DD, "popup-blocked");
          try {
            yD.focus()
          } catch (SD) {}
          return new lm(yD)
        }
        const Ym = "__/auth/handler",
          Um = "emulator/auth/handler",
          pm = encodeURIComponent("fac");
        async function gm(DD, ED, aD, kD, TD, vD) {
            ND(DD.config.authDomain, DD, "auth-domain-config-required"), ND(DD.config.apiKey, DD, "invalid-api-key");
            const nD = {
              apiKey: DD.config.apiKey,
              appName: DD.name,
              authType: aD,
              redirectUrl: kD,
              v: mD.g,
              eventId: TD
            };
            if (ED instanceof Da) {
              ED.setDefaultLanguage(DD.languageCode), nD.providerId = ED.providerId || "", (0, cD.X)(ED.getCustomParameters()) || (nD.customParameters = JSON.stringify(ED.getCustomParameters()));
              for (const [DD, ED] of Object.entries(vD || {})) nD[DD] = ED
            }
            if (ED instanceof Ea) {
              const DD = ED.getScopes().filter((DD => "" !== DD));
              DD.length > 0 && (nD.scopes = DD.join(","))
            }
            DD.tenantId && (nD.tid = DD.tenantId);
            const sD = nD;
            for (const cD of Object.keys(sD)) void 0 === sD[cD] && delete sD[cD];
            const ID = await DD._getAppCheckToken(),
              uD = ID ? `#${pm}=${encodeURIComponent(ID)}` : "";
            return `${function(DD){let{config:ED}=DD;if(!ED.emulator)return`
            https: //${ED.authDomain}/${Ym}`;return qD(ED,Um)}(DD)}?${(0,cD.qb)(sD).slice(1)}${uD}`}const Zm="webStorageSupport";const Om=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=wc,this._completeRedirectFn=Nm,this._overrideRedirectResult=em}async _openPopup(DD,ED,aD,cD){var mD;tD(null===(mD=this.eventManagers[DD._key()])||void 0===mD?void 0:mD.manager,"_initialize() not called before _openPopup()");return hm(DD,await gm(DD,ED,aD,KD(),cD),Ac())}async _openRedirect(DD,ED,aD,cD){await this._originValidation(DD);return function(DD){Nc().location.href=DD}(await gm(DD,ED,aD,KD(),cD)),new Promise((()=>{}))}_initialize(DD){const ED=DD._key();if(this.eventManagers[ED]){const{manager:DD,promise:aD}=this.eventManagers[ED];return DD?Promise.resolve(DD):(tD(aD,"If manager is not set, promise should be"),aD)}const aD=this.initAndGetManager(DD);return this.eventManagers[ED]={promise:aD},aD.catch((()=>{delete this.eventManagers[ED]})),aD}async initAndGetManager(DD){const ED=await async function(DD){const ED=await om(DD),aD=Nc().gapi;return ND(aD,DD,"internal-error"),ED.open({where:document.body,url:zm(DD),messageHandlersFilter:aD.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:xm,dontclear:!0},(ED=>new Promise((async(aD,cD)=>{await ED.restyle({setHideOnLeave:!1});const mD=wD(DD,"network-request-failed"),kD=Nc().setTimeout((()=>{cD(mD)}),Lm.get());function TD(){Nc().clearTimeout(kD),aD(ED)}ED.ping(TD).then(TD,(()=>{cD(mD)}))}))))}(DD),aD=new tm(DD);return ED.register("authEvent",(ED=>{ND(null===ED||void 0===ED?void 0:ED.authEvent,DD,"invalid-auth-event");return{status:aD.onEvent(ED.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[DD._key()]={manager:aD},this.iframes[DD._key()]=ED,aD}_isIframeWebStorageSupported(DD,ED){this.iframes[DD._key()].send(Zm,{type:Zm},(aD=>{var cD;const mD=null===(cD=null===aD||void 0===aD?void 0:aD[0])||void 0===cD?void 0:cD[Zm];void 0!==mD&&ED(!!mD),WD(DD,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(DD){const ED=DD._key();return this.originValidationPromises[ED]||(this.originValidationPromises[ED]=qm(DD)),this.originValidationPromises[ED]}get _shouldInitProactively(){return bE()||yE()||eE()}};class dm{constructor(DD){this.factorId=DD}_process(DD,ED,aD){switch(ED.type){case"enroll":return this._finalizeEnroll(DD,ED.credential,aD);case"signin":return this._finalizeSignIn(DD,ED.credential);default:return GD("unexpected MultiFactorSessionType")}}}class Dk extends dm{constructor(DD){super("phone"),this.credential=DD}static _fromCredential(DD){return new Dk(DD)}_finalizeEnroll(DD,ED,aD){return function(DD,ED){return oD(DD,"POST","/v2/accounts/mfaEnrollment:finalize",XD(DD,ED))}(DD,{idToken:ED,displayName:aD,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(DD,ED){return function(DD,ED){return oD(DD,"POST","/v2/accounts/mfaSignIn:finalize",XD(DD,ED))}(DD,{mfaPendingCredential:ED,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Ek{constructor(){}static assertion(DD){return Dk._fromCredential(DD)}}Ek.FACTOR_ID="phone";class ak{static assertionForEnrollment(DD,ED){return ck._fromSecret(DD,ED)}static assertionForSignIn(DD,ED){return ck._fromEnrollmentId(DD,ED)}static async generateSecret(DD){const ED=DD;ND("undefined"!==typeof ED.auth,"internal-error");const aD=await(cD=ED.auth,mD={idToken:ED.credential,totpEnrollmentInfo:{}},oD(cD,"POST","/v2/accounts/mfaEnrollment:start",XD(cD,mD)));var cD,mD;return mk._fromStartTotpMfaEnrollmentResponse(aD,ED.auth)}}ak.FACTOR_ID="totp";class ck extends dm{constructor(DD,ED,aD){super("totp"),this.otp=DD,this.enrollmentId=ED,this.secret=aD}static _fromSecret(DD,ED){return new ck(ED,void 0,DD)}static _fromEnrollmentId(DD,ED){return new ck(ED,DD)}async _finalizeEnroll(DD,ED,aD){return ND("undefined"!==typeof this.secret,DD,"argument-error"),function(DD,ED){return oD(DD,"POST","/v2/accounts/mfaEnrollment:finalize",XD(DD,ED))}(DD,{idToken:ED,displayName:aD,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(DD,ED){ND(void 0!==this.enrollmentId&&void 0!==this.otp,DD,"argument-error");const aD={verificationCode:this.otp};return function(DD,ED){return oD(DD,"POST","/v2/accounts/mfaSignIn:finalize",XD(DD,ED))}(DD,{mfaPendingCredential:ED,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:aD})}}class mk{constructor(DD,ED,aD,cD,mD,kD,TD){this.sessionInfo=kD,this.auth=TD,this.secretKey=DD,this.hashingAlgorithm=ED,this.codeLength=aD,this.codeIntervalSeconds=cD,this.enrollmentCompletionDeadline=mD}static _fromStartTotpMfaEnrollmentResponse(DD,ED){return new mk(DD.totpSessionInfo.sharedSecretKey,DD.totpSessionInfo.hashingAlgorithm,DD.totpSessionInfo.verificationCodeLength,DD.totpSessionInfo.periodSec,new Date(DD.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),DD.totpSessionInfo.sessionInfo,ED)}_makeTotpVerificationInfo(DD){return{sessionInfo:this.sessionInfo,verificationCode:DD}}generateQrCodeUrl(DD,ED){var aD;let cD=!1;return(kk(DD)||kk(ED))&&(cD=!0),cD&&(kk(DD)&&(DD=(null===(aD=this.auth.currentUser)||void 0===aD?void 0:aD.email)||"unknownuser"),kk(ED)&&(ED=this.auth.name)),`otpauth://totp/${ED}:${DD}?secret=${this.secretKey}&issuer=${ED}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function kk(DD){return"undefined"===typeof DD||0===(null===DD||void 0===DD?void 0:DD.length)}var Tk="@firebase/auth",vk="0.23.2";class nk{constructor(DD){this.auth=DD,this.internalListeners=new Map}getUid(){var DD;return this.assertAuthConfigured(),(null===(DD=this.auth.currentUser)||void 0===DD?void 0:DD.uid)||null}async getToken(DD){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(DD)}}addAuthTokenListener(DD){if(this.assertAuthConfigured(),this.internalListeners.has(DD))return;const ED=this.auth.onIdTokenChanged((ED=>{DD((null===ED||void 0===ED?void 0:ED.stsTokenManager.accessToken)||null)}));this.internalListeners.set(DD,ED),this.updateProactiveRefresh()}removeAuthTokenListener(DD){this.assertAuthConfigured();const ED=this.internalListeners.get(DD);ED&&(this.internalListeners.delete(DD),ED(),this.updateProactiveRefresh())}assertAuthConfigured(){ND(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const sk=(0,cD.J)("authIdTokenMaxAge")||300;let Ik=null;const uk=DD=>async ED=>{const aD=ED&&await ED.getIdTokenResult(),cD=aD&&((new Date).getTime()-Date.parse(aD.issuedAtTime))/1e3;if(cD&&cD>sk)return;const mD=null===aD||void 0===aD?void 0:aD.token;Ik!==mD&&(Ik=mD,await fetch(DD,{method:mD?"POST":"DELETE",headers:mD?{Authorization:`Bearer ${mD}`}:{}}))};function yk(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,mD.N)();const ED=(0,mD.y)(DD,"auth");if(ED.isInitialized())return ED.getImmediate();const aD=BE(DD,{popupRedirectResolver:Om,persistence:[Xc,bc,wc]}),kD=(0,cD.J)("authTokenSyncURL");if(kD){const DD=uk(kD);mc(aD,DD,(()=>DD(aD.currentUser))),cc(aD,(ED=>DD(ED)))}const TD=(0,cD.I)("auth");return TD&&JE(aD,`http://${TD}`),aD}var Sk;Sk="Browser",(0,mD.B)(new vD.f("auth",((DD,ED)=>{let{options:aD}=ED;const cD=DD.getProvider("app").getImmediate(),mD=DD.getProvider("heartbeat"),kD=DD.getProvider("app-check-internal"),{apiKey:TD,authDomain:vD}=cD.options;ND(TD&&!TD.includes(":"),"invalid-api-key",{appName:cD.name});const nD={apiKey:TD,authDomain:vD,clientPlatform:Sk,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:WE(Sk)},sD=new QE(cD,mD,kD,nD);return function(DD,ED){const aD=(null===ED||void 0===ED?void 0:ED.persistence)||[],cD=(Array.isArray(aD)?aD:[aD]).map(kE);(null===ED||void 0===ED?void 0:ED.errorMap)&&DD._updateErrorMap(ED.errorMap),DD._initializeWithPersistence(cD,null===ED||void 0===ED?void 0:ED.popupRedirectResolver)}(sD,aD),sD}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((DD,ED,aD)=>{DD.getProvider("auth-internal").initialize()}))),(0,mD.B)(new vD.f("auth-internal",(DD=>(DD=>new nk(DD))(rE(DD.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,mD.X)(Tk,vk,function(DD){switch(DD){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Sk)),(0,mD.X)(Tk,vk,"esm2017")}};Object.freeze(modules);for(const DD in modules)Object.freeze(modules[DD]);
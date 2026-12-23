import { Eye, EyeOff } from "lucide-react";
import styles from "./Login.module.css";
import { useState, type SubmitEvent } from "react";
import "@fontsource/jetbrains-mono";
import { ArrowRight } from "lucide-react";
import { useAuth } from "../../features/auth/AuthenticationContext";
import * as z from "zod";
import FieldError from "../../components/FieldError/FieldError";
import { useNavigate } from "react-router-dom";
import { Copy } from "lucide-react";
import { CircleCheck } from "lucide-react";
import {
  loginSchema,
  type LoginPayload,
} from "../../features/auth/validation/loginSchema";
import { getErrorMessage } from "../../utils/utils";

const DEMO_EMAIL = "guest-admin@test.pt";
const DEMO_PASSWORD = "&fVmK7QpZe7WQTjSHKaj";

const INITIAL_IS_COPIED_STATE = {
  email_credential: false,
  password_credential: false,
};
type IsCopiedKeys = keyof typeof INITIAL_IS_COPIED_STATE;

export default function Login() {
  const navigate = useNavigate();

  const { loginUser } = useAuth();

  const [isVisible, setIsVisible] = useState(false);

  const [zodErrors, setZodErrors] =
    useState<z.core.$ZodErrorTree<LoginPayload> | null>(null);

  const [loginError, setLoginError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isCopied, setIsCopied] = useState(INITIAL_IS_COPIED_STATE);

  const handlePasswordVisibility = () => {
    setIsVisible((prevState) => !prevState);
  };

  const handleLogin = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoginError(null);
    const formData = new FormData(event.target);

    const { success, data, error } = loginSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!success) {
      setZodErrors(z.treeifyError(error));
      return;
    }

    setZodErrors(null);
    setIsSubmitting(true);

    try {
      const loginResult = await loginUser(data);

      if (loginResult.success) {
        navigate("/");
        return;
      }

      switch (loginResult.error) {
        case "invalid_credentials":
          setLoginError("Invalid credentials, please try again.");
          break;
        case "invalid_account":
          setLoginError("This account isn't valid.");
          break;
        case "inactive_account":
          setLoginError("This account is no longer active.");
          break;
        default:
          setLoginError("Login failed.");
          break;
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  async function writeClipboardText(text: string, key: IsCopiedKeys) {
    try {
      await navigator.clipboard.writeText(text);

      setIsCopied((prevState) => ({
        ...prevState,
        [key]: true,
      }));

      setTimeout(() => {
        setIsCopied((prevState) => ({
          ...prevState,
          [key]: false,
        }));
      }, 3000);
    } catch (error) {
      console.error(getErrorMessage(error));
    }
  }
  return (
    <div className={styles.container}>
      <img
        className={styles.logo}
        src="/logo/logo-light.svg"
        alt="The official logo for crafts-inventory"
      />
      <h1 className={styles.title}>crafts_inventory</h1>

      <form noValidate className={styles.form} onSubmit={handleLogin}>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" />
          <FieldError errors={zodErrors?.properties?.email?.errors} />
        </div>
        <div className={styles.field}>
          <label htmlFor="password">Password</label>
          <div className={styles.passwordBox}>
            <input
              type={isVisible ? "text" : "password"}
              id="password"
              name="password"
            />
            <button type="button" onClick={handlePasswordVisibility}>
              {isVisible ? <EyeOff /> : <Eye />}
            </button>
          </div>
          <FieldError errors={zodErrors?.properties?.password?.errors} />
        </div>
        {/* <p>Login error messages will go in here</p> */}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            "Logging in..."
          ) : (
            <>
              Login <ArrowRight />
            </>
          )}
        </button>
      </form>
      <p className={styles.loginError}>{loginError}</p>
      <div className={styles.demoBox}>
        <h2>Demo account (admin access)</h2>
        <ul>
          <li>
            <span className={styles.labelCredential}>Email: </span>
            <code>{DEMO_EMAIL}</code>
            {isCopied.email_credential ? (
              <span className={styles.iconWrapper}>
                <CircleCheck />
              </span>
            ) : (
              <button
                className={styles.credential_icon}
                aria-label="Copy email"
                onClick={() =>
                  writeClipboardText(DEMO_EMAIL, "email_credential")
                }
              >
                <Copy />
              </button>
            )}
          </li>
          <li>
            <span className={styles.labelCredential}>Password: </span>
            <code>{DEMO_PASSWORD}</code>
            {isCopied.password_credential ? (
              <span className={styles.iconWrapper}>
                <CircleCheck />
              </span>
            ) : (
              <button
                className={styles.credential_icon}
                aria-label="Copy password"
                onClick={() =>
                  writeClipboardText(DEMO_PASSWORD, "password_credential")
                }
              >
                <Copy />
              </button>
            )}
          </li>
        </ul>
        <p>Demo data and master data are limited.</p>
      </div>
    </div>
  );
}

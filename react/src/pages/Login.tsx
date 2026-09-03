import { BarDivider } from "../components/ui/BarDivider";
import { GithubIcon } from "../components/ui/GithubIcon";
import { GoogleIcon } from "../components/ui/GoogleIcon";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import "./Login.css";
export function Login() {
    useDocumentTitle("Login | FlowBase");
    return (
        <section className="login-page">
            <header className="login-page-header">
                <h2>Build. Track. Deliver.</h2>
                <p>Bring your projects and issues together in one workspace.</p>
            </header>
            <div className="top-container">
                <form className="signup-container">
                    <div className="signup-head">
                        <h2>Sign up now</h2>
                        <p>Create a free account</p>
                    </div>
                    <button type="button" className="gsignup">
                        <GoogleIcon />
                        Sign up with google
                    </button>
                    <BarDivider orientation="horizontal" />
                    <div className="signup-input">
                        <label htmlFor="name">Name</label>
                        <input type="text" name="signName" id="sign-name" />
                    </div>
                    <div className="signup-input">
                        <label htmlFor="signemail">Email</label>
                        <input type="text" name="signEmail" id="sign-email" />
                    </div>
                    <button className="gsignup signupButton">Signup</button>
                </form>
                <BarDivider orientation="vertical" />
                <div className="login-container">
                    <h2>Login</h2>
                    <form className="login">
                        <div className="input-section">
                            <label htmlFor="username">User Name</label>
                            <input
                                type="text"
                                id="username"
                                className="username-input"
                                name="username"
                            />
                        </div>
                        <div className="input-section">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                            />
                        </div>
                        <div className="checkbox-section">
                            <div className="save-check">
                                <input
                                    type="checkbox"
                                    name="savecheck"
                                    id="savecheck"
                                />
                                <label htmlFor="savecheck">Remember me</label>
                            </div>
                            <a href="">forgot password?</a>
                        </div>
                        <button className="login-btn addButton">Login</button>
                        <BarDivider orientation="horizontal" />
                    </form>
                    <div className="other-login-options">
                        <button className="google" type="button">
                            <GoogleIcon size="32" />
                            Login with Google
                        </button>
                        <button className="github" type="button">
                            <GithubIcon size="32" />
                            Login with Github
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

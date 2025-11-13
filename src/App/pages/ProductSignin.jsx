import { useEffect, useState } from "react";
import { auth, provider } from "../../firebase";
import { signInWithPopup, signOut, signInWithRedirect, getRedirectResult } from "firebase/auth";

import { googleProvider, microsoftProvider } from "../../microsoftFirebase";
import { useNavigate } from "react-router-dom";

export default function ProductSignin() {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [user, setUser] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        console.log('user', storedUser);
        if (storedUser) setUser(JSON.parse(storedUser));
    }, []);

    const handleGoogleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, provider);
            const userInfo = result.user;
            console.log("User Info:", userInfo);
            setUser(userInfo);
            localStorage.setItem("user", JSON.stringify(result.user));
        } catch (error) {
            console.error("Google Sign-In Error:", error);
        }
    };

    const handleMicrosoftLogin = async () => {
        try {
            const result = await signInWithPopup(auth, microsoftProvider);
            const credential = result.credential;
            const user = result.user;

            console.log("✅ Microsoft User:", user);
            localStorage.setItem("user", JSON.stringify(user));
            setUser(user);
        } catch (error) {
            console.error("❌ Microsoft Sign-In Error:", error);
            alert(error.message);
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
        setUser(null);
        localStorage.removeItem("user");

    };

    console.log('userrrrr', user)
    return (
        <div
            style={{
                background:
                    "linear-gradient(to right, rgba(57, 137, 7, 0.5), rgba(11, 145, 248, 0.23))",
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            {user != null ? (
                <button
                    style={{
                        position: 'absolute',
                        top: '2px',
                        right: '2px',
                        padding: "10px",
                        backgroundColor: "#ff0000ff",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        width: "250px",
                        fontSize: "16px",
                        cursor: "pointer",
                        transition: "0.3s ease",
                    }}
                    onMouseOver={(e) =>
                        (e.target.style.backgroundColor = "#ff0000ff")
                    }
                    onMouseOut={(e) =>
                        (e.target.style.backgroundColor = "#ff00008f")
                    }
                    onClick={handleLogout}
                >
                    Google Logout
                </button>
            ) : null}

            <div
                style={{
                    backgroundColor: "white",
                    padding: "30px",
                    borderRadius: "12px",
                    boxShadow: "10px 10px 20px rgba(0,0,0,0.2)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 20,
                    alignItems: "center",
                }}
            >
                <h2 style={{ color: "#256a11", marginBottom: 10 }}>Sign In </h2>

                {/* Username Input */}
                <div style={{ position: "relative", width: "600px" }}>
                    <img
                        src={require("../images/user.png")}
                        alt="user"
                        style={{
                            position: "absolute",
                            left: "10px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            height: "20px",
                            width: "20px",
                            opacity: 0.7,
                        }}
                    />
                    <input
                        type="text"
                        placeholder="Enter Username"
                        value={name}
                        style={{
                            padding: "10px 10px 10px 40px",
                            border: "1px solid #ccc",
                            borderRadius: "5px",
                            width: "100%",
                            outline: "none",
                            transition: "0.3s",
                        }}
                        onChange={(e) => setName(e.target.value)}
                        onFocus={(e) => (e.target.style.border = "1px solid #256a11")}
                        onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
                    />
                </div>

                {/* Password Input */}
                <div style={{ position: "relative", width: "600px" }}>
                    <img
                        src={require("../images/padlock.png")}
                        alt="lock"
                        style={{
                            position: "absolute",
                            left: "10px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            height: "20px",
                            width: "20px",
                            opacity: 0.7,
                        }}
                    />
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter Password"
                        value={password}
                        style={{
                            padding: "10px 40px 10px 40px",
                            border: "1px solid #ccc",
                            borderRadius: "5px",
                            width: "100%",
                            outline: "none",
                            transition: "0.3s",
                        }}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={(e) => (e.target.style.border = "1px solid #256a11")}
                        onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
                    />
                    <img
                        src={
                            showPassword
                                ? require("../images/visible.png")
                                : require("../images/invisible.png")
                        }
                        alt="toggle visibility"
                        style={{
                            position: "absolute",
                            right: "10px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            height: "20px",
                            width: "20px",
                            opacity: 0.7,
                            cursor: "pointer",
                        }}
                        onClick={() => setShowPassword(!showPassword)}
                    />
                </div>

                {/* Mobile Input */}
                <div style={{ position: "relative", width: "600px", justifyContent: 'center' }}>
                    <div

                        style={{
                            position: "absolute",
                            // left: "2px",
                            // top: "50%",?
                            // top:'40px',
                            // transform: "translateY(-20%)",
                            height: "45px",
                            width: "38px",
                            opacity: 0.7,
                            backgroundColor: "gray",
                            borderTopLeftRadius: '8px',
                            borderBottomLeftRadius: '8px',
                            textAlign: 'center',
                            padding: '2px'
                            // alignItems:"center",
                            // justifyItems:'center',
                            // justifyContent:'center'
                        }}
                    ><h3 style={{ fontSize: '16px', marginTop: '55%', transform: "translateY(-50%)",color:'white' }}>IN</h3></div>
                    <input
                        type="tel"
                        placeholder="Enter Mobile Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        pattern="[0-9]"
                        maxLength={10}

                        style={{
                            padding: "10px 40px 10px 40px",
                            border: "1px solid #ccc",
                            borderRadius: "5px",
                            width: "100%",
                            outline: "none",
                            transition: "0.3s",
                        }}
                        onFocus={(e) => (e.target.style.border = "1px solid #256a11")}
                        onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
                    />

                </div>

                {/* Mobile Input */}
                <div style={{ position: "relative", width: "600px", justifyContent: 'center' }}>
                    <img
                        src={require("../images/home.png")}
                        alt="lock"
                        style={{
                            position: "absolute",
                            left: "10px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            height: "20px",
                            width: "20px",
                            opacity: 0.7,
                        }}
                    />
                    <input
                        type="tel"
                        placeholder="Enter Mobile Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        pattern="[0-9]"
                        maxLength={10}

                        style={{
                            padding: "10px 40px 10px 40px",
                            border: "1px solid #ccc",
                            borderRadius: "5px",
                            width: "100%",
                            outline: "none",
                            transition: "0.3s",
                        }}
                        onFocus={(e) => (e.target.style.border = "1px solid #256a11")}
                        onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
                    />

                </div>

                {/* Login Button */}
                <button
                    style={{
                        padding: "10px",
                        backgroundColor: "#256a11",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        width: "400px",
                        fontSize: "16px",
                        cursor: "pointer",
                        transition: "0.3s ease",
                    }}
                    onMouseOver={(e) =>
                        (e.target.style.backgroundColor = "#1d580e")
                    }
                    onMouseOut={(e) =>
                        (e.target.style.backgroundColor = "#256a11")
                    }
                    onClick={() => {
                        console.log('name', name, password);
                        alert(name, password)
                    }}
                >
                    Login
                </button>
                <div style={{ width: '400px', textAlign: "end", justifyContent: 'center', alignItems: 'center', fontSize: '16px', color: '#403f3fff', textDecorationLine: 'underline', marginBottom: '20px' }}
                    onClick={() => navigate('/productlogin')}>
                    Back
                </div>



            </div>
        </div>
    );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import 'bootstrap/dist/css/bootstrap.min.css';

export default function MyComponent() {
  const [showPassword, setShowPassword] = useState(false);
  let navigate = useNavigate();

  const clickSignin = () => {
    console.log("hit signin button ");
    navigate("/header");
  };

  return (
    <div
      style={{
        background:
          "linear-gradient(to right, rgb(86, 27, 153), rgb(140, 38, 199))",
        height: "100vh",
        width: "100%",
        padding: 50,
      }}
    >
      <div
        style={{
          height: "100%",
          borderRadius: 20,
          justifyContent: "center",
          padding: 20,
          background:
            "linear-gradient(to right, hsl(240, 50%, 60%), hsl(283, 83%, 77%))",
        }}
        className="row"
      >
        <div className="col-md-6" style={{}}>
          {/* Left Content */}
          <div className="row">
            <div
              className="col-md-2"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  backgroundColor: "#e1d5f5",
                  borderRadius: 5,
                  display: "flex", // ✅ needed for flexbox
                  justifyContent: "center", // ✅ center horizontally
                  alignItems: "center", // ✅ center vertically
                }}
              >
                <h2 style={{ color: "hsl(226, 74%, 30%)", margin: 0 }}>P</h2>
              </div>
            </div>

            <div className="col-md-10">
              <h2 htmlFor="" style={{ color: "white" }}>
                PCIM&H
              </h2>
              <h6 htmlFor="" style={{ color: "white" }}>
                Monograph System
              </h6>
            </div>

            <div style={{ marginTop: 10 }}>
              <h2 style={{ color: "white" }}>Welcome Back</h2>
              <label style={{ color: "white" }}>
                Access your pharmaceutical monograph management platform with
                enterprise-grade security.
              </label>
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 20,
              }}
            >
              {/* Circle with checkmark */}
              <div
                style={{
                  width: "25px",
                  height: "25px",
                  borderRadius: "50%",
                  backgroundColor: "rgb(205, 204, 250)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "10px",
                }}
              >
                <span style={{ color: "white", fontSize: "14px" }}>✔</span>
              </div>

              {/* Text */}
              <span style={{ color: "white", fontSize: "14px" }}>
                Secure document upload & management
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                // background: "linear-gradient(to right, hsl(241, 62%, 44%), hsl(244, 83%, 77%))",
                // padding: " 5px",
                marginTop: 5,
                borderRadius: "10px",
                width: "100%",
              }}
            >
              {/* Circle with checkmark */}
              <div
                style={{
                  width: "25px",
                  height: "25px",
                  borderRadius: "50%",
                  backgroundColor: "rgb(205, 204, 250)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "10px",
                }}
              >
                <span style={{ color: "white", fontSize: "14px" }}>✔</span>
              </div>

              {/* Text */}
              <span style={{ color: "white", fontSize: "14px" }}>
                Real-time collaboration tools
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                // background: "linear-gradient(to right, hsl(241, 62%, 44%), hsl(244, 83%, 77%))",
                marginTop: 5,
                // padding: "10px 5px",
                borderRadius: "10px",
                width: "100%",
              }}
            >
              {/* Circle with checkmark */}
              <div
                style={{
                  width: "25px",
                  height: "25px",
                  borderRadius: "50%",
                  backgroundColor: "rgb(205, 204, 250)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "10px",
                }}
              >
                <span style={{ color: "white", fontSize: "14px" }}>✔</span>
              </div>

              {/* Text */}
              <span style={{ color: "white", fontSize: "14px" }}>
                Regulatory compliance tracking
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                // background: "linear-gradient(to right, hsl(241, 62%, 44%), hsl(244, 83%, 77%))",
                marginTop: 5,
                // padding: "10px 5px",
                borderRadius: "10px",
                width: "100%",
              }}
            >
              {/* Circle with checkmark */}
              <div
                style={{
                  width: "25px",
                  height: "25px",
                  borderRadius: "50%",
                  backgroundColor: "rgb(205, 204, 250)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "10px",
                }}
              >
                <span style={{ color: "white", fontSize: "14px" }}>✔</span>
              </div>

              {/* Text */}
              <span style={{ color: "white", fontSize: "14px" }}>
                Advanced workflow automation
              </span>
            </div>
          </div>
        </div>

        <div
          className="col-md-6"
          style={{ backgroundColor: "white", padding: 20, borderRadius: 20 }}
        >
          {/* Right Content */}
          <h2 style={{ color: "black" }}>Sign In</h2>
          <span style={{ color: "grey", fontSize: "14px" }}>
            Enter your credentials to access your account.
          </span>

          <div style={{ marginTop: 25 }}>
            <label
              style={{ fontWeight: "bolder", width: "100%", fontSize: 12 }}
            >
              Email address
            </label>
            <input
              type="text"
              // value={""}
              placeholder="Enter your Email"
              style={{
                padding: "10px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                width: "100%",
              }}
            />
          </div>

          {/* <div style={{ marginTop: 10 }}>
            <label
              style={{ fontWeight: "bolder", width: "100%", fontSize: 12 }}
            >
              Password
            </label>
            <input
              type="password"
              value={""}
              placeholder="Password"
              style={{
                padding: "10px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                width: "100%",
              }}
            />
          </div> */}
          <div style={{ marginTop: 10, position: "relative", width: "100%" }}>
            <label
              style={{ fontWeight: "bolder", width: "100%", fontSize: 12 }}
            >
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              style={{
                padding: "10px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                width: "100%",
                paddingRight: "40px", // space for eye button
              }}
            />
            {/* Eye Button */}
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "35px",
                cursor: "pointer",
                fontSize: "16px",
                color: "#555",
              }}
            >
              {showPassword ? "👁️" : "👁️"}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "flex-end",
            }}
          >
            <label>Forgot password ?</label>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              margin: "1px",
            }}
          >
            <input type="checkbox" id="terms" />
            <label htmlFor="terms" style={{ fontSize: "14px", color: "#333" }}>
              I agree to the{" "}
              <a
                href="/terms"
                style={{ color: "#007bff", textDecoration: "none" }}
              >
                Terms and Conditions
              </a>
              .
            </label>
          </div>

          <button
            style={{
              width: "100%",
              padding: 5,
              marginTop: 30,
              borderRadius: 5,
              background:
                "linear-gradient(to left, hsl(240, 50%, 60%), hsl(268, 56%, 60%))",
              border: "0px",
            }}
            onClick={clickSignin}
          >
            <label style={{ color: "white" }}>Sign In </label>
          </button>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "10px",
          }}
          className="md-5"
        >
          <label
            htmlFor=""
            style={{
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "14px",
            }}
          >
            PCIM&H Copyright © 2025. All rights reserved.
          </label>
        </div>
      </div>
    </div>
  );
}

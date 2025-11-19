import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Logo from '../assets/Logo.png';

function LoginPage() {

    const [userName,setUserName] = useState("");
    const [password,setPassword] = useState("");

    const navigate= useNavigate();
    function handleReset(){
        setUserName("");
        setPassword("");
    }

    function handleSubmit(e){
        e.preventDefault();
        console.log(userName);
        console.log(password);
        if (password==="123" && userName === "123") {
            navigate("/check");
        }
    }

  return (
    <>
      <div className="vh-100 d-flex flex-column justify-content-center align-items-center">
        <div>
          <img className="logo-large" src={Logo} alt="Algorythm Logo"/>
        </div>
        <div className="glass mb-5 py-3 px-4 d-flex justify-content-center rounded-5 shadow-lg">
          <div className="mt-3 w-lg-75">
            <h2 id="scrollspyHeading5" className="display-4">
              Login
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <label className="w-25 form-label" htmlFor="">
                  UserName
                </label>
                <input
                  className="form-control"
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-2">
                <label className="w-25 form-label" htmlFor="">
                  Password
                </label>
                <input
                  className="form-control"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="d-flex justify-content-evenly">
                <button
                  onClick={handleReset}
                  className="btn m-2 bg-white border-primary"
                >
                  Reset
                </button>
                <button type="submit" className="btn m-2 bg-primary">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoginPage;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function UpdateUserData() {
    const [message, setMessage] = useState("");
    const [useremail, setMail] = useState("");
    const [useroldpassword, setOldPassword] = useState("");
    const [userpassword, setNewPassword] = useState("");
    const navigate = useNavigate();

    const validatePassword = (userpassword) => {
        const regex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;
        return regex.test(userpassword);
    };

    const handleUpdate = () => {

        if (!useremail || !useroldpassword || !userpassword) {
            setMessage("Please fill all fields");
            return;
        }

        if (!validatePassword(userpassword)) {
            setMessage("Password must contain letter, number & be 6+ chars");
            return;
        }

        const userUpadtedData = {
            email: useremail,
            oldPassword: useroldpassword,
            newPassword: userpassword
        };

        axios.post('http://localhost:8081/demo_war_exploded/UpdateServlet',{
            email: useremail,
            password: useroldpassword,
            newPassword: userpassword
        })
          
      
            .then(res => {
                const msg = res.data;
                console.log(msg)

                if (msg === "PASSWORD_UPDATED") {
                    alert("Password updated successfully");
                }
                else if (msg === "INVALID_PASSOWRD") {
                    alert("Old password is incorrect");
                }
                else if (msg === "NO_INPUT") {
                    alert("Please fill all fields");
                }
                else if (msg === "INVALID_PASSWORD_FORMAT") {
                    alert("Password must be 6+ chars with letter & number");
                }
                else {
                    alert("Server error occurred");
                }
            })
            .catch(() => {
                setMessage("Something went wrong");
            });
    };

    return (
        <div>
            <input type="email"
                placeholder="Enter email"
                onChange={(e) => setMail(e.target.value)}
            />

            <br />

            <input type="password"
                placeholder="Enter old password"
                onChange={(e) => setOldPassword(e.target.value)}
            />

            <br />

            <input type="password"
                placeholder="Enter new password"
                onChange={(e) => setNewPassword(e.target.value)}
            />

            <br />

            <button onClick={handleUpdate}>Update</button>

            <button onClick={() => navigate("/Login")}>Login</button>

            <p>{message}</p>
        </div>
    );
}

export default UpdateUserData;
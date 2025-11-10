import React,{ useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Finalpayment() {
    const [ address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [payment, setPayment] = useState("");
    const [pin, setPin] =  useState("");
    const [message, setMessage] =  useState("");
    const navigate = useNavigate();

    function handleConfirm() {
        if (address === "" || phone === "" || payment === "")
        {setMessage("KIndly Fill all the details");}

        else if(payment === "card" && pin.length !== 4)
        {setMessage("Kindly enter 4 digit number");}

        else if(payment === "UPI" && pin.length !== 6)
        {setMessage("Enter 6 digit UPI pin");}

        else
        {setMessage("Your order is confirmed");}
    }

    return (
        <div>
            <h2>Finalpayment</h2>
            <input type="text" placeholder="Enter your address" value={address} onChange={(e) => setAddress(e.target.value)}/>
            <br/>
            <input type="text" placeholder="Contact number" value={phone} onChange={(e) => setPhone(e.target.value)}/>
            <br/>

            <select value={payment} onChange={(e) => { setPayment(e.target.value); setPin("");}}>
            <option value="">Select Payment</option>
            <option value="cash">Cash</option>
            <option value="UPI">UPI</option>
            </select>
            <br/>

            {(payment === "card" || payment === "UPI") && (
                <input type ="password" placeholder={payment === "card" ? "Enter 4 digit pin" : "Enter 6 didgit pin"} value={pin} onChange={(e) => setPin(e.target.value)}/>
            )}
            <br/>

            <button onClick={handleConfirm}>Confirm Order</button>
            <br/>
            {message && <h3>{message}</h3>}

            {message && (<button onClick={() => navigate("/")}>Back to home</button>
        )}
        </div>
    );
}

export default Finalpayment

import "./App.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";

function App() {
  const [amount, setamount] = useState("");
  const [interest, setinterest] = useState("");
  const [year, setyear] = useState("");
  const [result, setresult] = useState(0);
  const [invalidAmount, setinvalidAmount] = useState(false);
  const [invalidInterest, setinvalidInterest] = useState(false);
  const [invalidYear, setinvalidYear] = useState(false);
  console.log(amount, interest, year);
  console.log(invalidAmount, invalidInterest, invalidYear);

  const validRegExp = /^[0-9]*.?[0-9]+$/;
  const validateInput = (e) => {
    const value = e.target.value;
    const name = e.target.name;
    if (name == "Pamount") {
      setamount(value);
    } else if (name == "InterestR") {
      setinterest(value);
    } else {
      setyear(value);
    }

    if (validRegExp.test(value) || value == "") {
      if (name == "Pamount") {
        setinvalidAmount(false);
      } else if (name == "InterestR") {
        setinvalidInterest(false);
      } else {
        setinvalidYear(false);
      }
    } else {
      if (name == "Pamount") {
        setinvalidAmount(true);
      } else if (name == "InterestR") {
        setinvalidInterest(true);
      } else {
        setinvalidYear(true);
      }
    }
  };
  const handleCalculate = () => {
    if (amount && interest && year) {
      setresult(
        (parseFloat(amount) * parseFloat(interest) * parseFloat(year)) / 100
      );
    } else {
      alert("Fill the form Completely");
    }
  };
  const handlereset=()=>{
  setamount("")
  setinterest("")
  setyear("")
  setresult(0)
  setinvalidAmount(false)
  setinvalidInterest(false)
  setinvalidYear(false)
  }
  return (
    <>
      <div
        style={{
          backgroundColor: "#1d1c1cff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "10px",
            padding: "20px",
            width: "50vw",
            minHeight: "100vh",
          }}
        >
          <h1
            style={{
              fontFamily: "Roboto Condensed",
              fontSize: "30px",
              paddingTop: "12px",
            }}
          >
            Simple Interest Calculator
          </h1>
          <p
            style={{
              fontFamily: "Roboto Condensed",
              marginTop: "20px",
              paddingLeft: "5px",
              color: "#343434ff",
            }}
          >
            Calculate Your Simple Interest Easily{" "}
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                height: "20vh",
                width: "80%",
                backgroundColor: "#ecb922ff",
                marginTop: "20px",
                borderRadius: "10px",
                textAlign: "center",
                marginBottom: "10px",
              }}
            >
              <h2 style={{ color: "white", padding: "10px 0" }}>₹{result}</h2>
              <h3 style={{ color: "white", fontFamily: "Roboto Condensed" }}>
                Total Simple Interest
              </h3>
              <form style={{ marginTop: "30px" }}>
                <TextField
                 value={amount}
                  onChange={(e) => validateInput(e)}
                  name="Pamount"
                  style={{ width: "90%", padding: "5px 0", height: "10%" }}
                  id="outlined-basic"
                  label="Amount"
                  variant="outlined"
                />
                {invalidAmount && (
                  <p style={{ color: "red" }}>Invalid Amount</p>
                )}
                <TextField value={interest}
                  onChange={(e) => validateInput(e)}
                  name="InterestR"
                  style={{ width: "90%", padding: "5px 0" }}
                  id="outlined-basic"
                  label="Interest"
                  variant="outlined"
                />
                {invalidInterest && (
                  <p style={{ color: "red" }}>Invalid Interest</p>
                )}

                <TextField
                 value={year}
                  onChange={(e) => validateInput(e)}
                  name="Period"
                  style={{ width: "90%", padding: "5px 0" }}
                  id="outlined-basic"
                  label="Year"
                  variant="outlined"
                />
                {invalidYear && <p style={{ color: "red" }}>Invalid Year</p>}
          <div style={{marginTop:"5%"}}>    <Button
                  style={{
                    backgroundColor: "#2a2728ff",
                    width: "40%",
                    fontFamily: "Roboto Condensed",
                   
                  }}
                  variant="contained"
                  onClick={handleCalculate}
                >
                  Calculate
                </Button>
                <Button
                  style={{
                    width: "40%",
                    marginLeft: "30px",
                    fontFamily: "Roboto Condensed",
                  }}
                  variant="outlined"
                  onClick={handlereset}
                
                >
                  Reset
                </Button></div>
            
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

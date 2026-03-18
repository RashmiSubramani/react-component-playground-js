import { useState, useRef, useEffect } from "react";
import "./styles.css";

const OTP_INPUT_DIGITS = 6;

//Create UI with input boxes
//i)handleOnChange setState with newArr
//ii) check if entry is number
//iii) do not allow more than 1 digit/allow only last digit in input box
//iv) moving focus to next input box when current input box is filled with value
//v) focus first input box when we come first time - useeffect
//vi) focus next input box when we type in 1 input box - handle in handleOnChange with inputRefArr
//vii) check if we have space, if yes, we shouldnt go to next input - handle in handleOnChange
//viii) keyboard events
export default function OtpInput() {
  const [inputArr, setInputArr] = useState(
    new Array(OTP_INPUT_DIGITS).fill(""),
  );
  console.log(inputArr);
  const inputRefArr = useRef([]);

  useEffect(() => {
    inputRefArr.current[0]?.focus(); // focus first input box when we come first time
  }, []);

  function handleOnChange(e, index) {
    if (isNaN(e.target.value)) return; //check if entry is not a number

    const newValue = e.target.value.trim();
    const newArr = [...inputArr];
    newArr[index] = newValue.slice(-1); //slice is used to not allow more than 1 digit and to accept only last typed number
    setInputArr(newArr);
    newValue && inputRefArr.current[index + 1]?.focus(); //only if current input box has value, go to next(if we have space, focus shouldnt go to next)
  }

  function handleOnKeyDown(e, index) {
    console.log(e);
    //i) BACKSPACE when there IS a value → clear it
    // User presses Backspace
    // Current digit is removed
    // Cursor stays in the same box
    if (e.target.value && e.key === "Backspace") {
      const newArr = [...inputArr];
      newArr[index] = "";
      setInputArr(newArr);
      return;
    }
    //ii) BACKSPACE when there IS a no value → move to previous input box
    // User presses Backspace on an empty box
    // Cursor jumps to the previous input
    // User can now delete that value
    if (!e.target.value && e.key === "Backspace") {
      //if we have current value, dont go to previous index
      inputRefArr.current[index - 1]?.focus();
    }
    //iii) arrow left
    if (e.key === "ArrowLeft") {
      inputRefArr.current[index - 1]?.focus();
    }
    //iv) arrow right
    if (e.key === "ArrowRight") {
      inputRefArr.current[index + 1]?.focus();
    }
  }

  function handlePaste(e) {
    e.preventDefault(); // stop browser default paste

    const pastedText = e.clipboardData.getData("text"); //copies the entire text in clipboard like "1234", "A123", "OTP:1234"
    const digits = pastedText.replace(/\D/g, "").slice(0, OTP_INPUT_DIGITS); //keep only digits and with length OTP_INPUT_DIGITS

    if (!digits) return; //If no digits, return

    const newArr = new Array(OTP_INPUT_DIGITS).fill(""); // ["", "", "", ""]

    //for loop to fill newOTP with values from digits
    for (let i = 0; i < digits.length; i++) {
      newArr[i] = digits[i];

      // immediate DOM update (important for some test envs)
      if (inputRefArr.current[i]) {
        inputRefArr.current[i].value = digits[i];
      }
    }

    setInputArr(newArr);

    // focus last filled input
    inputRefArr.current[Math.min(digits.length, OTP_INPUT_DIGITS - 1)]?.focus();
  }

  return (
    <div onPaste={handlePaste}>
      {inputArr.map((arr, index) => (
        <input
          key={index}
          id={index}
          type="text"
          className="otp-input"
          value={inputArr[index]}
          ref={(input) => (inputRefArr.current[index] = input)}
          onChange={(e) => handleOnChange(e, index)}
          onKeyDown={(e) => handleOnKeyDown(e, index)}
        />
      ))}
    </div>
  );
}

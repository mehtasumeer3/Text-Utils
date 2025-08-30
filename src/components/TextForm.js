import React, { useState } from "react";
import PropTypes from "prop-types";
// import {alert} from 'react-alert';

export default function TextForm(props) {
  const handleUpperClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Text has been upper cased", "success");
  };
  const handleLowerClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Text has been lower cased", "success");
  };

  const handleClearClick = () => {
    let newText = "";
    setText(newText);
    props.showAlert("Text has been cleared", "success");
  };

  const handleCopyClick = () => {
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("Text has been copied to clipboard ", "success");
  };

  const handleExtraSpaces = () => {
    let newText = text.split(/[ ]+ /);
    setText(newText.join(" "));
    props.showAlert("Extra spaces has been removed", "success");
  };

  const handleOnChange = (event) => {
    // console.log("on change");
    setText(event.target.value);
  };

  const [text, setText] = useState("");

  return (
    <>
      <div
        className="container"
        style={{ color: props.mode === "dark" ? "white" : "#042743" }}
      >
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <label htmlFor="myBox" className="form-label"></label>
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            style={{
              backgroundColor: props.mode === "dark" ? "grey" : "white",
              color: props.mode === "dark" ? "white" : "#042743",
            }}
            id="myBox"
            rows="15"
          ></textarea>
        </div>
        <button
          className="btn btn-primary my-2 mx-2"
          onClick={handleUpperClick}
        >
          UpperCase
        </button>
        <button
          className="btn btn-primary my-2 mx-2"
          onClick={handleLowerClick}
        >
          LowerCase
        </button>
        <button
          className="btn btn-primary my-2 mx-2"
          onClick={handleClearClick}
        >
          Clear
        </button>
        <button className="btn btn-primary my-2 mx-2" onClick={handleCopyClick}>
          Copy
        </button>

        <button
          className="btn btn-primary my-2 mx-2"
          onClick={handleExtraSpaces}
        >
          Remove Extra Spaces
        </button>
      </div>
      <div
        className="container my-3 mx-3"
        style={{ color: props.mode === "dark" ? "white" : "#042743" }}
      >
        <h2>Your Text Summary</h2>
        <p>
          {text.split(" ").length} words & {text.length} characters
        </p>
        <p>{0.008 * text.split(" ").length} Minutes Read</p>
        <h2>Preview</h2>
        <p>
          {text.length > 0
            ? text
            : "Enter something above in the text box to preview it here"}
        </p>
      </div>
    </>
  );
}

TextForm.prototypes = {
  heading: PropTypes.string,
};

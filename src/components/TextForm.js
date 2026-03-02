import React, { useState } from 'react';

export default function TextForm(props) {
  const { heading, mode, bgColor, showAlert, getLightShade } = props;

  const [text, setText] = useState('');

  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    showAlert('Converted to uppercase!', 'success');
  };

  const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    showAlert('Converted to lowercase!', 'success');
  };

  const handleClearClick = () => {
    setText('');
    showAlert('Text cleared!', 'success');
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    showAlert('Copied to clipboard!', 'success');
  };

  const handleExtraSpaces = () => {
    let newText = text.replace(/\s+/g, ' ').trim();
    setText(newText);
    showAlert('Extra spaces removed!', 'success');
  };

  const handleSpeak = () => {
    let msg = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(msg);
    showAlert('Speaking text...', 'success');
  };

  // Style logic
  const textColor = mode === 'light' ? '#042743' : 'white';
  const backgroundColor = mode === 'light' ? 'white' : getLightShade(bgColor);

  const textareaStyle = {
    backgroundColor: backgroundColor,
    color: textColor,
    border: '1px solid',
    borderColor: mode === 'light' ? '#ced4da' : 'white',
  };

  // Word count logic
  const getWordCount = (text) => {
    return text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;
  };

  return (
    <div className="container" style={{ color: textColor }}>
      <h1 className="mb-4">{heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          style={textareaStyle}
          id="myBox"
          rows="8"
        ></textarea>
      </div>
      <button className="btn btn-primary mx-1 my-1" onClick={handleUpClick} disabled={text.length === 0}>
        Convert to Uppercase
      </button>
      <button className="btn btn-secondary mx-1 my-1" onClick={handleLoClick} disabled={text.length === 0}>
        Convert to Lowercase
      </button>
      <button className="btn btn-success mx-1 my-1" onClick={handleClearClick} disabled={text.length === 0}>
        Clear Text
      </button>
      <button className="btn btn-warning mx-1 my-1" onClick={handleCopy} disabled={text.length === 0}>
        Copy Text
      </button>
      <button className="btn btn-info mx-1 my-1" onClick={handleExtraSpaces} disabled={text.length === 0}>
        Remove Extra Spaces
      </button>
      <button className="btn btn-dark mx-1 my-1" onClick={handleSpeak} disabled={text.length === 0}>
        Read Aloud
      </button>

      <div className="container my-3" style={{ color: textColor }}>
        <h2>Your text summary</h2>
        <p>{getWordCount(text)} words and {text.length} characters</p>
        <p>{(0.008 * getWordCount(text)).toFixed(2)} minutes read</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : 'Nothing to preview!'}</p>
      </div>
    </div>
  );
}

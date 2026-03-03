import { useState } from "react";

const QRGenerator = () => {
  const [text, setText] = useState("");
  const [qr, setQr] = useState("");

  const generateQR = async () => {
    try {
      const url = await QRCode.toDataURL(text);
      setQr(url);
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div>
      <input
        type="text"
        placeholder="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={generateQR}></button>
      {qr && <img src={qr} alt="QRCode" />}
    </div>
  );
};

export default QRGenerator;

import { useState } from "react";

export default function App() {
  const initialDigits = ["0","1","2","3","4","5","6","7","8","9"];
  const [digits, setDigits] = useState(initialDigits);

  const handleDragStart = (e, index) => {
    e.dataTransfer.setData("index", index);
  };

  const handleDrop = (e, index) => {
    const fromIndex = e.dataTransfer.getData("index");
    if (fromIndex === "") return;

    const newDigits = [...digits];
    const item = newDigits.splice(fromIndex, 1)[0];
    newDigits.splice(index, 0, item);

    setDigits(newDigits);
  };

  return (
    <div className="container">
      {/* Inline CSS */}
      <style>{`
        .container {
          width: 400px;
          margin: 40px auto;
          text-align: center;
          font-family: Arial, sans-serif;
        }

        h1 {
          margin-bottom: 10px;
        }

        p {
          margin: 5px 0;
          color: #444;
        }

        .digits {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 20px;
        }

        .box {
          width: 50px;
          height: 50px;
          margin: 5px;
          background: #d9d9d9;
          border: 1px solid #333;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          cursor: grab;
          border-radius: 6px;
        }

        .box:active {
          cursor: grabbing;
        }
      `}</style>

      <h1>Drag & Drop Digits</h1>

      <p>Drag the boxes to reorder the digits 0–9.</p>
      <p>Tip: Try reordering to make 0123456789 or reverse it!</p>

      
      <div className="digits">
        {digits.map((num, index) => (
          <div
            key={index}
            className="box"
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, index)}
          >
            {num}
          </div>
        ))}
      </div>
    </div>
  );
}

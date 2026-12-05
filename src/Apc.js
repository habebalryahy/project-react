import { useState } from "react";

export default function BackgroundChanger() {
  const [color, setColor] = useState("#ffffff");

  return (
    <div className="p-4 space-y-4">
      <input
        type="color"
        value={color}
        onChange={(e) => {
          setColor(e.target.value);
          document.body.style.backgroundColor = e.target.value; // تغيير خلفية الموقع كله
        }}
      />
      
    </div>
  );
}

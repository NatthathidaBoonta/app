import { useState } from "react";

function CreateRecord() {
  const [formData, setFormData] = useState({
    temperature: "",
    humidity: "",
    status: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    const payload = {
      temperature_c: Number(formData.temperature),
      humidity_pct: Number(formData.humidity),
      status: formData.status,
      created_at: new Date().toISOString(),
    };

    console.log("JSON for Backend:", payload);

    // ตัวอย่างส่งไป Backend
    // fetch("/api/data", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload),
    // });
  };

  return (
    <div className="container">
      <h2>บันทึกข้อมูล</h2>

      <label>Temperature (°C)</label>
      <input
        type="number"
        name="temperature"
        value={formData.temperature}
        onChange={handleChange}
      />

      <label>Humidity (%)</label>
      <input
        type="number"
        name="humidity"
        value={formData.humidity}
        onChange={handleChange}
      />

      <label>Status</label>
      <select name="status" value={formData.status} onChange={handleChange}>
        <option value="">-- เลือกสถานะ --</option>
        <option value="normal">Normal</option>
        <option value="warning">Warning</option>
        <option value="error">Error</option>
      </select>

      <button onClick={handleSave}>บันทึก</button>
    </div>
  );
}

export default CreateRecord;

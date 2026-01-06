import React, { useState } from 'react';
import { Stack, TextField, MenuItem, Button } from '@mui/material';

function OfficeForm({ setUsers }) {
  const [data, setData] = useState({ email: '', password: '', name: '', deptName: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...data, role: 'Office', id: Date.now() };
    console.log("JSON Office:", JSON.stringify(payload));
    setUsers(prev => [...prev, payload]);
    alert("บันทึกเจ้าหน้าที่สำเร็จ");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={3}>
        <TextField label="อีเมล" name="email" fullWidth onChange={(e) => setData({...data, email: e.target.value})} required />
        <TextField label="รหัสผ่าน" type="password" fullWidth onChange={(e) => setData({...data, password: e.target.value})} required />
        <TextField label="ชื่อเจ้าหน้าที่" fullWidth onChange={(e) => setData({...data, name: e.target.value})} required />
        <TextField select label="หน่วยงาน" fullWidth onChange={(e) => setData({...data, deptName: e.target.value})} required>
          <MenuItem value="ทะเบียน">เจ้าหน้าที่ทะเบียน</MenuItem>
          <MenuItem value="ห้องสมุด">เจ้าหน้าที่ห้องสมุด</MenuItem>
          <MenuItem value="งานกิจกรรม">เจ้าหน้าที่งานกิจกรรม</MenuItem>
        </TextField>
        <Button type="submit" variant="contained" color="primary">บันทึกข้อมูลสำนักงาน</Button>
      </Stack>
    </form>
  );
}
export default OfficeForm;
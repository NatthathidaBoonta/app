import React, { useState } from 'react';
import { Typography, Button, TextField, Box, Paper, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function EditProfile({ user, setUser }) { 
  const navigate = useNavigate();
  
 
  const [formData, setFormData] = useState(user);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser(formData); 
    console.log("JSON prepared:", JSON.stringify(formData)); 
    alert("บันทึกข้อมูลเรียบร้อย!");
    navigate("/profile"); 
  };

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto' }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={2}>แก้ไขข้อมูล</Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField 
            name="name" 
            label="ชื่อ" 
            value={formData.name} 
            onChange={handleChange} fullWidth />
            <TextField 
            name="email" 
            label="อีเมล" 
            value={formData.email} 
            onChange={handleChange} fullWidth />
            <TextField 
            name="age" 
            label="อายุ" 
            value={formData.age} 
            onChange={handleChange} fullWidth />
            <Button type="submit" variant="contained">บันทึก</Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
export default EditProfile;
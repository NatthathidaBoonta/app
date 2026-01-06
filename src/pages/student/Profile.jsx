import React from 'react';
import { Typography, Button, Box, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function Profile({ user }) { // รับ user จาก props
  const navigate = useNavigate();
  return (
    <Box sx={{ maxWidth: 400, mx: 'auto' }}>
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h5">โปรไฟล์</Typography>
        <Typography>ชื่อ: {user.name}</Typography>
        <Typography>อีเมล: {user.email}</Typography>
        <Typography>อายุ: {user.age}</Typography>
        <Button 
            variant="contained" 
            sx={{ mt: 2 }} 
            onClick={() => navigate("/profile/edit")}
        >
          แก้ไขโปรไฟล์
        </Button>
      </Paper>
    </Box>
  );
}
export default Profile;
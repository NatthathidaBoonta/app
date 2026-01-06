import React, { useState } from 'react';
import { Typography, Box, Paper, MenuItem, TextField, Divider } from '@mui/material';
import OfficeForm from './OfficeForm';
import AdvisorForm from './AdvisorForm';
import StudentForm from './StudentForm';

function AdminPage({ setUsers, advisors }) {
  const [role, setRole] = useState('Office');

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      <Paper sx={{ p: 4, mb: 4 }}>
        <Typography variant="h5" gutterBottom color="primary">
          แอดมิน: เพิ่มสมาชิกใหม่แยกตามบทบาท
        </Typography>
        
        <TextField
          select
          label="กรุณาเลือกบทบาทที่ต้องการเพิ่ม"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          fullWidth
          sx={{ mb: 4 }}
        >
          <MenuItem value="Office">เจ้าหน้าที่สำนักงาน (Office Staff)</MenuItem>
          <MenuItem value="Advisor">อาจารย์ที่ปรึกษา (Advisor)</MenuItem>
          <MenuItem value="Student">นักศึกษา (Student)</MenuItem>
        </TextField>

        <Divider sx={{ mb: 4 }} />

        {/* แสดงฟอร์มตาม Role ที่เลือก */}
        {role === 'Office' && <OfficeForm setUsers={setUsers} />}
        {role === 'Advisor' && <AdvisorForm setUsers={setUsers} />}
        {role === 'Student' && <StudentForm setUsers={setUsers} advisors={advisors} />}
      </Paper>
    </Box>
  );
}

export default AdminPage;
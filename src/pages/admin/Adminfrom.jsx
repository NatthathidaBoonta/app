import React, { useState } from 'react';
import { 
  Box, Paper, Typography, TextField, MenuItem, Divider, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Button 
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

// Import ฟอร์มย่อย
import OfficeForm from './OfficeForm';
import AdvisorForm from './AdvisorForm';
import StudentForm from './StudentForm';

export default function AdminPage({ users, setUsers, advisors }) {
  const [currentRole, setCurrentRole] = useState('Office');
  
  // --- State ใหม่สำหรับเก็บข้อมูลที่กำลังแก้ไข ---
  const [editData, setEditData] = useState(null); 

  // ฟังก์ชันเมื่อกดปุ่ม "แก้ไข" ในตาราง
  const startEdit = (user) => {
    setEditData(user);        // เก็บข้อมูลคนที่จะแก้ไว้ใน State
    setCurrentRole(user.role); // เปลี่ยนหน้าฟอร์มให้ตรงกับบทบาทของคนนั้น
    window.scrollTo({ top: 0, behavior: 'smooth' }); // เลื่อนจอขึ้นไปที่ฟอร์ม
  };

  // ฟังก์ชันสำหรับลบผู้ใช้
  const handleDelete = (id) => {
    if (window.confirm("คุณแน่ใจหรือไม่ว่าต้องการลบผู้ใช้คนนี้?")) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', mt: 2 }}>
      <Paper elevation={3} sx={{ p: 4, mb: 4, borderTop: editData ? '5px solid #ffa000' : '5px solid #1976d2' }}>
        <Typography variant="h5" align="center" gutterBottom color={editData ? "secondary" : "primary"}>
          {editData ? `กำลังแก้ไขข้อมูล: ${editData.name}` : "แผงควบคุมแอดมิน (เพิ่มผู้ใช้ใหม่)"}
        </Typography>
        
        {/* เลือกบทบาท (จะถูกล็อคถ้ากำลังแก้ไขเพื่อป้องกันข้อมูลสับสน) */}
        <TextField
          select
          fullWidth
          label="บทบาท"
          value={currentRole}
          onChange={(e) => setCurrentRole(e.target.value)}
          disabled={!!editData} 
          sx={{ mb: 3 }}
        >
          <MenuItem value="Office">สำนักงาน</MenuItem>
          <MenuItem value="Advisor">ที่ปรึกษา</MenuItem>
          <MenuItem value="Student">นักศึกษา</MenuItem>
        </TextField>

        <Divider sx={{ mb: 2 }} />

        {/* ส่ง editData และ setEditData ไปยังฟอร์มย่อย */}
        {currentRole === 'Office' && (
          <OfficeForm setUsers={setUsers} users={users} editData={editData} setEditData={setEditData} />
        )}
        {currentRole === 'Advisor' && (
          <AdvisorForm setUsers={setUsers} users={users} editData={editData} setEditData={setEditData} />
        )}
        {currentRole === 'Student' && (
          <StudentForm setUsers={setUsers} users={users} advisors={advisors} editData={editData} setEditData={setEditData} />
        )}

        {editData && (
          <Button 
            fullWidth 
            variant="text" 
            color="inherit" 
            onClick={() => { setEditData(null); }}
            sx={{ mt: 1 }}
          >
            ยกเลิกการแก้ไข และกลับไปหน้าเพิ่มผู้ใช้ใหม่
          </Button>
        )}
      </Paper>

      {/* ตารางแสดงรายชื่อ */}
      <Typography variant="h6" gutterBottom>รายชื่อผู้ใช้ทั้งหมด</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ bgcolor: '#f5f5f5' }}>
            <TableRow>
              <TableCell>ชื่อ-นามสกุล</TableCell>
              <TableCell>บทบาท</TableCell>
              <TableCell>ข้อมูลเพิ่มเติม</TableCell>
              <TableCell align="center">จัดการ</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.role}</TableCell>
                <TableCell>
                  {item.role === 'Office' && item.deptName}
                  {item.role === 'Advisor' && item.branch}
                  {item.role === 'Student' && `ที่ปรึกษา: ${item.advisorName}`}
                </TableCell>
                <TableCell align="center">
                  <IconButton color="primary" onClick={() => startEdit(item)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(item.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
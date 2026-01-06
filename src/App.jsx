import React, { useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import { AppBar, Box, Toolbar, Typography, IconButton, Drawer, List, ListItem, ListItemText, ListItemButton, Divider, Button } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

// Pages
import Login from "./pages/Login";
import Dashboard from "./pages/student/Dashboard";
import Profile from "./pages/student/Profile";
import AdvisorDashboard from "./pages/advisor/AdvisorDashboard";
import AdvisorDetail from "./pages/advisor/AdvisorDetail";
import EditProfile from "./pages/student/Editprofile";
import AdminPage from "./pages/admin/AdminPage"; 
import Adminfrom from "./pages/admin/Adminfrom";

export default function App() {
  const [open, setOpen] = useState(false);

  // --- 1. State สำหรับโปรไฟล์ส่วนตัว (หน้า Profile ของเราเอง) ---
  const [myProfile, setMyProfile] = useState({
    name: "สมชาย ใจดี",
    email: "somchai@email.com",
    age: "20"
  });

  // --- 2. State สำหรับระบบแอดมิน (ฐานข้อมูลผู้ใช้ทั้งหมด) ---
  const [users, setUsers] = useState([
    { id: 1, email: "adv1@test.com", password: "123", name: "อ.ใจดี", role: "Advisor", branch: "IT", faculty: "Science" }
  ]);

  // ฟิลเตอร์เฉพาะรายชื่อ "ที่ปรึกษา" เพื่อส่งไปให้หน้าแอดมิน/ฟอร์มนักศึกษา
  const advisors = users.filter(u => u.role === "Advisor");

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* ส่วน AppBar ด้านบน */}
      <AppBar position="static">
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={() => setOpen(true)} sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            ระบบคำร้องขอจบการศึกษา
          </Typography>
          <Box sx={{ display: 'flex' }}>
            <Button color="inherit" component={NavLink} to="/admin">Admin</Button>
            <Button color="inherit" component={NavLink} to="/adminfrom">Admin Form</Button>
            <Button color="inherit" component={NavLink} to="/profile">Profile</Button>
            <Button color="inherit" component={NavLink} to="/">Logout</Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* ส่วน Drawer เมนูข้าง */}
      <Drawer open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250 }} onClick={() => setOpen(false)}>
          <Typography variant="h6" sx={{ p: 2 }}>เมนูหลัก</Typography>
          <Divider />
          <List>
            <ListItemButton component={NavLink} to="/admin"><ListItemText primary="จัดการผู้ใช้ (Admin)" /></ListItemButton>
            <ListItemButton component={NavLink} to="/adminfrom"><ListItemText primary="ฟอร์มแอดมิน" /></ListItemButton>
            <ListItemButton component={NavLink} to="/student"><ListItemText primary="Dashboard นิสิต" /></ListItemButton>
            <ListItemButton component={NavLink} to="/profile"><ListItemText primary="โปรไฟล์ส่วนตัว" /></ListItemButton>
            <ListItemButton component={NavLink} to="/advisor"><ListItemText primary="งานที่ปรึกษา" /></ListItemButton>
          </List>
        </Box>
      </Drawer>

      {/* ส่วนแสดงเนื้อหา (Content) */}
      <Box sx={{ p: 3 }}>
        <Routes>
          {/* 1. หน้าแอดมิน: ส่งรายชื่อทั้งหมดไปจัดการ และส่งรายชื่อที่ปรึกษาไปให้ฟอร์มนักศึกษา */}
          <Route path="/admin" element={
            <AdminPage users={users} setUsers={setUsers} advisors={advisors} />
          } />
          <Route path="/adminfrom" element={
            <Adminfrom users={users} setUsers={setUsers} advisors={advisors} />
          } />
          
          <Route path="/" element={<Login />} />
          <Route path="/student" element={<Dashboard />} />
          
          {/* 2. หน้าโปรไฟล์ส่วนตัว: ดึงข้อมูลจาก myProfile ไปแสดงผล */}
          <Route path="/profile" element={<Profile user={myProfile} />} />
          
          {/* 3. หน้าแก้ไขโปรไฟล์: ส่งฟังก์ชัน setMyProfile ไปอัปเดตค่าที่ App.js */}
          <Route path="/profile/edit" element={
            <EditProfile user={myProfile} setUser={setMyProfile} />
          } />

          <Route path="/advisor" element={<AdvisorDashboard />} />
          <Route path="/advisor/:id" element={<AdvisorDetail />} />
        </Routes>
      </Box>
    </Box>
  );
}
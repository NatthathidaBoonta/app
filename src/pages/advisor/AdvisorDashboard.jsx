import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";

// --------------------
// Mock Student Data
// --------------------
const mockStudents = [
  {
    id: 1,
    name: "ณัฏฐธิดา บุญทา",
    date: "09.08.25",
  },
];

export default function AdvisorDashboard() {
  const [summary] = useState({ waiting: 0, passed: 0, rejected: 0 });

  return (
    <Box className="min-h-screen bg-gray-100 flex justify-center">
      <Box className="w-full max-w-md bg-white">

        {/* Header */}
        <AppBar position="sticky" color="inherit" elevation={0}>
          <Toolbar className="flex justify-between">
            <Typography className="font-bold text-blue-500">ที่ปรึกษา</Typography>
            <Avatar />
          </Toolbar>
        </AppBar>

        {/* Summary */}
        <Box className="p-4 grid grid-cols-3 gap-3">
          <Box className="bg-indigo-50 p-3 rounded-xl text-center">
            รอดำเนินการ<br />{summary.waiting} รายการ
          </Box>
          <Box className="bg-green-50 p-3 rounded-xl text-center">
            ผ่าน<br />{summary.passed} รายการ
          </Box>
          <Box className="bg-rose-50 p-3 rounded-xl text-center">
            ไม่ผ่าน<br />{summary.rejected} รายการ
          </Box>
        </Box>

        {/* Table */}
        <Box className="bg-white m-4 rounded-xl border overflow-hidden">
          <Box className="grid grid-cols-3 p-3 font-bold text-sm bg-gray-50">
            <span>ชื่อ - สกุล</span>
            <span className="text-center">ดูรายละเอียด</span>
            <span className="text-right">วันที่</span>
          </Box>

          {mockStudents.map((s) => (
            <Box key={s.id} className="grid grid-cols-3 p-3 border-t text-sm">
              <span>{s.name}</span>
              <Link
                to={`/advisor/${s.id}`}
                className="text-blue-500 text-center"
              >
                ดูรายละเอียด
              </Link>
              <span className="text-right text-gray-500">{s.date}</span>
            </Box>
          ))}
        </Box>

        {/* Pagination */}
        <Box className="flex justify-center space-x-3 pb-6">
          <Button variant="contained">1</Button>
          <Button>2</Button>
          <Button>3</Button>
        </Box>

      </Box>
    </Box>
  );
}

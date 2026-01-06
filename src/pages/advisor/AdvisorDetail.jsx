import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
  Button,
  Chip,
  Card,
  CardContent,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

const mockStudents = [
  {
    id: 1,
    name: "ณัฏฐธิดา บุญทา",
    studentId: "6610014114",
    type: "ปกติ",
    status: "กำลังศึกษา",
    items: [
      "โครงสร้างหลักสูตร",
      "ห้องสมุด",
      "กิจกรรม",
      "สอบดิจิทัล",
      "สอบอังกฤษ",
      "เอกสารที่อัปโหลด",
      "ชำระค่าออกฝึก",
    ],
  },
];

const StatusChip = ({ label, color }) => (
  <Chip label={label} sx={{ backgroundColor: color, color: "#000" }} />
);

export default function AdvisorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = mockStudents.find((s) => s.id === Number(id));
  const [advisorStatus, setAdvisorStatus] = useState("waiting");

  return (
    <Box className="min-h-screen bg-gray-100 flex justify-center">
      <Box className="w-full max-w-md bg-white">

        {/* Header */}
        <AppBar position="sticky" color="inherit" elevation={0}>
          <Toolbar className="flex justify-between">
            <Typography className="font-bold">ตรวจสอบข้อมูล</Typography>
            <Avatar />
          </Toolbar>
        </AppBar>

        {/* Student Info */}
        <Box className="m-4 p-4 border rounded-xl space-y-2">
          <div className="flex justify-between">
            <span>ชื่อ - นามสกุล</span>
            <span className="font-semibold">{student.name}</span>
          </div>
          <div className="flex justify-between">
            <span>รหัสนักศึกษา</span>
            <span className="font-semibold">{student.studentId}</span>
          </div>
          <div className="flex justify-between">
            <span>ประเภท</span>
            <span className="font-semibold">{student.type}</span>
          </div>
          <div className="flex justify-between">
            <span>สถานะ</span>
            <span className="font-semibold">{student.status}</span>
          </div>
        </Box>

        {/* รายการตรวจ */}
        {student.items.map((item) => (
          <Card key={item} className="mx-4 mb-2">
            <CardContent className="flex justify-between">
              <span>{item}</span>
              <StatusChip label="ผ่าน" color="#4ADE80" />
            </CardContent>
          </Card>
        ))}

        {/* Advisor Action */}
        <Box className="mx-4 mb-4 p-3 border rounded-xl flex justify-between">
          <span>ที่ปรึกษาตรวจสอบ</span>
          {advisorStatus === "waiting" && (
            <StatusChip label="รอดำเนินการ" color="#FACC15" />
          )}
          {advisorStatus === "passed" && (
            <StatusChip label="ผ่าน" color="#4ADE80" />
          )}
          {advisorStatus === "rejected" && (
            <StatusChip label="ไม่ผ่าน" color="#F87171" />
          )}
        </Box>

        {/* Buttons */}
        <Box className="p-4 space-y-3">
          <Button fullWidth onClick={() => setAdvisorStatus("passed")} className="bg-green-500 text-white">
            อนุมัติ
          </Button>

          <Button fullWidth onClick={() => setAdvisorStatus("rejected")} className="bg-red-500 text-white">
            ไม่ผ่าน
          </Button>

          <Button fullWidth onClick={() => navigate("/advisor")} className="bg-gray-400 text-white">
            กลับหน้ารายชื่อ
          </Button>
        </Box>

      </Box>
    </Box>
    
  );
}

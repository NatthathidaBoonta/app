import React, { useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Dialog from "@mui/material/Dialog";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

// ✅ Modal รายละเอียดแต่ละรายการตามข้อมูลจริงที่ผู้ใช้กำหนด
// ✅ เฉพาะส่วนนักศึกษา + Logic เปลี่ยนสถานะ + Animation

const theme = createTheme({
  typography: {
    fontFamily: `"Prompt", "Sarabun", "Inter", -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif`,
  },
  components: {
    MuiCard: { styleOverrides: { root: { borderRadius: 22 } } },
    MuiButton: { styleOverrides: { root: { borderRadius: 14, textTransform: "none" } } },
  },
});

// ✅ ข้อมูลรายละเอียดรายรายการ (ตามที่ผู้ใช้กำหนด)
const taskDetails = {
  "โครงสร้างหลักสูตร": [
    { label: "ผลการเรียน", value: "รอดำเนินการ" },
    { label: "ค่าลงทะเบียนเรียน", value: "รอดำเนินการ" },
    { label: "สถานภาพ", value: "รอดำเนินการ" },
  ],
  "ห้องสมุด": [
    { label: "ค้างชำระ", value: "รอดำเนินการ" },
  ],
  "กิจกรรม": [
    { label: "ผลกิจกรรม", value: "รอดำเนินการ" },
  ],
  "สอบดิจิทัล": [
    { label: "เกณฑ์การสอบ", value: "รอดำเนินการ" },
  ],
  "สอบอังกฤษ": [
    { label: "เกณฑ์การสอบ", value: "รอดำเนินการ" },
  ],
  "เอกสารที่อัปโหลด": [
    { label: "อัปโหลดล่าสุด", value: "รอดำเนินการ" },
    { label: "ผลการตรวจสอบ", value: "รอดำเนินการ" },
  ],
  "ชำระค่าออกฝึก": [
    { label: "ผลการตรวจสอบ", value: "รอดำเนินการ" },
  ],
  "ที่ปรึกษาตรวจสอบ": [
    { label: "ผลการตรวจสอบ", value: "รอดำเนินการ" },
  ],
};

const initialTasks = [
  { id: 1, name: "โครงสร้างหลักสูตร", status: "waiting" },
  { id: 2, name: "ห้องสมุด", status: "waiting" },
  { id: 3, name: "กิจกรรม", status: "waiting" },
  { id: 4, name: "สอบดิจิทัล", status: "waiting" },
  { id: 5, name: "สอบอังกฤษ", status: "waiting" },
  { id: 6, name: "เอกสารที่อัปโหลด", status: "waiting" },
  { id: 7, name: "ชำระค่าออกฝึก", status: "waiting" },
  { id: 8, name: "ที่ปรึกษาตรวจสอบ", status: "waiting" },
];

const statusMap = {
  waiting: { label: "รอดำเนินการ", color: "#FACC15", text: "#92400E" },
  passed: { label: "ผ่าน", color: "#BBF7D0", text: "#166534" },
  rejected: { label: "ไม่ผ่าน", color: "#FECACA", text: "#991B1B" },
};

export default function StudentScreenUI() {
  const [tasks, setTasks] = useState(initialTasks);
  const [open, setOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const waitingCount = tasks.filter((t) => t.status === "waiting").length;
  const passedCount = tasks.filter((t) => t.status === "passed").length;
  const rejectedCount = tasks.filter((t) => t.status === "rejected").length;

  const openModal = (task) => {
    setSelectedTask(task);
    setOpen(true);
  };

  const confirmTask = () => {
    setTasks((prev) =>
      prev.map((t) => (t.id === selectedTask.id ? { ...t, status: "passed" } : t))
    );
    setOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box className="min-h-screen bg-gray-100 flex justify-center">
        <Box className="w-full max-w-md bg-white flex flex-col relative">

          
{/* Header */}
<AppBar position="sticky" color="inherit" elevation={0} className="border-b">
  <Toolbar className="flex justify-between">

    {/* ✅ ชื่อผู้ใช้ กดไปหน้า Profile */}
    <Typography
      component={Link}
      to="/profile"
      className="font-bold text-blue-500 cursor-pointer"
    >
      ณัฏฐธิดา บุญทา
    </Typography>

    {/* ✅ Avatar กดไปหน้า Profile */}
    <IconButton component={Link} to="/profile">
      <Avatar sx={{ width: 36, height: 36 }} />
    </IconButton>

  </Toolbar>
</AppBar>

          {/* Summary */}
          <Box className="p-4 grid grid-cols-3 gap-3">
            <Box className="rounded-xl p-3 text-center bg-indigo-50">
              <Typography className="text-indigo-700 text-sm">รอดำเนินการ</Typography>
              <Typography className="font-bold">{waitingCount} รายการ</Typography>
            </Box>
            <Box className="rounded-xl p-3 text-center bg-green-50">
              <Typography className="text-green-700 text-sm">ผ่าน</Typography>
              <Typography className="font-bold">{passedCount} รายการ</Typography>
            </Box>
            <Box className="rounded-xl p-3 text-center bg-rose-50">
              <Typography className="text-rose-700 text-sm">ไม่ผ่าน</Typography>
              <Typography className="font-bold">{rejectedCount} รายการ</Typography>
            </Box>
          </Box>

          {/* Task List */}
          <Box className="px-4 space-y-3 pb-40">
            <AnimatePresence>
              {tasks.map((t) => (
                <motion.div key={t.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <Card className="border">
                    <CardContent className="flex items-center justify-between">
                      <Typography className="font-semibold">{t.name}</Typography>
                      <Box className="flex items-center space-x-3">
                        <Chip
                          label={statusMap[t.status].label}
                          sx={{ backgroundColor: statusMap[t.status].color, color: statusMap[t.status].text }}
                        />
                        <Typography onClick={() => openModal(t)} className="text-blue-500 text-sm cursor-pointer">
                          ดูรายละเอียด
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </Box>

          {/* Bottom Buttons */}
          <Box className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white p-4 space-y-3 border-t">
            <Button fullWidth size="large"  variant="contained" className="bg-blue-500 text-white">ส่งให้ที่ปรึกษา</Button>
            <Button fullWidth size="large" disabled className="bg-gray-400 text-white">ยื่นใบคำร้อง</Button>
          </Box>

          {/* ✅ Modal รายละเอียดตามรายการจริง */}
          <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
            {selectedTask && (
              <Box className="p-6 space-y-4">
                <Typography className="text-center font-bold text-lg">{selectedTask.name}</Typography>
                <Typography className="text-center text-sm text-gray-500">
                  อัพเดตล่าสุดเมื่อ 11 พฤษจิกายน พ.ศ. 2568
                </Typography>

                <Box className="grid grid-cols-2 gap-4 mt-4">
                  {taskDetails[selectedTask.name]?.map((item, idx) => (
                    <Box key={idx}>
                      <Typography className="text-gray-500 text-sm">{item.label}</Typography>
                      <Typography className="font-semibold">{item.value}</Typography>
                    </Box>
                  ))}
                </Box>

                <Button fullWidth onClick={confirmTask} className="bg-blue-500 text-white mt-6">
                  ยืนยัน
                </Button>
              </Box>
            )}
          </Dialog>

        </Box>
      </Box>
    </ThemeProvider>
  );
}

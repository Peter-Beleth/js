function updateTime() {
    // สร้าง object วันที่ปัจจุบัน
    const now = new Date();

    // ดึงชั่วโมง นาที วินาที และแปลงเป็น string ที่มี 2 หลัก (ถ้า 1 หลักจะเติม 0 ข้างหน้า)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    // รวมเป็นรูปแบบ HH:MM:SS
    const timeString = `${hours}:${minutes}:${seconds}`;

    // แสดงผลใน element ที่มี id="clock"
    document.getElementById('clock').textContent = timeString;
}

// สั่งให้ updateTime() ทำงานทุก 1 วินาที (1000 ms)
setInterval(updateTime, 1000);

// เรียก updateTime() ทันทีเมื่อโหลดหน้าเว็บ เพื่อแสดงเวลาทันที
updateTime();

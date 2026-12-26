let ฐานข้อมูล = [];

// 1. ดึงข้อมูลคำศัพท์จากไฟล์ dictionary.json
fetch('ฐานข้อมูล.json')
    .then(response => response.json())
    .then(data => {
        ฐานข้อมูล = data;
        console.log("ดึงข้อมูล ได้:", ฐานข้อมูล.length, "คำ");
    })
    .catch(error => {
        console.error("เกิดข้อผิดพลาดในการโหลด ฐานข้อมูล.json:", error);
        document.getElementById('outputText').innerText = "ไม่สามารดึงข้อมูลได้ (กรุณารันผ่าน Live Server)";
    });

// 2. เมื่อกดปุ่ม "แปลภาษา"
document.getElementById('translateBtn').addEventListener('click', function() {
    const input = document.getElementById('inputText').value.trim();
    const direction = document.getElementById('direction').value;
    const outputText = document.getElementById('outputText');
    const pronounceText = document.getElementById('pronounceText');

    // ล้างข้อความเก่า
    pronounceText.innerText = "";

    if (input === "")
         {
        outputText.innerText = "พิมพ์คำที่ต้องการแปล";
        return;
    }

    let found = null;

    // 3. ค้นหาคำศัพท์ตามทิศทางที่เลือก
    if (direction === "th-to-ksw") {
        // แปลจาก ไทย -> กะเหรี่ยงสะกอ
        found = ฐานข้อมูล.find(item => item.th === input);
        if (found) {
            outputText.innerText = found.ksw;
            pronounceText.innerText = "คำอ่าน: " + found.pronounce;
        } else {
            outputText.innerText = "ไม่มีคำศัพท์นี้ในระบบ";
        }
    } else {
        // แปลจาก กะเหรี่ยงสะกอ -> ไทย
        found = ฐานข้อมูล.find(item => item.ksw === input || item.pronounce === input);
        if (found) {
            outputText.innerText = found.th;
            pronounceText.innerText = "ภาษากะเหรี่ยง: " + found.ksw + " (" + found.pronounce + ")";
        } else {
            outputText.innerText = "ไม่มีคำศัพท์นี้ในระบบ";
        }
    }
});
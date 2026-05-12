//เรียกใช้โมดูล http ที่มากับ Node.js
const http = require("http");

// กำหนดพอร์ตที่ server จะเปิดใช้งาน
const port = 3030;

// สร้างข้อมูลเมนูเก็บไว้ในตัวแปรกลาง เพื่อให้เรียกใช้ได้ง่าย
const menu = [
  // รายการเมนูที่ 1
  { name: "ข้าวผัด", price: 50, id: 1 }, // รายการเมนูที่ 2
  { name: "ผัดกระเพรา", price: 60, id: 2 }, // รายการเมนูที่ 3
  { name: "ส้มตำ", price: 40, id: 3 }, // รายการเมนูที่ 4
  { name: "เสต็ก", price: 120, id: 4 }, // รายการเมนูที่ 5
  { name: "ตำหลวงพระบางแซลมอน", price: 320, id: 5 }, // รายการเมนูที่ 6
  { name: "โอโทโร่", price: 500, id: 6 }, // รายการเมนูที่ 7
  { name: "แกงกะหรี่หมูทอด", price: 80, id: 7 },
];

// สร้าง server สำหรับรับ request และส่ง response กลับไป
const server = http.createServer((req, res) => {
  // แสดง path และ method ใน terminal เพื่อใช้เช็คตอนมี request เข้ามา
  console.log(`${req.url}, ${req.method}`); // เช็คก่อนว่า request นี้เป็นแบบ GET หรือไม่

  if (req.method === "GET") {
    // ถ้าเข้าหน้าแรก "/" ให้ส่งข้อความต้อนรับกลับไป
    if (req.url === "/") {
      // กำหนด status code และ content type ของ response
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" }); // ส่งข้อความกลับไปที่ browser
      res.end("Welcome to Generation Thailand"); // จบการทำงานของ request นี้ทันที
      return;
    } // ถ้าเข้าที่ "/menus" ให้ส่งข้อมูลเมนูทั้งหมดกลับไป

    if (req.url === "/menus") {
      // กำหนด status code และบอกว่า response เป็น JSON
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" }); // แปลง array ของเมนูเป็น JSON string แล้วส่งกลับไป
      res.end(JSON.stringify(menu)); // จบการทำงานของ request นี้ทันที
      return;
    } // ถ้าเข้าที่ "/randomMenu" ให้สุ่มเมนู 1 รายการกลับไป

    if (req.url === "/randomMenu") {
      // สุ่มเลข index ตั้งแต่ 0 ไปจนถึงจำนวนเมนู - 1
      const randomIndex = Math.floor(Math.random() * menu.length); // ดึงเมนูตามตำแหน่งที่สุ่มได้
      const randomMenu = menu[randomIndex]; // กำหนด status code และบอกว่า response เป็น JSON

      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" }); // ส่งข้อมูลเมนูที่สุ่มได้กลับไป
      res.end(JSON.stringify(randomMenu)); // จบการทำงานของ request นี้ทันที
      return;
    }
  } // ถ้า path ไม่ตรงกับที่กำหนดไว้ ให้ส่ง 404 กลับไป

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); // ส่งข้อความแจ้งว่าไม่พบหน้า
  res.end("Not Found");
});

// สั่งให้ server เริ่มฟังที่พอร์ต 3030
server.listen(port, () => {
  // แสดงข้อความใน terminal เมื่อ server เริ่มทำงานสำเร็จ
  console.log(`Server is running on port ${port}`);
});

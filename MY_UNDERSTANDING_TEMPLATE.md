# My Understanding

## Submission Links

**Loom Video (must be set to public — anyone with the link):**
[paste your Loom video URL here]

---

## Questions

Answer each question in your own words. There are no trick questions.

The goal is not a perfect answer — it is an honest one. Write as if you are explaining to a friend who has never used Express. Completing this will prepare you for your video walkthrough.

Do not copy from documentation, your code comments, or AI output. If you are unsure about something, write what you do understand and note where the gap is.

---

**1. What does each HTTP method in your API mean — GET, POST, PUT or PATCH, and DELETE? Why do we use different methods instead of just using POST for everything?**

_Your answer:_

---1.HTTP method GET ใช้ดึงข้อมูลจากฐานข้อมูล
---2.HTTP method POST ใช้เพิ่มข้อมูลในฐานข้อมูล
---3.HTTP method PUT ใช้แก้ไขข้อมูลในฐานข้อมูล
---4.HTTP method DELETE ใช้ลบข้อมูลในฐานข้อมูล
---ที่ใช้postอย่างเดียวไม่ได้เพราะว่าแต่ละ metohd มีหน้าที่ต่างกัน เพราะแต่ละ method มีการร้องขอที่ต่างกันว่าจะเรียกดูข้อมูล อัพเดตหรือแก้ไข
**2. What is `express.json()` and what would happen if you left it out?**

_Your answer:_

---1. express.json เป็น middleware ที่แปลง jsonที่เป็นข้อมูลจาก database ให้เป็น javascript object เพื่อนำมาเขียนใน backend
express.json() จะทำงานก่อนที่เส้นทาง (route) จะถูกเรียกใช้ เพื่อให้ข้อมูลที่เข้ามาใน req.body สามารถถูกอ่านและใช้งานได้ทันทีใน backend

**3. What is the difference between `req.body`, `req.params`, and `req.query`? Give a real example from your API for each one.**

_Your answer:_

---1.req.body คือการเข้าไปดูข้อมูลที่ผู้ใช้ส่งเข้ามา ถ้าในโปรเจคนี้ฉันจะเป็นคนส่งข้อมูล json เข้าไปเพื่อเพิ่มข้อมูลในฐานข้อมูลเองโดยผ่าน api post แล้วพอผ่านตัว express.json()มันก็จะแปลงเป็น javascript object ที่สามารถดึงผ่าน req.bodyได้
---2.req.params Express จะเอาค่าที่อยู่ใน URL parameter มาเก็บไว้ใน req.params
---3.req.query ใช้เก็บค่าที่อยู่หลัง ? ใน URL

**4. What are HTTP status codes? List every status code you used in your API and explain why you chose it for that situation.**

_Your answer:_

---HTTP Status code คือ รหัสที่แสดงสถานะของ server เพื่อบอกว่า request สำเร็จไหม
---1. 200 OK ขอข้อมูลสำเร็จจาก GET
---2. 201 Created ขอเพิ่มข้อมูลสำเร็จจาก POST
---2. 400 ส่งข้อมูลไม่ครบหรือ format ผิดพลาด เช่น post ไปแล้วใส่ id ซ้ำ
---3. 404 หาข้อมูลไม่เจอ

**5. What is middleware? Describe what it does in your own words and give one example from your code.**

\_Your answer:\_middleware เป็นตัวกลางที่ทำงานก่อน request ก่อนจะไปถึง route

---1. express.json()ตัวนี้แน่นอนว่าใช้แปลงข้อมูลที่ส่งเข้ามาจาก database หรือ frontend แต่ในโปรเจคนี้คือส่งมาจากฉันเองที่เพิ่มข้อมูลไปเองซึ่งจะส่งไปในรูปแบบ JSON แล้วพอผ่าน middleware มันจะแปลงเป็น javascript object เพื่อไปใช้งานต่อที่ backend

**6. Why does the order of middleware matter in Express? What could go wrong if it were in the wrong order?**

\_Your answer:ลำดับของ middleware มีความสำคัญ เพราะ Express จะทำงานจากบนลงล่างตามลำดับที่เขียนไว้ ถ้าวาง middleware ผิดลำดับ request อาจถูกประมวลผลไม่ถูกต้อง เช่น ถ้าเอา express.json() ไปไว้หลัง route Express จะไม่สามารถแปลงข้อมูล JSON ที่ส่งเข้ามาได้ก่อนถึง route ทำให้ req.body เป็น undefined และไม่สามารถเข้าถึงข้อมูลที่ส่งมาได้อย่างถูกต้อง

---

**7. Walk through what happens on the server, step by step, when a POST request is sent to `/products`.**

_Your answer:_

--1Client ส่ง POST request ไปที่ /products พร้อมข้อมูลสินค้าในรูปแบบ JSON
--2Express รับ request และ express.json() จะทำการแปลง JSON
--3Request จะถูกส่งไปยัง route POST /products ที่อยู่บน server
--4ข้อมูลสินค้าที่ส่งมาจะถูกเข้าถึงผ่าน req.body
--5Server สร้างและบันทึกข้อมูลสินค้าใหม่ลงใน database หรือ array
--6Server ส่ง response กลับ จะใช้ status 201 Created ว่าสำเร็จ

**8. What is CRUD? Map each operation to the HTTP method and route you used in your API.**

_Your answer:_

---CRUD ย่อมาจาก Create, Read, Update และ Delete ซึ่งเป็น 4 การทำงานพื้นฐานที่ใช้จัดการข้อมูลใน API

Create → ใช้ POST /products สำหรับสร้างข้อมูลใหม่
Read → ใช้ GET /products สำหรับดึงข้อมูล
Update → ใช้ PUT /products/:id สำหรับแก้ไขข้อมูล
Delete → ใช้ DELETE /products/:id สำหรับลบข้อมูล

**9. How does your API respond when something goes wrong — for example, when a product with a given ID does not exist?**

_Your answer:_

---404 Not Found

**10. What was the hardest part of building this API and what did you do to get past it?**

_Your answer:_
ยากตรงที่ต้องแยก route หรือเส้นทางออกหลายๆอัน ตอนแรกไม่เข้าใจว่าแยกทำไม แต่พอไปอ่านมาคือมันจะมีไฟล์เดียวที่เป็นตัวตั้งค่า server ซึ่งในโปรเจคของฉันก็คือ index.js แล้วเราค่อยแยกเส้นทางแต่มาเรียกใช้ผ่าน index.js ส่วนที่ยากคือพวกกำหนดการตั้งค่าต่างๆเพราะยังไม่แม่นเรื่อง syntax ในการกำหนดการตั้งค่า

LOOM:https://www.loom.com/share/feffec3ae39343d09481e0b8ff47167c

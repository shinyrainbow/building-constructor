import { NextResponse } from "next/server"

export async function GET() {
  const contractHTML = `
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <style>
    @page { margin: 2cm; }
    body { font-family: 'Sarabun', 'TH Sarabun New', Arial, sans-serif; font-size: 14pt; line-height: 1.6; color: #000; }
    h1 { text-align: center; font-size: 20pt; font-weight: bold; margin-bottom: 20px; }
    h2 { font-size: 16pt; font-weight: bold; margin-top: 25px; margin-bottom: 15px; }
    h3 { font-size: 14pt; font-weight: bold; margin-top: 20px; margin-bottom: 10px; }
    p { margin: 10px 0; text-indent: 2em; text-align: justify; }
    .no-indent { text-indent: 0; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { border: 1px solid #000; padding: 8px; text-align: left; }
    th { background-color: #f0f0f0; font-weight: bold; }
    .signature { margin-top: 50px; }
    .signature-box { display: inline-block; width: 45%; text-align: center; }
    .date { margin-top: 30px; text-align: center; }
  </style>
</head>
<body>
  <h1>สัญญาจ้างพัฒนาระบบบริหารจัดการงานก่อสร้าง</h1>
  
  <p class="no-indent">สัญญาฉบับนี้ทำขึ้น ณ วันที่ ................... เดือน ................... พ.ศ. ...................</p>
  
  <p class="no-indent"><strong>ระหว่าง</strong></p>
  <p>บริษัท/ห้างหุ้นส่วน .................................................. โดย .......................................... ตำแหน่ง ........................ 
  ที่อยู่ ................................................................................................................ 
  เลขประจำตัวผู้เสียภาษี .................................. โทรศัพท์ ...............................
  ซึ่งต่อไปในสัญญานี้จะเรียกว่า <strong>"ผู้ว่าจ้าง"</strong> ฝ่ายหนึ่ง</p>
  
  <p class="no-indent"><strong>กับ</strong></p>
  <p>นาย/นาง/นางสาว .................................................. อายุ .......... ปี 
  ที่อยู่ ................................................................................................................ 
  บัตรประจำตัวประชาชนเลขที่ .................................. โทรศัพท์ ...............................
  ซึ่งต่อไปในสัญญานี้จะเรียกว่า <strong>"ผู้รับจ้าง"</strong> อีกฝ่ายหนึ่ง</p>

  <h2>ข้อ 1. วัตถุประสงค์ของสัญญา</h2>
  <p>ผู้ว่าจ้างตกลงจ้างและผู้รับจ้างตกลงรับจ้างพัฒนาระบบบริหารจัดการงานก่อสร้าง (Construction Management System) ตามรายละเอียดและเงื่อนไขที่ระบุในสัญญาฉบับนี้</p>

  <h2>ข้อ 2. ขอบเขตการพัฒนาระบบ</h2>
  <p>ผู้รับจ้างจะพัฒนาระบบบริหารจัดการงานก่อสร้างที่ประกอบด้วยฟังก์ชันหลักดังนี้:</p>
  
  <h3>2.1 เว็บไซต์สาธารณะ (Public Website)</h3>
  <p class="no-indent">• หน้าแรกพร้อมข้อมูลบริษัท</p>
  <p class="no-indent">• แสดงบริการที่ให้บริการ</p>
  <p class="no-indent">• แสดงผลงานที่ผ่านมา</p>
  <p class="no-indent">• ฟอร์มติดต่อสำหรับลูกค้า</p>
  <p class="no-indent">• รองรับ 2 ภาษา (ไทย และ อังกฤษ)</p>

  <h3>2.2 ระบบจัดการหลังบ้าน (Admin Dashboard)</h3>
  
  <table>
    <thead>
      <tr>
        <th>โมดูล</th>
        <th>รายละเอียดฟังก์ชัน</th>
        <th>จำนวนวัน</th>
        <th>ราคา (บาท)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1. ระบบจัดการพนักงาน</td>
        <td>เพิ่ม แก้ไข ลบข้อมูลพนักงาน, กำหนดตำแหน่งงาน, ค่าแรงต่อชั่วโมง, ความเชี่ยวชาญ</td>
        <td>8</td>
        <td>40,000</td>
      </tr>
      <tr>
        <td>2. ระบบจัดการโครงการ</td>
        <td>สร้างโครงการใหม่, กำหนดงบประมาณ, ระยะเวลา, มอบหมายผู้จัดการ, ติดตามความคืบหน้า</td>
        <td>10</td>
        <td>50,000</td>
      </tr>
      <tr>
        <td>3. ระบบมอบหมายงาน</td>
        <td>สร้างงาน, มอบหมายให้พนักงาน, กำหนดระดับความสำคัญ, ติดตามสถานะ, บันทึกเวลาทำงาน</td>
        <td>8</td>
        <td>40,000</td>
      </tr>
      <tr>
        <td>4. ระบบจัดการลูกค้า</td>
        <td>เพิ่มข้อมูลลูกค้า, บันทึกข้อมูลติดต่อ, จัดเก็บบันทึกย่อ, ค้นหาข้อมูล</td>
        <td>5</td>
        <td>25,000</td>
      </tr>
      <tr>
        <td>5. ระบบจัดการลีด</td>
        <td>รับข้อมูลจากเว็บไซต์, ติดตามสถานะลีด, แปลงเป็นลูกค้า, บันทึกประวัติการติดต่อ</td>
        <td>5</td>
        <td>25,000</td>
      </tr>
      <tr>
        <td>6. ระบบบันทึกเวลาทำงาน</td>
        <td>บันทึกชั่วโมงทำงาน, เชื่อมโยงกับโครงการ, คำนวณค่าแรง</td>
        <td>5</td>
        <td>25,000</td>
      </tr>
      <tr>
        <td>7. ระบบจัดการอุปกรณ์</td>
        <td>จัดเก็บข้อมูลอุปกรณ์ก่อสร้าง, ติดตามสถานะการใช้งาน, บำรุงรักษา</td>
        <td>5</td>
        <td>25,000</td>
      </tr>
      <tr>
        <td>8. ระบบ Authentication</td>
        <td>ระบบเข้าสู่ระบบ, จัดการผู้ใช้งาน, ความปลอดภัย</td>
        <td>2</td>
        <td>10,000</td>
      </tr>
      <tr>
        <td><strong>รวมทั้งหมด</strong></td>
        <td></td>
        <td><strong>48 วัน</strong></td>
        <td><strong>240,000</strong></td>
      </tr>
    </tbody>
  </table>

  <h2>ข้อ 3. เทคโนโลยีที่ใช้พัฒนา</h2>
  <p class="no-indent">• <strong>Frontend:</strong> Next.js 16, React 19, TypeScript</p>
  <p class="no-indent">• <strong>Styling:</strong> Tailwind CSS v4, shadcn/ui Components</p>
  <p class="no-indent">• <strong>ระบบจัดเก็บข้อมูล:</strong> Mock Data (สามารถเชื่อมต่อฐานข้อมูลจริงได้ในอนาคต)</p>
  <p class="no-indent">• <strong>การใช้งาน:</strong> Responsive Design (รองรับทุกอุปกรณ์)</p>

  <h2>ข้อ 4. ค่าตอบแทนและการชำระเงิน</h2>
  <p>ผู้ว่าจ้างตกลงจ่ายค่าตอบแทนให้แก่ผู้รับจ้างเป็นเงินทั้งสิ้น <strong>240,000 บาท</strong> (สองแสนสี่หมื่นบาทถ้วน) โดยแบ่งการชำระเงินออกเป็น 3 งวด ดังนี้:</p>
  
  <p class="no-indent"><strong>งวดที่ 1:</strong> 72,000 บาท (30%) เมื่อลงนามในสัญญา</p>
  <p class="no-indent"><strong>งวดที่ 2:</strong> 96,000 บาท (40%) เมื่อส่งมอบงานครั้งที่ 1 (พัฒนาเสร็จ 60% และทดสอบระบบแล้ว)</p>
  <p class="no-indent"><strong>งวดที่ 3:</strong> 72,000 บาท (30%) เมื่อส่งมอบงานครบถ้วนและผู้ว่าจ้างยอมรับงาน</p>

  <p><strong>อัตราค่าแรง:</strong> 5,000 บาทต่อวัน (Man-day)</p>
  <p><strong>ระยะเวลาพัฒนา:</strong> 48 Man-days (ประมาณ 2-3 เดือน)</p>

  <h2>ข้อ 5. ระยะเวลาการส่งมอบงาน</h2>
  <p>ผู้รับจ้างตกลงจะส่งมอบงานให้แล้วเสร็จภายในระยะเวลา <strong>90 วัน</strong> นับจากวันลงนามในสัญญา</p>

  <h3>กำหนดการส่งมอบ:</h3>
  <p class="no-indent">• <strong>สัปดาห์ที่ 1-2:</strong> ออกแบบ UI/UX และวางโครงสร้างระบบ</p>
  <p class="no-indent">• <strong>สัปดาห์ที่ 3-6:</strong> พัฒนาระบบหลังบ้าน (Dashboard) โมดูลที่ 1-4</p>
  <p class="no-indent">• <strong>สัปดาห์ที่ 7-9:</strong> พัฒนาระบบหลังบ้านโมดูลที่ 5-8 และเว็บไซต์สาธารณะ</p>
  <p class="no-indent">• <strong>สัปดาห์ที่ 10-12:</strong> ทดสอบระบบ แก้ไขข้อบกพร่อง และส่งมอบงาน</p>

  <h2>ข้อ 6. การรับประกันและบำรุงรักษา</h2>
  <p>ผู้รับจ้างรับประกันการทำงานของระบบเป็นเวลา <strong>90 วัน</strong> นับจากวันที่ส่งมอบงาน โดยจะทำการแก้ไขข้อบกพร่องที่เกิดจากการพัฒนาโดยไม่คิดค่าใช้จ่าย</p>
  
  <h3>บริการหลังการขาย:</h3>
  <p class="no-indent">• แก้ไข Bug ที่พบภายใน 90 วัน (ฟรี)</p>
  <p class="no-indent">• ให้คำปรึกษาการใช้งานระบบ (ฟรี 90 วัน)</p>
  <p class="no-indent">• การฝึกอบรมการใช้งานระบบ 1 ครั้ง</p>
  <p class="no-indent">• คู่มือการใช้งานภาษาไทย</p>

  <h2>ข้อ 7. ทรัพย์สินทางปัญญา</h2>
  <p>เมื่อชำระเงินครบถ้วนแล้ว ผู้ว่าจ้างเป็นเจ้าของซอร์สโค้ดและระบบทั้งหมด ผู้รับจ้างจะส่งมอบ Source Code พร้อมเอกสารประกอบทั้งหมด</p>

  <h2>ข้อ 8. ความลับทางการค้า</h2>
  <p>คู่สัญญาทั้งสองฝ่ายตกลงรักษาความลับของข้อมูลทั้งหมดที่ได้รับจากอีกฝ่ายหนึ่ง และจะไม่เปิดเผยข้อมูลดังกล่าวแก่บุคคลที่สามโดยไม่ได้รับอนุญาต</p>

  <h2>ข้อ 9. การเปลี่ยนแปลงและเพิ่มเติมฟังก์ชัน</h2>
  <p>หากผู้ว่าจ้างต้องการเปลี่ยนแปลงหรือเพิ่มเติมฟังก์ชันนอกเหนือจากที่ระบุในสัญญา คู่สัญญาจะต้องตกลงร่วมกันเป็นลายลักษณ์อักษรและอาจมีการปรับค่าใช้จ่ายเพิ่มเติม</p>

  <h2>ข้อ 10. การบอกเลิกสัญญา</h2>
  <p>หากฝ่ายใดฝ่ายหนึ่งผิดสัญญา อีกฝ่ายหนึ่งมีสิทธิ์บอกเลิกสัญญาได้ โดยแจ้งเป็นลายลักษณ์อักษรล่วงหน้า 15 วัน และฝ่ายที่ผิดสัญญาต้องรับผิดชอบค่าเสียหาย</p>

  <h2>ข้อ 11. การระงับข้อพิพาท</h2>
  <p>หากเกิดข้อพิพาทเกี่ยวกับสัญญานี้ คู่สัญญาตกลงให้นำข้อพิพาทมาเจรจาตกลงกันก่อน หากไม่สามารถตกลงกันได้ ให้นำความไปสู่การพิจารณาของศาลที่มีเขตอำนาจ</p>

  <p style="margin-top: 40px;">สัญญานี้ทำขึ้นเป็นสองฉบับ มีข้อความถูกต้องตรงกัน คู่สัญญาได้อ่านและเข้าใจข้อความโดยละเอียดแล้ว จึงได้ลงลายมือชื่อไว้เป็นสำคัญต่อหน้าพยาน</p>

  <div class="signature">
    <div class="signature-box" style="float: left;">
      <p>ลงชื่อ ................................. ผู้ว่าจ้าง</p>
      <p>(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</p>
      <p>วันที่ ......./......./...........</p>
    </div>
    <div class="signature-box" style="float: right;">
      <p>ลงชื่อ ................................. ผู้รับจ้าง</p>
      <p>(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</p>
      <p>วันที่ ......./......./...........</p>
    </div>
    <div style="clear: both;"></div>
  </div>

  <div class="signature" style="margin-top: 60px;">
    <div class="signature-box" style="float: left;">
      <p>ลงชื่อ ................................. พยาน</p>
      <p>(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</p>
      <p>วันที่ ......./......./...........</p>
    </div>
    <div class="signature-box" style="float: right;">
      <p>ลงชื่อ ................................. พยาน</p>
      <p>(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</p>
      <p>วันที่ ......./......./...........</p>
    </div>
    <div style="clear: both;"></div>
  </div>
</body>
</html>
  `

  return new NextResponse(contractHTML, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": 'attachment; filename="contract-construction-system.html"',
    },
  })
}

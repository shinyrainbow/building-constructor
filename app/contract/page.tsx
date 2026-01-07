"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Download, Printer } from "lucide-react"

export default function ContractPage() {
  const handleDownloadTxt = () => {
    window.open("/contract-thai.txt", "_blank")
  }

  const handleDownloadHtml = () => {
    window.open("/contract-thai.html", "_blank")
  }

  const handlePrint = () => {
    const printWindow = window.open("/contract-thai.html", "_blank")
    if (printWindow) {
      printWindow.addEventListener("load", () => {
        setTimeout(() => {
          printWindow.print()
        }, 500)
      })
    }
  }

  const handleDirectDownload = () => {
    const link = document.createElement("a")
    link.href = "/contract-thai.html"
    link.download = "สัญญาจ้างพัฒนาระบบก่อสร้าง.html"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline">← กลับหน้าแรก</Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">สัญญาจ้างพัฒนาระบบ</CardTitle>
            <CardDescription>Software Development Agreement for Construction Management System</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <p className="text-lg">
                สัญญาฉบับนี้จัดทำขึ้นสำหรับการพัฒนาระบบบริหารจัดการธุรกิจก่อสร้าง
                ครอบคลุมทั้งเว็บไซต์สาธารณะและระบบจัดการแดชบอร์ดพร้อมฟีเจอร์ครบถ้วน
              </p>

              <div className="bg-muted p-6 rounded-lg my-6">
                <h3 className="text-xl font-semibold mb-3">ขอบเขตของระบบ:</h3>
                <ul className="space-y-2">
                  <li>✓ เว็บไซต์สาธารณะ รองรับ 2 ภาษา (ไทย-อังกฤษ)</li>
                  <li>✓ ระบบจัดการพนักงาน</li>
                  <li>✓ ระบบจัดการโครงการและงบประมาณ</li>
                  <li>✓ ระบบมอบหมายงานและติดตามสถานะ</li>
                  <li>✓ ระบบจัดการลูกค้าและ Leads</li>
                  <li>✓ ระบบบันทึกเวลาทำงาน</li>
                  <li>✓ ระบบจัดการอุปกรณ์</li>
                  <li>✓ ระบบรักษาความปลอดภัย (Authentication)</li>
                </ul>
              </div>

              <div className="bg-primary/10 p-6 rounded-lg my-6 border-2 border-primary/20">
                <h3 className="text-xl font-semibold mb-4">รายละเอียดค่าใช้จ่ายและระยะเวลา:</h3>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b-2 border-primary/20">
                        <th className="text-left p-3 font-semibold">รายการ</th>
                        <th className="text-center p-3 font-semibold">Man-Days</th>
                        <th className="text-right p-3 font-semibold">ราคา (บาท)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-muted">
                        <td className="p-3">1. เว็บไซต์สาธารณะ (Bilingual)</td>
                        <td className="text-center p-3">5 วัน</td>
                        <td className="text-right p-3">25,000</td>
                      </tr>
                      <tr className="border-b border-muted">
                        <td className="p-3">2. ระบบ Authentication & User Management</td>
                        <td className="text-center p-3">3 วัน</td>
                        <td className="text-right p-3">15,000</td>
                      </tr>
                      <tr className="border-b border-muted">
                        <td className="p-3">3. ระบบจัดการพนักงาน (Employee Management)</td>
                        <td className="text-center p-3">4 วัน</td>
                        <td className="text-right p-3">20,000</td>
                      </tr>
                      <tr className="border-b border-muted">
                        <td className="p-3">4. ระบบจัดการโครงการ (Project Management)</td>
                        <td className="text-center p-3">5 วัน</td>
                        <td className="text-right p-3">25,000</td>
                      </tr>
                      <tr className="border-b border-muted">
                        <td className="p-3">5. ระบบมอบหมายงาน (Task Assignment)</td>
                        <td className="text-center p-3">4 วัน</td>
                        <td className="text-right p-3">20,000</td>
                      </tr>
                      <tr className="border-b border-muted">
                        <td className="p-3">6. ระบบจัดการลูกค้าและ Leads</td>
                        <td className="text-center p-3">4 วัน</td>
                        <td className="text-right p-3">20,000</td>
                      </tr>
                      <tr className="border-b border-muted">
                        <td className="p-3">7. ระบบบันทึกเวลาทำงาน (Time Tracking)</td>
                        <td className="text-center p-3">3 วัน</td>
                        <td className="text-right p-3">15,000</td>
                      </tr>
                      <tr className="border-b border-muted">
                        <td className="p-3">8. ระบบจัดการอุปกรณ์ (Equipment Management)</td>
                        <td className="text-center p-3">3 วัน</td>
                        <td className="text-right p-3">15,000</td>
                      </tr>
                      <tr className="border-b border-muted">
                        <td className="p-3">9. Dashboard & Analytics</td>
                        <td className="text-center p-3">4 วัน</td>
                        <td className="text-right p-3">20,000</td>
                      </tr>
                      <tr className="border-b border-muted">
                        <td className="p-3">10. UI/UX Design & Responsive Layout</td>
                        <td className="text-center p-3">5 วัน</td>
                        <td className="text-right p-3">25,000</td>
                      </tr>
                      <tr className="border-b border-muted">
                        <td className="p-3">11. Testing & Bug Fixing</td>
                        <td className="text-center p-3">5 วัน</td>
                        <td className="text-right p-3">25,000</td>
                      </tr>
                      <tr className="border-b border-muted">
                        <td className="p-3">12. Documentation & Training</td>
                        <td className="text-center p-3">3 วัน</td>
                        <td className="text-right p-3">15,000</td>
                      </tr>
                      <tr className="border-b-2 border-primary/40 font-semibold bg-primary/5">
                        <td className="p-3">รวมทั้งหมด</td>
                        <td className="text-center p-3">48 วัน</td>
                        <td className="text-right p-3">240,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 space-y-3 text-sm">
                  <p>
                    <strong>อัตราค่าบริการ:</strong> 5,000 บาท/วัน (Man-Day Rate)
                  </p>
                  <p>
                    <strong>ระยะเวลาดำเนินการ:</strong> 48 วันทำการ (ประมาณ 10-12 สัปดาห์)
                  </p>
                  <p>
                    <strong>การส่งมอบงาน:</strong> แบบเป็นระยะ (Milestone-based Delivery)
                  </p>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg my-6 border border-green-200 dark:border-green-800">
                <h3 className="text-xl font-semibold mb-3 text-green-800 dark:text-green-200">เงื่อนไขการชำระเงิน:</h3>
                <div className="space-y-2 text-green-900 dark:text-green-100">
                  <p>
                    <strong>งวดที่ 1 (30%):</strong> 72,000 บาท - เมื่อเซ็นสัญญาและเริ่มงาน
                  </p>
                  <p>
                    <strong>งวดที่ 2 (40%):</strong> 96,000 บาท - เมื่อส่งมอบงาน 50% (Milestone 1-6)
                  </p>
                  <p>
                    <strong>งวดที่ 3 (30%):</strong> 72,000 บาท - เมื่อส่งมอบงานเสร็จสมบูรณ์และทดสอบผ่าน
                  </p>
                </div>
              </div>

              <div className="bg-muted p-6 rounded-lg my-6">
                <h3 className="text-xl font-semibold mb-3">เทคโนโลยีที่ใช้:</h3>
                <ul className="space-y-1">
                  <li>• Next.js 16 (React Framework)</li>
                  <li>• TypeScript</li>
                  <li>• Tailwind CSS & shadcn/ui</li>
                  <li>• Responsive Design (ใช้งานได้ทุกอุปกรณ์)</li>
                  <li>• Mock Data (ทดสอบได้ทันที ไม่ต้องติดตั้งฐานข้อมูล)</li>
                  <li>• Optional: Database Integration (Supabase/Neon)</li>
                </ul>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg my-6 border border-blue-200 dark:border-blue-800">
                <h3 className="text-xl font-semibold mb-3 text-blue-800 dark:text-blue-200">การรับประกัน & บำรุงรักษา:</h3>
                <ul className="space-y-2 text-blue-900 dark:text-blue-100">
                  <li>✓ รับประกันคุณภาพระบบ 3 เดือน หลังส่งมอบ</li>
                  <li>✓ แก้ไข Bug ฟรี ภายในระยะเวลารับประกัน</li>
                  <li>✓ Support ทาง Email/Chat ในเวลาทำการ</li>
                  <li>✓ Documentation และคู่มือการใช้งานภาษาไทย</li>
                  <li>✓ การอบรมการใช้งานระบบ 1 วัน</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
              <Button onClick={handlePrint} variant="default" className="flex-1" size="lg">
                <Printer className="mr-2 h-5 w-5" />
                พิมพ์เป็น PDF
              </Button>
              <Button onClick={handleDownloadHtml} variant="outline" className="flex-1 bg-transparent" size="lg">
                <FileText className="mr-2 h-5 w-5" />
                เปิดสัญญา (HTML)
              </Button>
              <Button onClick={handleDirectDownload} variant="secondary" className="flex-1" size="lg">
                <Download className="mr-2 h-5 w-5" />
                ดาวน์โหลดไฟล์
              </Button>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800 mt-4">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>วิธีสร้าง PDF:</strong> คลิก "พิมพ์เป็น PDF" → เลือก "Save as PDF" หรือ "Microsoft Print to PDF" → คลิก
                "Save"
              </p>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>หมายเหตุ:</strong> สัญญาฉบับนี้เป็นแบบฟอร์มตัวอย่าง กรุณาปรับแต่งรายละเอียดให้เหมาะสมกับโครงการของคุณ
                และควรให้ทนายความตรวจสอบก่อนลงนาม ราคาและระยะเวลาสามารถปรับเปลี่ยนได้ตามความซับซ้อนของโครงการ
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

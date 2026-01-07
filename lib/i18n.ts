"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type Language = "en" | "th"

interface LanguageStore {
  language: Language
  setLanguage: (lang: Language) => void
}

export const useLanguage = create<LanguageStore>()(
  persist(
    (set) => ({
      language: "en",
      setLanguage: (language) => set({ language }),
    }),
    {
      name: "language-storage",
    },
  ),
)

export const translations = {
  en: {
    nav: {
      services: "Services",
      about: "About",
      projects: "Projects",
      contact: "Contact",
      getQuote: "Get Quote",
    },
    hero: {
      title: "Building Your Dreams",
      subtitle: "Into Reality",
      description:
        "Professional construction services with quality craftsmanship and reliable delivery. Your trusted partner for residential and commercial projects.",
      getStarted: "Get Started",
      learnMore: "Learn More",
    },
    services: {
      title: "Our Services",
      description: "Comprehensive construction solutions for all your building needs",
      items: {
        newConstruction: {
          title: "New Construction",
          description: "Custom home building and commercial construction projects from the ground up.",
        },
        renovations: {
          title: "Renovations & Remodeling",
          description: "Transform your existing space with our expert renovation and remodeling services.",
        },
        kitchenBath: {
          title: "Kitchen & Bath",
          description: "Specialized kitchen and bathroom renovations that add value and functionality.",
        },
        additions: {
          title: "Additions",
          description: "Expand your living space with seamless room additions and extensions.",
        },
        commercial: {
          title: "Commercial Projects",
          description: "Office buildings, retail spaces, and commercial property construction.",
        },
        projectManagement: {
          title: "Project Management",
          description: "End-to-end project management ensuring quality, timeline, and budget control.",
        },
      },
    },
    about: {
      title: "About Us",
      subtitle: "Professional Excellence in Construction",
      description:
        "With years of experience in the construction industry, we pride ourselves on delivering quality workmanship and exceptional customer service. Our team of skilled professionals is committed to bringing your vision to life.",
      yearsExperience: "Years Experience",
      projectsCompleted: "Projects Completed",
      happyClients: "Happy Clients",
      whyChooseUs: "Why Choose Us",
      reasons: {
        quality: {
          title: "Quality Workmanship",
          description: "We maintain the highest standards in every project we undertake.",
        },
        experienced: {
          title: "Experienced Team",
          description: "Our skilled professionals bring decades of combined experience.",
        },
        onTime: {
          title: "On-Time Delivery",
          description: "We respect your time and ensure projects are completed as scheduled.",
        },
        licensed: {
          title: "Licensed & Insured",
          description: "Fully licensed, bonded, and insured for your peace of mind.",
        },
      },
    },
    projects: {
      title: "Featured Projects",
      description: "Showcasing our completed construction projects",
      addProjects: "Add your completed projects here to showcase your work",
    },
    contact: {
      title: "Get In Touch",
      description: "Ready to start your project? Contact us today for a free consultation and quote.",
      form: {
        name: "Your Name",
        email: "Email Address",
        phone: "Phone Number",
        message: "Project Details",
        messagePlaceholder: "Tell us about your project...",
        submit: "Send Message",
        sending: "Sending...",
        success: "Message sent successfully! We'll get back to you soon.",
        error: "Failed to send message. Please try again.",
      },
      info: {
        phone: "Phone",
        email: "Email",
        address: "Address",
        hours: "Business Hours",
      },
    },
    footer: {
      description: "Professional construction services with quality craftsmanship and reliable delivery.",
      quickLinks: "Quick Links",
      services: "Services",
      followUs: "Follow Us",
      rights: "All rights reserved.",
    },
    dashboard: {
      nav: {
        overview: "Dashboard",
        employees: "Employees",
        projects: "Projects",
        tasks: "Tasks",
        clients: "Clients",
        leads: "Leads",
        timeTracking: "Time Tracking",
        equipment: "Equipment",
      },
      header: {
        title: "Construction Manager",
        myAccount: "My Account",
        signOut: "Sign Out",
      },
      welcome: "Welcome back",
      stats: {
        totalProjects: "Total Projects",
        activeProjects: "Active Projects",
        totalEmployees: "Active Employees",
        activeTasks: "Active Tasks",
        newLeads: "New Leads",
        activeProjectsDesc: "Active construction projects",
        employeesDesc: "Currently employed staff",
        tasksDesc: "Tasks in progress",
        leadsDesc: "Uncontacted inquiries",
      },
      logout: "Logout",
    },
    login: {
      title: "Welcome Back",
      subtitle: "Sign in to your account",
      email: "Email",
      password: "Password",
      signIn: "Sign In",
      signingIn: "Signing in...",
    },
  },
  th: {
    nav: {
      services: "บริการ",
      about: "เกี่ยวกับเรา",
      projects: "ผลงาน",
      contact: "ติดต่อ",
      getQuote: "ขอใบเสนอราคา",
    },
    hero: {
      title: "สร้างความฝัน",
      subtitle: "ให้เป็นจริง",
      description: "บริการก่อสร้างมืออาชีพด้วยงานฝีมือคุณภาพและการส่งมอบที่เชื่อถือได้ พันธมิตรที่คุณไว้วางใจสำหรับโครงการที่อยู่อาศัยและพาณิชย์",
      getStarted: "เริ่มต้นเลย",
      learnMore: "เรียนรู้เพิ่มเติม",
    },
    services: {
      title: "บริการของเรา",
      description: "โซลูชันการก่อสร้างครบวงจรสำหรับทุกความต้องการของคุณ",
      items: {
        newConstruction: {
          title: "ก่อสร้างใหม่",
          description: "บริการสร้างบ้านและอาคารพาณิชย์ตามแบบที่คุณต้องการ",
        },
        renovations: {
          title: "ปรับปรุงและต่อเติม",
          description: "เปลี่ยนโฉมพื้นที่ของคุณด้วยบริการปรับปรุงและต่อเติมจากผู้เชี่ยวชาญ",
        },
        kitchenBath: {
          title: "ห้องครัวและห้องน้ำ",
          description: "บริการปรับปรุงห้องครัวและห้องน้ำเฉพาะทางที่เพิ่มมูลค่าและการใช้งาน",
        },
        additions: {
          title: "ต่อเติมอาคาร",
          description: "ขยายพื้นที่ใช้สอยด้วยการต่อเติมห้องและส่วนขยายที่ลงตัว",
        },
        commercial: {
          title: "โครงการพาณิชย์",
          description: "ก่อสร้างอาคารสำนักงาน ร้านค้าปลีก และอสังหาริมทรัพย์เชิงพาณิชย์",
        },
        projectManagement: {
          title: "บริหารโครงการ",
          description: "การบริหารโครงการแบบครบวงจรที่ควบคุมคุณภาพ ระยะเวลา และงบประมาณ",
        },
      },
    },
    about: {
      title: "เกี่ยวกับเรา",
      subtitle: "ความเป็นเลิศระดับมืออาชีพในการก่อสร้าง",
      description:
        "ด้วยประสบการณ์หลายปีในอุตสาหกรรมการก่อสร้าง เราภาคภูมิใจในการส่งมอบงานฝีมือคุณภาพและบริการลูกค้าที่เป็นเลิศ ทีมงานผู้เชี่ยวชาญของเรามุ่งมั่นที่จะทำให้วิสัยทัศน์ของคุณเป็นจริง",
      yearsExperience: "ปีประสบการณ์",
      projectsCompleted: "โครงการที่สำเร็จ",
      happyClients: "ลูกค้าที่พึงพอใจ",
      whyChooseUs: "ทำไมต้องเลือกเรา",
      reasons: {
        quality: {
          title: "งานฝีมือคุณภาพ",
          description: "เรารักษามาตรฐานสูงสุดในทุกโครงการที่รับผิดชอบ",
        },
        experienced: {
          title: "ทีมมีประสบการณ์",
          description: "ผู้เชี่ยวชาญของเรามีประสบการณ์รวมหลายทศวรรษ",
        },
        onTime: {
          title: "ส่งมอบตรงเวลา",
          description: "เราเคารพเวลาของคุณและทำให้มั่นใจว่าโครงการเสร็จตามกำหนด",
        },
        licensed: {
          title: "ได้รับใบอนุญาตและประกัน",
          description: "มีใบอนุญาตครบถ้วนและมีประกันเพื่อความสงบใจของคุณ",
        },
      },
    },
    projects: {
      title: "ผลงานที่โดดเด่น",
      description: "แสดงผลงานโครงการก่อสร้างที่เสร็จสมบูรณ์",
      addProjects: "เพิ่มโครงการที่เสร็จสมบูรณ์ของคุณที่นี่เพื่อแสดงผลงาน",
    },
    contact: {
      title: "ติดต่อเรา",
      description: "พร้อมที่จะเริ่มโครงการของคุณ? ติดต่อเราวันนี้เพื่อรับคำปรึกษาและใบเสนอราคาฟรี",
      form: {
        name: "ชื่อของคุณ",
        email: "อีเมล",
        phone: "เบอร์โทรศัพท์",
        message: "รายละเอียดโครงการ",
        messagePlaceholder: "บอกเราเกี่ยวกับโครงการของคุณ...",
        submit: "ส่งข้อความ",
        sending: "กำลังส่ง...",
        success: "ส่งข้อความสำเร็จ! เราจะติดต่อกลับเร็วๆ นี้",
        error: "ส่งข้อความไม่สำเร็จ กรุณาลองอีกครั้ง",
      },
      info: {
        phone: "โทรศัพท์",
        email: "อีเมล",
        address: "ที่อยู่",
        hours: "เวลาทำการ",
      },
    },
    footer: {
      description: "บริการก่อสร้างมืออาชีพด้วยงานฝีมือคุณภาพและการส่งมอบที่เชื่อถือได้",
      quickLinks: "ลิงก์ด่วน",
      services: "บริการ",
      followUs: "ติดตามเรา",
      rights: "สงวนลิขสิทธิ์",
    },
    dashboard: {
      nav: {
        overview: "ภาพรวม",
        employees: "พนักงาน",
        projects: "โครงการ",
        tasks: "งาน",
        clients: "ลูกค้า",
        leads: "ผู้สนใจ",
        timeTracking: "บันทึกเวลา",
        equipment: "อุปกรณ์",
      },
      header: {
        title: "ระบบจัดการก่อสร้าง",
        myAccount: "บัญชีของฉัน",
        signOut: "ออกจากระบบ",
      },
      welcome: "ยินดีต้อนรับกลับ",
      stats: {
        totalProjects: "โครงการทั้งหมด",
        activeProjects: "โครงการที่ดำเนินการ",
        totalEmployees: "พนักงานทำงาน",
        activeTasks: "งานที่รอดำเนินการ",
        newLeads: "ผู้สนใจใหม่",
        activeProjectsDesc: "โครงการก่อสร้างที่กำลังดำเนินการ",
        employeesDesc: "พนักงานที่ทำงานในปัจจุบัน",
        tasksDesc: "งานที่กำลังดำเนินการ",
        leadsDesc: "ผู้สนใจที่ยังไม่ได้ติดต่อ",
      },
      logout: "ออกจากระบบ",
    },
    login: {
      title: "ยินดีต้อนรับกลับ",
      subtitle: "เข้าสู่ระบบบัญชีของคุณ",
      email: "อีเมล",
      password: "รหัสผ่าน",
      signIn: "เข้าสู่ระบบ",
      signingIn: "กำลังเข้าสู่ระบบ...",
    },
  },
}

export function useTranslation() {
  const { language } = useLanguage()
  return translations[language]
}

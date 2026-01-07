# Building Contractor Website

A professional, fully functional website for your construction business built with Next.js.

## 🚀 Quick Start

This website is ready to use! Simply customize your business information in one place and deploy.

### Customize Your Business Information

Edit the `lib/site-config.ts` file to update all your business details:

```typescript
export const siteConfig = {
  company: {
    name: "Your Company Name",           // Update with your business name
    tagline: "Your Company Tagline",     // Your main headline
    phone: "(555) 123-4567",             // Your phone number
    email: "info@yourcompany.com",       // Your email
    address: {
      street: "123 Your Street",
      city: "Your City",
      state: "ST",
      zip: "12345",
    },
  },
  business: {
    yearsInBusiness: 15,                 // Years you've been in business
    projectsCompleted: 250,              // Number of projects completed
    certifications: [                     // Your certifications
      "Licensed & Insured",
      "OSHA Certified",
      "EPA Lead-Safe Certified"
    ],
    hours: {                              // Your business hours
      weekdays: "Monday - Friday: 7:00 AM - 6:00 PM",
      saturday: "Saturday: 8:00 AM - 4:00 PM",
      sunday: "Sunday: Closed",
    },
  },
  services: [                             // Your services (add/remove as needed)
    {
      title: "New Construction",
      description: "Your service description...",
      icon: "Building2",  // Available icons: Building2, Hammer, Home, PlusCircle, Briefcase, ClipboardCheck
    },
    // Add more services...
  ],
}
```

## 📋 Features

### ✅ Fully Functional Contact Form
- Server-side form processing
- Input validation
- Success/error messaging
- Ready to integrate with email services

### ✅ Mobile Responsive
- Works perfectly on all devices
- Touch-friendly navigation
- Optimized for mobile and desktop

### ✅ Professional Design
- Clean, trustworthy aesthetic
- High-quality construction imagery
- Smooth animations and transitions

### ✅ Easy Navigation
- Smooth scrolling to sections
- Mobile menu
- Quick "Get Quote" buttons

### ✅ SEO Optimized
- Proper meta tags
- Semantic HTML
- Fast loading times

## 🔧 Adding Email Notifications

To receive emails when customers submit the contact form, edit `app/actions.ts`:

### Option 1: Use Resend (Recommended)

```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function submitContactForm(formData: FormData) {
  // ... validation code ...
  
  await resend.emails.send({
    from: 'website@yourdomain.com',
    to: 'info@yourcompany.com',
    subject: `New Contact Form Submission from ${name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Message:</strong> ${message}</p>
    `
  })
}
```

### Option 2: Use Your Email Service
Replace the console.log in `app/actions.ts` with your preferred email service (SendGrid, Mailgun, etc.)

## 🖼️ Customizing Images

Replace the placeholder images with your own:

1. Add your images to the `public` folder
2. Update the image paths in:
   - `components/hero.tsx` - Main hero image
   - `components/about.tsx` - Team/about image
   - `components/projects.tsx` - Project portfolio images

## 🎨 Customizing Colors

Edit `app/globals.css` to change your brand colors:

```css
@theme inline {
  --color-primary: your-color;
  --color-accent: your-accent-color;
  /* etc. */
}
```

## 📱 Sections

The website includes these main sections:

1. **Header** - Navigation with your company name
2. **Hero** - Eye-catching introduction with call-to-action
3. **Services** - Showcase your construction services
4. **About** - Build trust with your story and credentials
5. **Projects** - Display your completed work
6. **Contact** - Functional form for lead generation
7. **Footer** - Contact info and business hours

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Click the "Publish" button in v0
2. Connect to your Vercel account
3. Your site will be live in seconds!

### Custom Domain

After deployment, add your custom domain in your Vercel project settings.

## 📞 Support

Need help customizing your website? All the main settings are in `lib/site-config.ts` - start there!

## 📄 License

This website was created specifically for your construction business. You own all rights to use and modify it.

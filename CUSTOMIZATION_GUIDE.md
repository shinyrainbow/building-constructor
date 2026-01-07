# Website Customization Guide

This guide will help you personalize your construction website without any coding knowledge.

## Step 1: Update Your Business Information

Open the file `lib/site-config.ts` and update these fields:

### Company Details
```typescript
company: {
  name: "BuildCraft Construction",        // ← Change to your company name
  tagline: "Building Your Dreams Into Reality",  // ← Change to your tagline
  phone: "(555) 123-4567",               // ← Your phone number
  email: "info@buildcraft.com",          // ← Your email
  address: {
    street: "123 Construction Ave",       // ← Your street address
    city: "Builder City",                 // ← Your city
    state: "BC",                          // ← Your state
    zip: "12345",                         // ← Your zip code
  },
}
```

### Business Stats
```typescript
business: {
  yearsInBusiness: 15,                   // ← Years in business
  projectsCompleted: 250,                // ← Projects completed
  certifications: [                      // ← Your certifications (add/remove)
    "Licensed & Insured",
    "OSHA Certified",
    "EPA Lead-Safe Certified",
  ],
  hours: {                               // ← Your business hours
    weekdays: "Monday - Friday: 7:00 AM - 6:00 PM",
    saturday: "Saturday: 8:00 AM - 4:00 PM",
    sunday: "Sunday: Closed",
  },
}
```

### Your Services

Add, remove, or modify your services:

```typescript
services: [
  {
    title: "New Construction",           // ← Service name
    description: "Custom home building...",  // ← Service description
    icon: "Building2",                   // ← Icon (see available icons below)
  },
  // Copy and paste to add more services
]
```

**Available Icons:**
- `Building2` - Buildings and structures
- `Hammer` - Renovation and construction
- `Home` - Residential work
- `PlusCircle` - Additions and expansions
- `Briefcase` - Commercial projects
- `ClipboardCheck` - Project management

## Step 2: Add Your Photos

Replace these placeholder images with your own:

1. **Hero Image** (Main banner)
   - Add your image to the `public` folder
   - Open `components/hero.tsx`
   - Change the image filename on line 11

2. **About Image** (Team photo)
   - Add your image to the `public` folder
   - Open `components/about.tsx`
   - Change the image filename on line 48

3. **Project Images**
   - Open `components/projects.tsx`
   - Replace the placeholder images with your project photos

## Step 3: Customize Colors (Optional)

To change your brand colors:

1. Open `app/globals.css`
2. Find the `@theme inline` section
3. Update the color values:

```css
--color-primary: 28 40 57;        /* Main dark color */
--color-accent: 217 119 6;        /* Highlight color (orange) */
```

Use this tool to convert colors: https://colorizer.org/

## Step 4: Test Your Contact Form

1. Fill out the contact form on your website
2. Check the browser console to see the submission
3. To receive emails, follow the instructions in README.md

## Step 5: Deploy Your Website

1. Click the "Publish" button
2. Your website will be live!
3. Share your new website URL with customers

## Quick Tips

✅ **DO:**
- Update all business information in `lib/site-config.ts`
- Replace placeholder images with your own photos
- Test the contact form before sharing
- Add your own domain for a professional look

❌ **DON'T:**
- Edit multiple files if you're not comfortable with code
- Delete files unless you know what they do
- Forget to test on mobile devices

## Need Help?

Everything you need to customize is in these two files:
1. `lib/site-config.ts` - All your business info
2. `app/globals.css` - Colors and styling

Start with `lib/site-config.ts` and you'll have a personalized website in minutes!

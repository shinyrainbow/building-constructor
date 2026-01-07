# Construction Management System - Demo Instructions

## Login Credentials

**Email:** `admin@company.com`  
**Password:** `admin123`

## Quick Start

1. Visit the homepage at `/` to see the public construction company website
2. Click "Get Started" or go to `/login` to access the admin dashboard
3. Log in with the credentials above
4. Explore all the features!

## Features Available

### Dashboard (`/dashboard`)
- Overview of your construction business
- Key metrics: Projects, Employees, Tasks, Leads
- Recent activity feed
- Project overview

### Employees (`/dashboard/employees`)
- View all 10 employees with their details
- See roles: Admin, Manager, Employee, Contractor
- View specializations: Carpentry, Electrical, Plumbing, etc.
- View hourly rates and hire dates
- Add, edit, or delete employees (mock data - changes won't persist on refresh)

### Projects (`/dashboard/projects`)
- 3 sample construction projects
- Track status: Planning, In Progress, Completed
- Monitor budgets and actual costs
- See completion percentages
- Assign project managers
- Add, edit, or delete projects (mock data)

### Tasks (`/dashboard/tasks`)
- View assigned tasks for employees
- Track priority levels: Low, Medium, High
- Monitor task status: Pending, In Progress, Completed
- See estimated vs actual hours
- Due date tracking
- Add, edit, or delete tasks (mock data)

### Clients (`/dashboard/clients`)
- 3 sample clients (commercial and residential)
- View contact information
- Track client notes and history
- Add, edit, or delete clients (mock data)

### Leads (`/dashboard/leads`)
- 4 sample contact form submissions
- Lead status tracking: New, Contacted, Qualified, Converted
- Add internal notes
- Convert leads to clients
- Update lead status (mock data)

### Time Tracking (`/dashboard/time`)
- Track employee hours on projects
- View time entries by employee, project, and task
- See descriptions of work completed
- Add new time entries (mock data)

### Equipment (`/dashboard/equipment`)
- 3 sample equipment items
- Track equipment status: Available, In Use, Maintenance
- Monitor maintenance schedules
- See equipment assignments
- Add, edit equipment records (mock data)

## Demo Features

All data is currently **mocked** which means:
- You can interact with all features
- Forms will appear to work
- Changes won't persist after page refresh
- Console logs show what would be saved

## Next Steps

To make this a **real production system**, you would need to:

1. **Connect Supabase Database**
   - Add Supabase integration in the Connect sidebar
   - Run the SQL scripts to create tables
   - Enable Row Level Security (RLS)

2. **Set Up Authentication**
   - Configure Supabase Auth
   - Create real user accounts
   - Set up email verification

3. **Configure Environment Variables**
   - Add your actual business information in `lib/site-config.ts`
   - Update company name, contact info, services

4. **Add Real Content**
   - Replace placeholder projects with your actual projects
   - Add your real team members
   - Update services and portfolio

5. **Deploy to Vercel**
   - Click "Publish" to deploy your site
   - Connect your custom domain
   - Set up environment variables in production

## Support

For questions or issues, refer to the USER_GUIDE.md file for detailed instructions on each feature.

---

**Current Status:** Demo Mode with Mock Data  
**Login:** admin@company.com / admin123

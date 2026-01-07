# Construction Management System - User Guide

## 🚀 Getting Started

### Step 1: Connect Supabase Database

1. **In the v0 chat interface**, look for the **"Connect"** section in the left sidebar
2. Click on **"Add Integration"**
3. Select **"Supabase"** from the integration options
4. Follow the prompts to connect your Supabase account
5. The system will automatically add the required environment variables

### Step 2: Run Database Setup Scripts

Once Supabase is connected, you need to create your database tables:

1. **Navigate to the Scripts** - In your v0 project, you'll see a `scripts` folder with 3 SQL files
2. **Run them in order**:
   - `001_create_tables.sql` - Creates all database tables
   - `002_setup_rls.sql` - Sets up security policies
   - `003_seed_initial_data.sql` - Creates the admin account

3. **How to run scripts in v0**:
   - The scripts will automatically execute when you preview the app
   - Or you can manually trigger them from the scripts panel

### Step 3: Access the System

#### Public Website (Homepage)
- **URL**: `/`
- **Features**:
  - Company information
  - Services showcase
  - Contact form (automatically saves to Leads)
  - Project portfolio

#### Admin Login
- **URL**: `/login`
- **Default Credentials**:
  - Email: `admin@company.com`
  - Password: `admin123`
- **⚠️ Change this password immediately after first login!**

---

## 📊 Dashboard Overview

After logging in, you'll see the main dashboard at `/dashboard`

### Dashboard Features:
- **Quick Stats**: Total projects, employees, active tasks, pending leads
- **Active Projects**: Overview of ongoing construction projects
- **Recent Activity**: Latest updates across the system
- **Quick Actions**: Shortcuts to common tasks

---

## 👥 Employee Management

**Navigate to**: Dashboard → Employees (`/dashboard/employees`)

### What You Can Do:

#### Add New Employee
1. Click **"Add Employee"** button
2. Fill in the form:
   - **Name** (required)
   - **Email** (required)
   - **Phone**
   - **Role**: Admin, Manager, Employee, or Contractor
   - **Specialization**: Carpenter, Electrician, Plumber, etc.
   - **Hourly Rate**: For payroll tracking
   - **Status**: Active or Inactive
3. Click **"Add Employee"**

#### View Employee Details
- Click on any employee card to see full details
- View assigned tasks and projects
- See work history

#### Edit Employee
1. Click on employee to view details
2. Click **"Edit"** button
3. Update information
4. Click **"Update Employee"**

#### Delete Employee
1. Click on employee to view details
2. Click **"Delete"** button
3. Confirm deletion
   - ⚠️ This will remove all associated time entries

### Use Case Example:
*You have 10 employees - add each one with their role (foreman, carpenter, electrician, etc.) and hourly rate. This allows you to assign them to projects and track their hours.*

---

## 🏗️ Project Management

**Navigate to**: Dashboard → Projects (`/dashboard/projects`)

### What You Can Do:

#### Create New Project
1. Click **"New Project"** button
2. Fill in project details:
   - **Name** (required): "Downtown Office Building"
   - **Description**: Project scope and details
   - **Client**: Select from your client list
   - **Project Manager**: Assign an employee
   - **Start Date** & **End Date**
   - **Budget**: Total project budget
   - **Status**: Planning, In Progress, On Hold, Completed, Cancelled
   - **Completion**: 0-100% progress
3. Click **"Create Project"**

#### Track Project Progress
- View all projects with status badges
- Filter by status (active, completed, etc.)
- See budget and completion percentage
- Monitor timeline

#### View Project Details
- Click on any project card
- See full project information
- View assigned tasks
- Track budget vs actual costs

#### Update Project
1. Click on project to view details
2. Click **"Edit"** button
3. Update status, completion %, budget, etc.
4. Click **"Update Project"**

### Use Case Example:
*You get a contract to build a new house. Create a project called "Smith Residence", assign your foreman as project manager, set the budget at $250,000, and track progress from 0% to 100%.*

---

## ✅ Task Assignment & Tracking

**Navigate to**: Dashboard → Tasks (`/dashboard/tasks`)

### What You Can Do:

#### Create New Task
1. Click **"New Task"** button
2. Fill in task information:
   - **Title** (required): "Install electrical wiring"
   - **Description**: Detailed task instructions
   - **Project**: Link to a project
   - **Assigned To**: Select an employee
   - **Priority**: Low, Medium, High, Urgent
   - **Status**: Todo, In Progress, Completed, Blocked
   - **Due Date**
   - **Estimated Hours**: How long it should take
   - **Actual Hours**: Time actually spent (update as work progresses)
3. Click **"Create Task"**

#### Manage Tasks
- **View all tasks** with status and priority badges
- **Filter by status** to see what's in progress
- **Track hours** - compare estimated vs actual
- **Update status** as work progresses

#### Task Workflow:
1. Create task in "Todo" status
2. Employee starts work → change to "In Progress"
3. Track actual hours as work happens
4. Complete task → change to "Completed"

### Use Case Example:
*For the Smith Residence project, create tasks like "Pour foundation", "Frame walls", "Install plumbing". Assign each task to the appropriate specialist (concrete crew, framers, plumber) with due dates and estimated hours.*

---

## 📞 Contact Leads Management

**Navigate to**: Dashboard → Leads (`/dashboard/leads`)

### What You Can Do:

#### View Incoming Leads
- **Automatic Capture**: Every contact form submission from your website automatically creates a lead
- **Lead Information**: Name, email, phone, message, submission date
- **Status Tracking**: New, Contacted, Qualified, Unqualified

#### Process Leads
1. Click on a lead to view details
2. Read their inquiry message
3. Add **internal notes** (not visible to customer):
   - "Called on 1/15, interested in kitchen remodel"
   - "Sent estimate via email"
4. Update **status**:
   - **New** → just received
   - **Contacted** → you've reached out
   - **Qualified** → good prospect, ready to become client
   - **Unqualified** → not a good fit

#### Convert Lead to Client
1. When a lead becomes a customer
2. Click **"Convert to Client"** button
3. Lead moves to Clients section
4. You can now create projects for them

### Use Case Example:
*Someone fills out your website contact form asking about a bathroom renovation. It appears in your Leads dashboard. You call them, add notes about their budget and timeline, mark as "Qualified", then convert them to a Client and create a project.*

---

## 🤝 Client Management

**Navigate to**: Dashboard → Clients (`/dashboard/clients`)

### What You Can Do:

#### Add New Client
1. Click **"Add Client"** button
2. Fill in client information:
   - **Name** (required)
   - **Email**
   - **Phone**
   - **Address**
   - **Company** (if commercial client)
   - **Notes**: Preferences, payment terms, etc.
3. Click **"Add Client"**

Or **convert a qualified lead** to automatically create a client

#### Manage Clients
- View all clients with contact information
- Search clients by name
- See all projects for each client
- Add notes about client preferences

#### Client Workflow:
1. Lead comes in from website
2. You contact and qualify them
3. Convert to Client
4. Create projects for them
5. Maintain client history for repeat business

### Use Case Example:
*Mrs. Johnson was a lead who became a client. You completed her kitchen remodel project. Six months later she calls for a deck addition. Since she's already in your Clients list, you just create a new project and link it to her.*

---

## ⏱️ Time Tracking

**Navigate to**: Dashboard → Time Tracking (`/dashboard/time`)

### What You Can Do:

#### Track Employee Hours
- Log hours worked by employees on specific projects
- Track dates and duration
- Link to tasks for detailed tracking
- Calculate payroll based on hourly rates

#### Add Time Entry
1. Select **employee**
2. Select **project**
3. Select **task** (optional)
4. Enter **date worked**
5. Enter **hours worked**
6. Add **notes** about work performed

### Use Case Example:
*Your electrician worked 8 hours on Monday installing wiring for the Smith project. Log this time entry so you can track labor costs against the project budget and calculate payroll.*

---

## 🚜 Equipment Management

**Navigate to**: Dashboard → Equipment (`/dashboard/equipment`)

### What You Can Do:

#### Track Construction Equipment
- Maintain inventory of tools and machinery
- Track purchase dates and costs
- Monitor maintenance schedules
- Assign equipment to projects

#### Add Equipment
1. Enter equipment name
2. Track serial numbers
3. Record purchase information
4. Set maintenance reminders
5. Note current location/assignment

### Use Case Example:
*You own a concrete mixer, two work trucks, and various power tools. Track them in the system so you know what equipment is available, when maintenance is due, and which job site each item is at.*

---

## 🔄 Complete Workflow Example

### Scenario: New Kitchen Remodel Project

1. **Lead Comes In**
   - Customer fills contact form on your website
   - Lead automatically appears in `/dashboard/leads`

2. **Qualify the Lead**
   - Review lead details
   - Call customer (add notes: "Budget: $30k, Timeline: 3 months")
   - Mark status as "Qualified"

3. **Convert to Client**
   - Click "Convert to Client"
   - Client now in `/dashboard/clients`

4. **Create Project**
   - Go to `/dashboard/projects`
   - Create "Johnson Kitchen Remodel"
   - Budget: $30,000
   - Assign project manager
   - Status: Planning

5. **Add Team Members**
   - Go to `/dashboard/employees`
   - Ensure you have carpenter, electrician, plumber added

6. **Break Down Tasks**
   - Go to `/dashboard/tasks`
   - Create tasks:
     - "Demo existing kitchen" → assign to general labor crew
     - "Install new cabinets" → assign to carpenter
     - "Update electrical" → assign to electrician
     - "Install plumbing fixtures" → assign to plumber
   - Set due dates and estimated hours for each

7. **Track Progress**
   - As work happens, update task status
   - Log time entries for payroll
   - Update project completion percentage
   - Monitor budget vs actual costs

8. **Complete Project**
   - Mark all tasks as "Completed"
   - Update project status to "Completed"
   - Set completion to 100%
   - Customer is happy, may hire you again!

---

## 🎨 Customize Your Website

### Update Company Information

Edit the file: `lib/site-config.ts`

```typescript
export const siteConfig = {
  company: {
    name: "Your Construction Company Name",
    tagline: "Your Company Slogan",
    email: "info@yourcompany.com",
    phone: "(555) 123-4567",
    address: "123 Main St, Your City, State 12345"
  },
  
  services: [
    {
      title: "Residential Construction",
      description: "Custom homes and renovations"
    },
    // Add your actual services
  ]
}
```

### Add Your Completed Projects

Edit: `components/projects.tsx`

Add your real project portfolio with images and descriptions to showcase your work.

---

## 🔒 Security Best Practices

### 1. Change Default Password
- Login with `admin@company.com` / `admin123`
- Go to Settings (coming soon) or update in database
- **Change immediately!**

### 2. Create Individual Employee Accounts
- Don't share the admin account
- Create accounts for managers who need system access
- Use appropriate role permissions

### 3. Regular Backups
- Your data is stored in Supabase
- Supabase automatically backs up your database
- Download important project data regularly

### 4. Secure Your Environment Variables
- Keep your Supabase keys private
- Never share them publicly
- Rotate keys if compromised

---

## 📱 Mobile Access

- The entire system is mobile-responsive
- Access from phone or tablet
- View projects and tasks on job sites
- Update progress from anywhere

---

## 🆘 Common Issues & Solutions

### Can't Login
- Verify Supabase is connected
- Check that database scripts have run
- Confirm email: `admin@company.com` password: `admin123`

### Contact Form Not Saving Leads
- Ensure Supabase integration is active
- Check database `contact_leads` table exists

### Employee Not Showing in Dropdowns
- Verify employee status is "Active"
- Refresh the page

### Project Budget Not Tracking
- Manually update as expenses occur
- Link tasks to projects for better tracking

---

## 🚀 Next Steps

1. **Connect Supabase** (most important!)
2. **Run database scripts** to create tables
3. **Login** with default credentials
4. **Add your 10 employees** with roles and rates
5. **Add existing clients** to the system
6. **Create current projects** you're working on
7. **Break projects into tasks** and assign to employees
8. **Update your website** with real company info and photos
9. **Start tracking** leads, time, and progress daily

---

## 💡 Tips for Success

- **Daily Updates**: Update task status and project completion daily
- **Weekly Reviews**: Review all active projects every Monday
- **Track Everything**: Log all hours for accurate payroll and project costing
- **Follow Up Fast**: Check leads dashboard daily and respond quickly
- **Use Notes**: Add detailed notes on clients, projects, and tasks
- **Stay Organized**: Archive completed projects to keep dashboard clean

---

## 📞 Need Help?

- Check the `CUSTOMIZATION_GUIDE.md` for editing tips
- Review `README.md` for technical details
- All code is in your v0 workspace for customization

---

**Ready to manage your construction business more efficiently!** 🏗️

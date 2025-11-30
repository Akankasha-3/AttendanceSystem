# Quick Start Guide - Get Running in 5 Minutes

## Prerequisites
- Node.js 18+ (download from nodejs.org)
- Supabase account (free at supabase.com)

## Step-by-Step Setup

### Step 1: Create Supabase Project (2 minutes)
1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with GitHub or email
4. Create new project (any region)
5. Wait for setup (shows green checkmark when ready)

### Step 2: Get Your Credentials (1 minute)
1. In Supabase dashboard, go to **Settings → API**
2. Copy these two values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxx.supabase.co`)
   - **anon/public key** (long string starting with `eyJ...`)
3. Keep them safe

### Step 3: Clone & Setup Project (2 minutes)
```bash
# Clone project
git clone <repository-url>
cd employee-attendance-system

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

### Step 4: Add Credentials to .env
Open `.env` file and add your Supabase values:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 5: Start Development Server
```bash
npm run dev
```

**That's it!** Open `http://localhost:5173` in your browser.

---

## 🎯 First Steps in the App

### Create Your First Account

1. **Click "Get Started"** on homepage
2. **Fill the signup form:**
   - Name: `John Doe`
   - Email: `john@company.com`
   - Password: `anypassword123`
   - Employee ID: `EMP001`
   - Department: `Engineering`
   - Role: Select `Employee`
3. **Click "Create Account"**
4. **You're in!** You'll see Employee Dashboard

### Try It Out

**As Employee:**
1. Click **"Check In"** button
2. You'll see status change to "Present" or "Late"
3. Wait a few seconds, click **"Check Out"**
4. You'll see hours calculated
5. Scroll down to see history
6. Click **"Sign Out"** in top right

### Create a Manager Account

1. Click "Sign Out"
2. Click "Sign In"
3. Then click "Don't have an account? Sign up"
4. Fill form again but:
   - Email: `manager@company.com`
   - Employee ID: `MGR001`
   - Role: Select `Manager`
5. **Click "Create Account"**
6. You'll see **Manager Dashboard** with team statistics

### Manager Features

1. See **"Total Employees"** card
2. See **"Present Today"** card
3. Scroll to **"Attendance Records"** table
4. Try **filters:**
   - Filter by Status → "Present"
   - Filter by Date → pick a date
5. Click **"Export CSV"** to download data
6. Open CSV in Excel

---

## 📱 Test Different Scenarios

### Scenario 1: Multiple Employees
Create several employee accounts with different times:
- Morning person: Check in at 8:00 AM → "Present"
- Late arrival: Check in at 9:15 AM → "Late"
- Check their records on manager dashboard

### Scenario 2: Monthly View
- Create attendance records over several days
- Check monthly summary statistics
- Verify hours calculations are correct

### Scenario 3: Filter & Export
- Manager filters by "Late" status
- Select all late arrivals
- Export to CSV
- Open in Excel to verify data

---

## 🐛 Common Issues & Solutions

### "Cannot find module '@supabase/supabase-js'"
```bash
npm install @supabase/supabase-js
```

### "Missing environment variable"
- Check `.env` file exists
- Check both variables are set
- Restart dev server: `npm run dev`

### Page shows blank / no styles
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### "Cannot check in twice"
- This is by design! Only 1 record per user per day
- Check out first, or it becomes next day to check in again

### Database connection error
- Verify `.env` has correct values
- Check Supabase project is active in dashboard
- Try refreshing page

---

## 📚 What to Read Next

1. **README.md** - Full feature documentation
2. **IMPLEMENTATION_GUIDE.md** - How everything works
3. **TECH_STACK_EXPLAINED.md** - Technology breakdown

---

## 🚀 Production Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (easiest)
1. Push code to GitHub
2. Go to vercel.com
3. Click "Import Project"
4. Select your GitHub repo
5. Add environment variables
6. Click "Deploy"
7. Your app is live!

### Add Environment Variables in Vercel
In Vercel dashboard:
1. Go to project settings
2. Environment Variables
3. Add:
   - `VITE_SUPABASE_URL=...`
   - `VITE_SUPABASE_ANON_KEY=...`
4. Redeploy

---

## 💡 Tips

- **Use the same email/password** for your test accounts if you forget
- **Manager can see all data** but can't modify anything (intentional)
- **Employees can only see their own data** (security by RLS)
- **Check-in before 9 AM** = Present, **9 AM or later** = Late
- **Export CSV** works even with filters applied

---

## 📞 Need Help?

### Errors in console (F12)?
1. Open Developer Tools (F12)
2. Click "Console" tab
3. Look for red errors
4. Google the error message

### Database not working?
1. Check Supabase dashboard
2. Go to SQL Editor
3. Run: `SELECT * FROM users;`
4. Should see your accounts

### Still stuck?
1. Check README.md troubleshooting section
2. Review TECH_STACK_EXPLAINED.md
3. Check Supabase documentation at supabase.com/docs

---

## ✅ Success Checklist

- [ ] Created Supabase project
- [ ] Copied credentials to `.env`
- [ ] Ran `npm install`
- [ ] Ran `npm run dev`
- [ ] App opens at localhost:5173
- [ ] Created employee account
- [ ] Clicked check in
- [ ] Created manager account
- [ ] Can see manager dashboard
- [ ] Can export CSV

When all ✅, you're ready to customize and deploy!

---

**Congratulations! You now have a production-ready attendance system!** 🎉

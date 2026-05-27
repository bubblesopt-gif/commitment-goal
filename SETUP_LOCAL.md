# Free File Wizard - Local Setup Guide

## Prerequisites

- Node.js 16+ and npm
- Git installed
- Supabase account (database already provisioned)

## Environment Variables

Create a `.env` file in the root directory with these values:

```
VITE_SUPABASE_URL=https://vfyzkpetyaijdubkxqny.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZmeXprcGV0eWFpamR1Ymt4cW55Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2NTEyMzQsImV4cCI6MjA5NTIyNzIzNH0.aFh4JiP3dg9mE2ipJnPLP1tCUjfIO_fqm6P00U_592Q
```

These are already configured in the project's `.env` file.

## Setup Steps

1. **Clone the Repository**
   ```bash
   git clone <your-repo-url>
   cd free-file-wizard
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

4. **Build for Production**
   ```bash
   npm run build
   ```

## Database

All database tables are automatically synced with Supabase:

### Tables Created
- `user_accounts` - User profiles, codes, auth
- `user_actions` - Action logging and tracking
- `user_suggestions` - Intelligent suggestions/reminders
- `user_submissions` - Game/website/database submissions
- `feedback` - User feedback collection
- `reviews` - Platform reviews
- `sandbox_features` - Testing features
- `sandbox_feedback` - Testing feedback
- `admin_posts` - Admin announcements
- `tool_analytics` - Tool usage analytics
- `ad_partners` - Partner accounts
- `ad_impressions` - Ad metrics
- `withdrawal_requests` - Payment requests
- `community_submissions` - Community tools
- `sandbox_sessions` - Testing sessions

### Security
- All tables have Row Level Security (RLS) enabled
- Policies are configured for data protection
- Service role has full access for admin operations
- Authenticated users access only their own data

## Admin Panel

**Local Usage:**
1. Visit `http://localhost:5173/admin.html`
2. Login with your admin credentials
3. Click the "Download" button to save the admin panel
4. Use the downloaded HTML file on any machine

**Features:**
- 15 management tabs
- Real-time dashboard
- User account management
- Submission review system
- Analytics and reporting
- Auto-refresh every 30 seconds

## Edge Functions

Supabase Edge Functions are automatically deployed:

- `user-auth` - Account management, code names, sign-up/sign-in
- `admin-auth` - Admin operations and user management
- `send-feedback` - Feedback submission
- `send-feedback-email` - Email notifications
- `manage-submissions` - Tool submissions
- `manage-withdrawals` - Payment processing
- `sandbox-deploy` - Testing deployments
- `extract-audio` - Audio extraction utility

## Mobile Optimization

The platform is fully responsive:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (480px - 767px)
- Small Mobile (<480px)

No zoom needed on mobile devices.

## Testing

1. **Landing Page** - Start at landing page (auto-shown first visit)
2. **Account Creation** - Create account with code name
3. **Tool Submission** - Submit a game/website/database
4. **Partner Program** - Join ads program and earn
5. **Withdrawals** - Request $100+ withdrawal
6. **Admin Panel** - Manage users and submissions

## Troubleshooting

### Database Connection Issues
- Verify `.env` variables are correct
- Check Supabase dashboard for table status
- Ensure RLS policies are enabled

### Edge Function Errors
- Check Supabase Edge Functions logs
- Verify all environment variables are set
- Check CORS headers are properly configured

### Mobile Issues
- Clear browser cache
- Use Chrome DevTools device emulation
- Test on actual device for accurate feedback

## Deployment

### Production Deployment
```bash
npm run build
```

Then deploy the `dist` folder to your hosting:
- Netlify
- Vercel
- GitHub Pages
- Traditional web server

### GitHub Auto-Sync
The project automatically syncs with Supabase when pushed to GitHub.

Configure in Supabase Dashboard:
1. Go to Project Settings > GitHub
2. Connect your GitHub account
3. Enable auto-sync for migrations

## Support

For issues or questions:
- Email: prospertaku098@gmail.com
- Instagram: @jeepsyintel
- Twitter X: @JeepsyTech
- Facebook: /JeepsyTech

## License

MIT License - See LICENSE file for details

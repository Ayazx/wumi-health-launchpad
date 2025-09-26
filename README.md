# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/36380c3e-8095-479a-b314-dfc18222851d

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/36380c3e-8095-479a-b314-dfc18222851d) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Supabase (Authentication & Database)

## Authentication

This project uses Supabase for authentication. Users can sign up and sign in using:
- Email and password
- Google OAuth (requires Google provider to be enabled in Supabase dashboard)

The `/dashboard` route is protected and requires authentication to access.

### Setting up Google OAuth

To enable Google sign-in:
1. Go to your Supabase project dashboard
2. Navigate to Authentication > Providers
3. Enable the Google provider
4. Configure your Google OAuth credentials
5. Add your domain to the allowed redirect URLs

## Forms & Data Collection

The project includes:
- **Request Demo Form**: Collects user information for demo requests
- **Waitlist Form**: Allows users to join the product waitlist

Both forms include:
- Form validation and honeypot spam protection
- Data storage in Supabase tables (`demo_requests`, `waitlist`)
- Optional Zapier webhook integration (set `VITE_ZAPIER_WEBHOOK_URL`)
- Google Analytics event tracking for form submissions

## Analytics & Tracking

The project includes Google Analytics 4 (GA4) integration:
- Automatic page view tracking on route changes
- Custom event tracking for user interactions
- Events tracked: `sign_up`, `login`, `request_demo_submitted`, `join_waitlist_submitted`, `contact_message_submitted`, `chatbot_opened`, `chatbot_message_sent`

### Setting up GA4

1. Create a Google Analytics 4 property
2. Get your Measurement ID (G-XXXXXXXXXX)
3. Set the `VITE_GA_MEASUREMENT_ID` environment variable
4. Analytics will automatically initialize when the environment variable is present

## Chatbot Integration

The project supports AI chatbot integration with either Crisp or Tidio:
- Automatically identifies authenticated users with email and name
- Tracks chatbot interactions in Google Analytics
- Loads conditionally based on environment variables

### Setting up Crisp Chat

1. Create a Crisp account at https://crisp.chat
2. Get your Website ID from the Crisp dashboard
3. Set the `VITE_CRISP_WEBSITE_ID` environment variable
4. The chatbot will automatically load and identify logged-in users

### Setting up Tidio Chat

1. Create a Tidio account at https://tidio.com
2. Get your Public Key from the Tidio dashboard
3. Set the `VITE_TIDIO_PUBLIC_KEY` environment variable
4. The chatbot will automatically load and identify logged-in users

**Note:** Only set one chatbot provider environment variable. Crisp takes priority if both are set.

## Environment Variables

Optional environment variables:
- `VITE_ZAPIER_WEBHOOK_URL`: Webhook URL for Zapier integration
- `VITE_GA_MEASUREMENT_ID`: Google Analytics 4 Measurement ID for tracking
- `VITE_CRISP_WEBSITE_ID`: Crisp chat widget Website ID
- `VITE_TIDIO_PUBLIC_KEY`: Tidio chat widget Public Key

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/36380c3e-8095-479a-b314-dfc18222851d) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

# Sendbird UIKit Polls Sample

A sample app demonstrating the Polls feature using Sendbird UIKit for React.

## Setup

1. Install dependencies

```bash
npm install
```

2. Create a `.env` file in the project root

```
VITE_APP_ID=<Sendbird App ID>
VITE_USER_ID=<User ID>
VITE_NICKNAME=<Nickname>
VITE_ACCESS_TOKEN=<Access Token>
```

You can find your Sendbird App ID on the [Sendbird Dashboard](https://dashboard.sendbird.com).

### Allow the sample to connect
New Sendbird applications block the following by default. Turn on what you need in a **test application**.

In the [Sendbird Dashboard](https://dashboard.sendbird.com), select your application, go to **Settings > Application > Security**, and change:

1. **Access token permission**: to log in with only a user ID, remove `VITE_ACCESS_TOKEN` from `.env` and select **Read & Write**. You don't need this if you set an access token.
2. **Access control list**: turn on **Allow retrieving user list**, so the sample can show users to invite.

Select **Save** in each section.

A user who has been issued a token always needs it, so to log in without a token, use a user ID that has none.

> **Warning**: With these settings, anyone who has your application ID can log in as any user who has no token, and can list your users. Don't use them in production. Select **Deny login**, turn off **Allow retrieving user list**, and authenticate users with a token.

## Build with Claude Code or Codex

The [Sendbird Client Plugin](https://tools.docs.sendbird.com/plugins/client) is Sendbird's official plugin for Claude Code and Codex. It adds Sendbird Chat, UIKit, and Calls (1-to-1 voice and video calls) to iOS, Android, React, and React Native apps, writing code from Sendbird documentation and the Sendbird SDK installed in your project. Its source is at [sendbird/sendbird-client-plugin](https://github.com/sendbird/sendbird-client-plugin).

The [Sendbird CLI plugin](https://tools.docs.sendbird.com/plugins/cli) signs you in to Sendbird and manages your apps, users, and channels, and the Client Plugin can take the App ID from the app you choose there. The CLI plugin needs Node.js 22.23.4 or a later 22.x release, or 24.22.1 or a later 24.x release, and its setup installs the Sendbird CLI with npm if it is missing.

In Claude Code:

```bash
claude plugin marketplace add sendbird/sendbird-plugins
claude plugin install sendbird-client@sendbird
claude plugin install sendbird-cli@sendbird
```

Open this sample's folder in a new session and run `/sendbird-cli:sendbird-setup` to sign in and choose your app. Then ask for a feature, for example "restyle the channel list with our brand colors".

In Codex:

```bash
codex plugin marketplace add sendbird/sendbird-plugins
codex plugin add sendbird-client@sendbird
codex plugin add sendbird-cli@sendbird
```

Start a new session. When Codex shows **Hooks need review**, choose **Review hooks**, check what each hook runs, and press `t` to trust them. Then call `$sendbird-cli:sendbird-setup` in this sample's folder to sign in and choose your app, and ask for a feature, for example "restyle the channel list with our brand colors".

The Client Plugin runs local shell scripts as hooks. Review [What runs on your machine](https://github.com/sendbird/sendbird-client-plugin#what-runs-on-your-machine) before installing.

## Available Scripts

### `npm start`

Starts the development server. Open [http://localhost:3000](http://localhost:3000) to view the app.

### `npm run build`

Builds the production bundle into the `dist/` folder.

### `npm run preview`

Previews the production build locally. Use after running `npm run build`.

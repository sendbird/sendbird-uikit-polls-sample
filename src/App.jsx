import "./App.css";
import React, { useEffect, useState } from "react";
import SendBirdProvider from "@sendbird/uikit-react/SendbirdProvider";
import "@sendbird/uikit-react/dist/index.css";
import CustomizedApp from "./CustomizedApp.jsx";
import SendbirdChat from "@sendbird/chat";
import { GroupChannelModule } from "@sendbird/chat/groupChannel";
import useSampleLogin, { userListQuery } from "./useSampleLogin.jsx";

const APP_ID = import.meta.env.VITE_APP_ID;

export default function App() {
  const [sb, setSb] = useState(null);
  const { user, eventHandlers, loginForm } = useSampleLogin(async ({ userId, accessToken }) => {
    const chat = SendbirdChat.init({
      appId: APP_ID,
      modules: [new GroupChannelModule()],
    });
    try {
      await chat.connect(userId, accessToken);
    } catch (e) {
      // Closes this instance, so it doesn't use the local cache together with the next one.
      await chat.disconnect().catch(() => {});
      throw e;
    }
    setSb(chat);
  });

  // Closes the connection above when UIKit can't connect and the login form shows again.
  useEffect(() => {
    if (user || !sb) return;
    sb.disconnect().catch(() => {});
    setSb(null);
  }, [user]);

  if (!APP_ID) return <p>Set VITE_APP_ID in .env</p>;
  if (!user) return loginForm;

  return (
    <div className="App">
      <SendBirdProvider
        appId={APP_ID}
        userId={user.userId}
        nickname={user.nickname}
        accessToken={user.accessToken}
        userListQuery={userListQuery}
        eventHandlers={eventHandlers}
      >
        <CustomizedApp userId={user.userId} sb={sb} />
      </SendBirdProvider>
    </div>
  );
}

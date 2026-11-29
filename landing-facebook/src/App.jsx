import { useState } from "react";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import Banner from "./Components/Banner";
import CreatePost from "./Components/CreatePost";
import Stories from "./Components/Stories";
import StoryComposer from "./Components/StoryComposer";
import Post from "./Components/Post";
import Contacts from "./Components/Contacts";
import {
  siteData, banner, user, navTabs, sidebarItems, stories as initialStories,
  createPost, storyComposer, reactions, posts, notifications, chat, contacts,
} from "./data/content";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [chatOpen, setChatOpen] = useState(true);
  const [theme, setTheme] = useState("light");
  const [stories, setStories] = useState(initialStories);
  const [composerOpen, setComposerOpen] = useState(false);

  const unreadCount = contacts.filter((c) => c.unread).length;

  const handlePublishStory = ({ text, background }) => {
    const newStory = {
      id: Date.now(),
      name: user.name,
      color: background,
      text,
      isYou: false,
    };
    setStories((prev) => [prev[0], newStory, ...prev.slice(1)]);
    setComposerOpen(false);
  };

  return (
    <div className={`app ${theme}`}>
      <Navbar
        brand={siteData.brand}
        logo={siteData.logo}
        tabs={navTabs}
        user={user}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        chatOpen={chatOpen}
        onToggleChat={() => setChatOpen(!chatOpen)}
        messageCount={unreadCount}
        notifications={notifications}
        theme={theme}
        onToggleTheme={() => setTheme(theme === "light" ? "dark" : "light")}
      />

      <div className={`layout ${chatOpen ? "" : "no-chat"}`}>
        <Sidebar user={user} items={sidebarItems} />

        <main className="feed">
          <Banner emoji={banner.emoji} title={banner.title} subtitle={banner.subtitle} />
          <CreatePost
            user={user}
            placeholder={createPost.placeholder}
            actions={createPost.actions}
            onOpenStory={() => setComposerOpen(true)}
          />
          <Stories items={stories} onCreate={() => setComposerOpen(true)} />
          {posts.map((post) => (
            <Post key={post.id} {...post} reactions={reactions} />
          ))}
        </main>

        {chatOpen && (
          <Contacts
            title={chat.title}
            notice={chat.notice}
            filters={chat.filters}
            items={contacts}
            active={chatOpen}
          />
        )}
      </div>

      {composerOpen && (
        <StoryComposer
          user={user}
          backgrounds={storyComposer.backgrounds}
          placeholder={storyComposer.placeholder}
          maxLength={storyComposer.maxLength}
          onPublish={handlePublishStory}
          onClose={() => setComposerOpen(false)}
        />
      )}
    </div>
  );
}
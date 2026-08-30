/*
  CONTENT EDITING GUIDE
  1. Change text inside SITE_CONTENT to update the website copy.
  2. Add or remove contacts in profile.contacts.
  3. Add piano covers in hobby.pianoCovers.
  4. Add original works or compositions in hobby.compositions.
  5. Put PDF files in a folder such as scores/ and link them here.
*/

window.SITE_CONTENT = {
  siteName: "Kaige's Website",
  footerName: "Emot1onal",
  home: {
    title: "Welcome to my website.",
    intro: "This is a simple personal website designed for fun. Check out \"Your Thoughts\" section to post questions, discussions, and replies! You may also like or unlike posts, and report inappropriate content.",
  },
  profile: {
    name: "Kaige Bao",
    bio: "Keywords: Applied Mathematics | AI Researcher | Piano Enthusiast",
    tags: ["UC Berkeley 2028", "Applied Math", "AI Research", "Piano"],
    contacts: [
      { label: "Email", value: "kaige_bao@berkeley.edu", href: "" },
      { label: "Bilibili", value: "here", href: "https://space.bilibili.com/651778073?spm_id_from=333.337.0.0" },
      { label: "Research", value: "Computer Vision / AI", href: "" },
      { label: "Location", value: "Suzhou, CHN / Berkeley, USA", href: "" },
    ],
  },
  hobby: {
    steam: {
      title: "Steam 主页",
      logo: "https://upload.wikimedia.org/wikipedia/commons/8/83/Steam_icon_logo.svg",
      linkLabel: "打开我的 Steam 主页",
      href: "https://steamcommunity.com/profiles/76561198826650913/",
    },
    games: [
      {
        title: "原神",
        image: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/6c/cd/8e/6ccd8ed1-de5d-0571-4a6a-75cd41186d1b/AppIcon-0-0-1x_U007epad-0-1-85-220.png/1200x630wa.png",
        href: "https://genshin.hoyoverse.com/",
      },
      {
        title: "异环",
        image: "https://play-lh.googleusercontent.com/TGl3DdDbi4hty6ooOhEvv_2s5tkpGLbL6derP8y5hK-_Bw--Ve375b08ba9HHQ9ueRpoQ9oye1T_T24BJriLUmw=w240-h480",
        href: "https://nte.perfectworld.com/",
      },
    ],
    pianoCovers: [
      {
        title: "正在施工中...",
        description: "正在施工中...",
        linkLabel: "Open Bilibili",
        href: "https://space.bilibili.com/651778073?spm_id_from=333.337.0.0",
      },
    ],
    compositions: [
      {
        title: "正在施工中...",
        description: "正在施工中...",
        linkLabel: "Score / PDF",
        href: "https://www.bilibili.com/video/BV1UT42167xb/?spm_id_from=333.337.search-card.all.click&vd_source=96dd12bcc719b34363434d3d61f92f62",
      },
    ],
  },
  thoughts: {},
};

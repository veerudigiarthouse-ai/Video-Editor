/* ============================================================
   EDIT THIS FILE to add your contact details and your work.
   ============================================================ */
window.SITE = {
  // PLACEHOLDERS: fill these in. Leave "" until you have them.
  whatsapp: "",   // country code + number, digits only, e.g. 91XXXXXXXXXX
  email: "",      // e.g. you@example.com
  social: {       // full https:// links
    instagram: "",
    youtube: "",
    linkedin: ""
  }
};

/* Portfolio. category: websites | design | video | animation
   Optional media (the first one filled in is used):
     mp4: "assets/video/my-file.mp4"
     youtube: "VIDEO_ID"  (the part after v= or youtu.be/)
     external: "https://..."  (any video or page link, opens in new tab)
     demo: "https://..."      (live website, opens in new tab)
     image: "assets/img/x.jpg"  (opens in a preview window)
   Set concept:false only for real work you are allowed to show. */
window.PROJECTS = [
  { title: "My Video Reel", category: "video", concept: false,
    text: "Editing and animation samples, hosted on Google Photos.",
    thumb: "assets/img/video-edit.svg",
    mp4: "",  // REPLACE: put your reel here to play it on the site
    external: "https://photos.google.com/share/AF1QipOAQsuM5GqF4AGXwJI3sZ0KlzpbOYPN4FMPls2Cfci9VVZC7ytC0JWrPCVeCmJzpA?key=ck1OSU1aT1NtdmZ2dkhVaDZYY3hrbzkyREc5QVBn" },
  { title: "Saffron Table", category: "websites", concept: true,
    text: "Homepage design for an imagined restaurant, with a reservation-first layout.",
    thumb: "assets/img/web-restaurant.svg", image: "assets/img/web-restaurant.svg" },
  { title: "IronPulse Fitness", category: "websites", concept: true,
    text: "High-energy landing page design for an imagined gym.",
    thumb: "assets/img/web-gym.svg", image: "assets/img/web-gym.svg" },
  { title: "Chai & Co. Monsoon", category: "design", concept: true,
    text: "Square social media creative for a seasonal cafe offer.",
    thumb: "assets/img/design-social.svg", image: "assets/img/design-social.svg" },
  { title: "Northleaf Identity", category: "design", concept: true,
    text: "Logo, colour and type direction for an imagined goods brand.",
    thumb: "assets/img/design-brand.svg", image: "assets/img/design-brand.svg" },
  { title: "Bold Promo Cut", category: "video", concept: true,
    text: "Six-second kinetic type promo with quick scene changes.",
    thumb: "assets/img/promo-reel.jpg", mp4: "assets/video/promo-reel.mp4" },
  { title: "Logo Motion Study", category: "animation", concept: true,
    text: "A short logo reveal built from drawing lines and rotating rings.",
    thumb: "assets/img/logo-motion.jpg", mp4: "assets/video/logo-motion.mp4" }
];

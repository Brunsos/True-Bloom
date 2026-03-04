export const SITE = {
  name: "True Bloom Tutoring",
  tagline: "Helping Students Bloom in Calgary & Airdrie",
  description:
    "Personalized tutoring for high school and university students in Calgary and Airdrie, Alberta. Math, Science, English, and more.",
  url: "https://truebloomtutoring.com",
  phone: "(587) 574-6444",
  email: "truebloomtutoring@gmail.com",
  tiktok: "https://www.tiktok.com/@nathanialbcadieux",
  calendlyUrl: "https://calendly.com/truebloomtutoring",
  foundedYear: 2022,
  locations: ["Calgary, AB", "Airdrie, AB"],
  googleMapsUrl: "",
  googleReviewUrl: "",
  owner: {
    name: "Nathanial Cadieux",
    title: "Founder & Lead Tutor",
    bio: "Architecture student at the University of Calgary and founder of True Bloom Tutoring. Since 2022, Nathanial has built a team of dedicated tutors helping high school and university students across Calgary and Airdrie achieve their academic goals.",
    photo: "/Nathan Cadieux.png",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Reviews", href: "/#testimonials" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
] as const;

export const SERVICES = [
  {
    title: "Mathematics",
    description:
      "From algebra to calculus and beyond — for high school and university levels.",
    icon: "calculator" as const,
  },
  {
    title: "Sciences",
    description:
      "Physics, Chemistry, Biology — conceptual understanding and exam prep.",
    icon: "flask-conical" as const,
  },
  {
    title: "English & Writing",
    description:
      "Essay writing, reading comprehension, and literature analysis.",
    icon: "pen-line" as const,
  },
  {
    title: "Social Studies",
    description: "History, geography, and social sciences support.",
    icon: "globe" as const,
  },
  {
    title: "University Courses",
    description:
      "Specialized help for first and second-year university courses.",
    icon: "graduation-cap" as const,
  },
  {
    title: "Exam Preparation",
    description: "Diploma exam prep, midterms, and finals strategy.",
    icon: "clipboard-check" as const,
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Book a Free Consultation",
    description:
      "Tell us about your goals and challenges in a quick, no-obligation call.",
    image: "/Graphic_Consult.png",
  },
  {
    step: 2,
    title: "Get Matched with a Tutor",
    description:
      "We pair you with a tutor who fits your learning style and subject needs.",
    image: "/Graphic_Consult.png",
  },
  {
    step: 3,
    title: "Start Learning on Your Schedule",
    description:
      "Begin your sessions at a time that works for you and watch your grades improve.",
    image: "/Graphic_Clock.png",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Sarah M.",
    role: "Parent of Grade 11 Student",
    rating: 5,
    text: "True Bloom completely turned my son's math grades around. He went from a 55% to an 82% in just three months. The personalized approach really works!",
  },
  {
    name: "James L.",
    role: "University of Calgary, 2nd Year",
    rating: 5,
    text: "I was struggling with organic chemistry and thought I'd have to drop the course. My tutor made complex concepts click. Finished with a B+!",
  },
  {
    name: "Priya K.",
    role: "Parent of Grade 10 Student",
    rating: 5,
    text: "Finding a tutor in Airdrie was tough until we found True Bloom. My daughter loves her sessions and her confidence has skyrocketed.",
  },
  {
    name: "Marcus T.",
    role: "Grade 12 Student",
    rating: 5,
    text: "The diploma exam prep sessions were exactly what I needed. My tutor knew the format inside and out. Highly recommend!",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "How much does tutoring cost?",
    answer:
      "We offer competitive rates with flexible packages. Book a free consultation to discuss pricing tailored to your needs.",
  },
  {
    question: "Do you offer online tutoring?",
    answer:
      "Yes! We offer both in-person tutoring in Calgary and Airdrie, as well as online sessions for maximum flexibility.",
  },
  {
    question: "How are tutors matched with students?",
    answer:
      "We consider the student's subject, grade level, learning style, and personality to find the best tutor match.",
  },
  {
    question: "What subjects do you tutor?",
    answer:
      "We cover Math, Sciences, English, Social Studies, and many university-level courses. Contact us if your subject isn't listed!",
  },
  {
    question: "How long are tutoring sessions?",
    answer:
      "Sessions are typically 60 or 90 minutes, depending on the student's needs and attention span.",
  },
  {
    question: "Can I cancel or reschedule a session?",
    answer:
      "Yes, we ask for at least 24 hours notice for cancellations or rescheduling.",
  },
] as const;

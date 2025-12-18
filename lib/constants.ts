export type EventItem = {
    title: string;
    image: string;
    slug: string;
    date: string;
    location: string;
    time: string;
};

export const events: EventItem[] = [
    {
        title: "React Performance & Advanced Patterns",
        image: "/images/event1.png",
        slug: "react-performance-advanced-patterns",
        location: "San Francisco, CA",
        date: "March 14, 2025",
        time: "9:30 AM – 4:30 PM"
    },
    {
        title: "Full-Stack TypeScript Workshop",
        image: "/images/event2.png",
        slug: "fullstack-typescript-workshop",
        location: "Austin, TX",
        date: "April 2, 2025",
        time: "10:00 AM – 5:00 PM"
    },
    {
        title: "Cloud Native DevOps Summit",
        image: "/images/event3.png",
        slug: "cloud-native-devops-summit",
        location: "Seattle, WA",
        date: "May 21, 2025",
        time: "9:00 AM – 6:00 PM"
    },
    {
        title: "AI & Machine Learning for Developers",
        image: "/images/event4.png",
        slug: "ai-machine-learning-for-developers",
        location: "New York, NY",
        date: "June 7, 2025",
        time: "11:00 AM – 5:30 PM"
    },
    {
        title: "Next.js & Modern Web Architecture",
        image: "/images/event5.png",
        slug: "nextjs-modern-web-architecture",
        location: "Remote (Online)",
        date: "July 18, 2025",
        time: "12:00 PM – 4:00 PM (UTC)"
    },
    {
        title: "Secure Coding & App Security Bootcamp",
        image: "/images/event6.png",
        slug: "secure-coding-app-security-bootcamp",
        location: "Berlin, Germany",
        date: "September 3, 2025",
        time: "9:00 AM – 5:00 PM"
    }
];

import { saveToStorage, STORAGE_KEYS } from "@/lib/storage";

const DUMMY_EVENTS = [
    {
        id: "1",
        title: "Annual Tech Fest 2024",
        date: "2024-03-15",
        time: "10:00 AM",
        location: "Main Auditorium",
        category: "Festival",
        description: "Join us for the biggest tech festival of the year featuring hackathons, robotics, and more.",
    },
    {
        id: "2",
        title: "Web Dev Workshop",
        date: "2024-02-20",
        time: "2:00 PM",
        location: "Lab 3, CS Block",
        category: "Workshop",
        description: "Learn the basics of React and Next.js in this hands-on workshop.",
    },
    {
        id: "3",
        title: "Cultural Night",
        date: "2024-02-28",
        time: "6:00 PM",
        location: "Open Air Theatre",
        category: "Cultural",
        description: "A night of music, dance, and drama performances by student clubs.",
    },
];

const DUMMY_PRODUCTS = [
    {
        id: "1",
        title: "Engineering Mathematics - hk dass",
        price: "₹350",
        category: "Books",
        image: "https://via.placeholder.com/150",
    },
    {
        id: "2",
        title: "Scientific Calculator Casio fx-991ES",
        price: "₹800",
        category: "Equipment",
        image: "https://via.placeholder.com/150",
    },
    {
        id: "3",
        title: "Drafter for Engineering Drawing",
        price: "₹400",
        category: "Equipment",
        image: "https://via.placeholder.com/150",
    },
];

const DUMMY_CLUBS = [
    {
        id: "1",
        name: "Coding Club",
        category: "Technical",
        members: 120,
        description: "A community of developers building cool projects and hosting hackathons.",
        nextEvent: "Hackathon 2024 - Mar 15",
    },
    {
        id: "2",
        name: "Photography Society",
        category: "Cultural",
        members: 85,
        description: "Capturing moments and organizing photo walks around the campus.",
        nextEvent: "Photo Walk - Feb 22",
    },
    {
        id: "3",
        name: "Robotics Club",
        category: "Technical",
        members: 60,
        description: "Designing and building autonomous robots for competitions.",
        nextEvent: "RoboWars - Apr 10",
    },
];

const DUMMY_RIDES = [
    {
        id: "1",
        from: "Campus Main Gate",
        to: "City Center Mall",
        date: "Today",
        time: "5:30 PM",
        driver: "Rahul S.",
        seats: 2,
        price: "₹40",
        vehicle: "Swift Dzire",
    },
    {
        id: "2",
        from: "Hostel Block A",
        to: "Railway Station",
        date: "Tomorrow",
        time: "9:00 AM",
        driver: "Priya M.",
        seats: 1,
        price: "₹80",
        vehicle: "Honda Activa",
    },
];

export async function seedDatabase() {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 500));

    saveToStorage(STORAGE_KEYS.EVENTS, DUMMY_EVENTS);
    saveToStorage(STORAGE_KEYS.MARKETPLACE, DUMMY_PRODUCTS);
    saveToStorage(STORAGE_KEYS.CLUBS, DUMMY_CLUBS);
    saveToStorage(STORAGE_KEYS.RIDES, DUMMY_RIDES);

    console.log("Local database seeded successfully!");
}

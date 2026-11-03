
const inclusions = [
  { label: "Tea estate sunset trekking", icon: "trek" },
  { label: "Kolukumalai sunrise jeep safari", icon: "jeep" },
  { label: "Campfire night", icon: "campfire" },
  { label: "Tea and snacks", icon: "tea" },
  { label: "Dinner", icon: "dinner" },
  { label: "Breakfast", icon: "breakfast" },
  { label: "Waterfalls bathing", icon: "waterfall" },
];

const twoDayItinerary = [
  {
    day: 1,
    title: "Experience the evening vibes",
    items: [
      { time: "02:00 PM", title: "Check-in at stay" },
      { time: "04:00 PM", title: "Welcome drink" },
      {
        time: "05:00 PM",
        title: "Sunset trekking through tea estates",
        description: "Enjoy beautiful mountain views and the cool breeze.",
      },
      { time: "06:00 PM", title: "Return to stay" },
      { time: "07:00 PM", title: "Campfire and fun time" },
      { time: "09:00 PM", title: "Delicious dinner" },
    ],
  },
  {
    day: 2,
    title: "The magic of Kolukumalai sunrise",
    items: [
      { time: "04:00 AM", title: "Wake-up call" },
      { time: "04:30 AM", title: "Off-road jeep ride to Kolukumalai" },
      {
        time: "06:30 AM",
        title: "Sunrise view point and Jaguar Rock visit",
        description: "Capture the best sunrise moments above the clouds.",
      },
      { time: "07:30 AM", title: "Return journey" },
      { time: "08:30 AM", title: "Reach back to stay" },
      { time: "09:30 AM", title: "Breakfast" },
      { time: "10:00 AM", title: "Waterfalls bathing" },
      { time: "11:30 AM", title: "Check-out" },
    ],
  },
];

export const defaultInclusions = {
  Stay: inclusions,
  Room: inclusions,
};

export const defaultItineraries = {
  Stay: twoDayItinerary,
  Room: twoDayItinerary,
};
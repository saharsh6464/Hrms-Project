// src/components/ScheduleList.jsx
const events = [
  {
    date: "Wednesday, 06 July 2023",
    items: [
      { time: "09:30", title: "UI/UX Designer", desc: "Practical Task Review" },
      { time: "12:00", title: "Magento Developer", desc: "Resume Review" },
      { time: "01:30", title: "Sales Manager", desc: "Final HR Round" },
    ],
  },
  {
    date: "Thursday, 07 July 2023",
    items: [
      { time: "09:30", title: "Front-end Developer", desc: "Practical Task Review" },
      { time: "11:00", title: "React JS", desc: "TL Meeting" },
    ],
  },
];

const ScheduleList = () => {
  return (
    <div className="bg-gray-800 p-4 rounded-xl h-[300px] overflow-y-auto">
      <h2 className="text-lg font-semibold mb-2">My Schedule</h2>
      {events.map((day, idx) => (
        <div key={idx} className="mb-4">
          <div className="text-sm text-gray-400 mb-1">{day.date}</div>
          {day.items.map((item, i) => (
            <div key={i} className="mb-2">
              <div className="text-sm text-gray-300">{item.time}</div>
              <div className="text-sm font-semibold">{item.title}</div>
              <div className="text-sm text-gray-400">{item.desc}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ScheduleList;

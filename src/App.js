import { useState } from "react";

export default function App() {
  return (
    <div className="container">
      <Logo />
      <Birthday />
    </div>
  );
}

function Logo() {
  return <h1 className="title">BIRTHDAY COUNTDOWN</h1>;
}

function Birthday() {
  const [day, setDay] = useState("");
  const [name, setName] = useState("");
  const [daysLeft, setDaysLeft] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    console.log(e);
    if (!name || !day) return;

    let newdetails = { name, day, id: Date.now() };
    console.log(newdetails);
    let days = daysLeftForBirthday(day);
    setDaysLeft(days);
  }
  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Enter Name</h2>
      <input
        type="data"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <h2>Enter DoB</h2>
      <input type="date" value={day} onChange={(e) => setDay(e.target.value)} />

      <button type="button" onClick={handleSubmit}>
        CALCULATE
      </button>
      <h3>
        {" "}
        {name && daysLeft !== null
          ? `${name} You have ${daysLeft} days left for your birthday 🎉`
          : ""}
      </h3>
    </form>
  );
}
//  type="text"
//         placeholder="...items"
//         value={description}
//         onChange={(e) => setDescription(e.target.value)}

let b = "1995-08-01";

function daysLeftForBirthday(b) {
  let today = new Date();

  let month = Number(b.slice(5, 7)) - 1; // month 0-based
  let day = Number(b.slice(8, 10));

  let year = today.getFullYear();

  // iss saal ka birthday
  let nextBirthday = new Date(year, month, day);

  // agar birthday already nikal gaya
  if (nextBirthday < today) {
    nextBirthday = new Date(year + 1, month, day);
  }

  // difference in milliseconds
  let diff = nextBirthday - today;

  // milliseconds → days
  let daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));

  return daysLeft;
}

console.log(daysLeftForBirthday(b), "days left");

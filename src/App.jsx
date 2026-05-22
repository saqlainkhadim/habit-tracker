import { useState, useEffect } from 'react'
import Row from './component/Row.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const habits = [
    { id: 0, name: 'Read cant hurt me' },
    { id: 1, name: 'RUN 5 km' },
    { id: 2, name: '30 mint tech hustle' },
    { id: 3, name: 'sleep early' },
  ];

  const [callender, setCallender] = useState(() => {
    const data = localStorage.getItem("callender");
    return data ? JSON.parse(data) : {};
  });

  useEffect(() => {
    localStorage.setItem("callender", JSON.stringify(callender));
  }, [callender]);


  return (
    <>

      <div className="m-10!">
        <h1 className="text-4xl text-center my-5 ">Habit Tracker</h1>
        <div className="main">
          <div className="grid grid-cols-9 bg-grey">
            <div className="col-span-2">Habit</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>THU</div>
            <div>FRI</div>
            <div>SAT</div>
            <div>SUN</div>
          </div>
          <div id='habits'>
            {
              habits.map((habit) => <Row key={habit.id} habit={habit} callender={callender} setCallender={setCallender} />)
            }
          </div>


        </div>
      </div>
    </>
  )
}

export default App

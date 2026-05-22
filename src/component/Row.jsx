export default function Row(props) {


    let dates = generateDates();

    let habitId = props.habit.id;


    function onChange(e) {
        let date = e.target.getAttribute('data-date');
        let habitId = e.target.getAttribute('data-habitid');

        // copy data without reference
        let data = { ...props.callender };

        // if not have habit index, create it first.
        if (!data[habitId]) {
            data[habitId] = {};
        }
        data[habitId][date] = e.target.checked;
        props.setCallender(data);
    }

    function countStreak(habitId) {
        let data = props.callender?.[habitId] ?? {};
        let count = 0;
        console.log()
        for (let key in data) {
            if (data[key] === true) {
                count++;
            }

        };
        return count;
    }
    let streak = countStreak(habitId);
    let today = (new Date()).toISOString().split('T')[0];

    return <>
        <div className="grid grid-cols-9" id={habitId}>
            <div className="col-span-2 p-2! ">{props.habit.name}

                {
                    streak > 0 ?
                        <span className="rounded-xl border ml-2! whitespace-nowrap pr-2!" style={{ backgroundColor: "#FFEBCC" }}>
                            🔥x{streak}
                        </span>
                        : ''
                }

            </div>

            {
                dates.map(function (date, index) {
                    let checked = props.callender?.[habitId]?.[date] ?? false;
                    return <div key={index} className={` checkbox ${today === date ? "today" : ""}`}>
                        <input type="checkbox" data-date={date} data-habitid={habitId} defaultChecked={checked} onChange={onChange} disabled={ today !== date}/>
                    </div>;
                })
            }

        </div>

    </>
}

function generateDates() {

    let dates = [];

    let today = new Date();

    // get start of week (Sunday)
    let startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());

    for (let i = 0; i < 7; i++) {
        let date = new Date(startOfWeek);
        date.setDate(startOfWeek.getDate() + i);

        dates.push(date.toISOString().split('T')[0]); // YYYY-MM-DD
    }

    return dates;
}
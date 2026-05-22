export default function Row(props) {

    let dates = [
        '2026-05-17',
        '2026-05-18',
        '2026-05-19',
        '2026-05-20',
        '2026-05-21',
        '2026-05-22',
        '2026-05-23',
    ];

    let habitId = props.habit.id;


    function onChange(e) {
        let date = e.target.getAttribute('data-date');
        let habitId = e.target.getAttribute('data-habitid');
        
        // copy data without reference
        let data = { ...props.callender};

        // if not have habit index, create it first.
        if (!data[habitId]) {
            data[habitId] = {};
        }
        data[habitId][date] = e.target.checked;
        props.setCallender(data);
    }

    return <>
        <div className="grid grid-cols-9" id={habitId}>
            <div className="col-span-2 pl-2">{props.habit.name}</div>

            {
                dates.map(function (date, index) {
                    let checked = props.callender?.[habitId]?.[date] ?? false;
                    return <div key={index} className={` checkbox`}>
                        <input type="checkbox" data-date={date} data-habitid={habitId} defaultChecked={checked} onChange={onChange} />
                    </div>;
                })
            }

        </div>

    </>
}
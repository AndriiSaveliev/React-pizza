import React from "react";


function Sort({value, onClickSort, orderType, onChangeOrder}) {
    const [open, setOpen] = React.useState(false);
    const list = [{name:"popularity", sortProperty:"rating"},{name:"price", sortProperty:"price"} , {name:"alphabet", sortProperty:"title"}];


    const onClickListItem = (i) => {
        onClickSort(i);
        setOpen(false);
    }

    return(
        <div className="sort">
            <div className="sort__label">
                <div className="sort-buttons">
                    <button
                        className={`btn-asc ${orderType === 'asc' ? 'active' : ''}`}
                        onClick={() => onChangeOrder('asc')}
                    >
                        ↑
                    </button>
                    <button
                        className={`btn-desc ${orderType === 'desc' ? 'active' : ''}`}
                        onClick={() => onChangeOrder('desc')}
                    >
                        ↓
                    </button>
                </div>
                <b>sort by:</b>
                <span onClick={() => setOpen(!open)}>{value.name}</span>
            </div>
            {open && (
                <div className="sort__popup">
                    <ul>
                        {list.map((obj, i) => (
                            <li
                                key={i}
                                onClick={() => onClickListItem(obj) }
                                className={value.sortProperty === obj.sortProperty ? "active" : ""}
                            >{obj.name}</li>
                        ))}

                    </ul>
                </div>
            )}
        </div>
    )
}
export default Sort;
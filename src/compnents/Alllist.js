import React from 'react'
import { useSelector } from 'react-redux';

const AllList = () => {
    const data = useSelector(state => state.toDO)
    console.log(data);
 //const [list, setList] = useState(["a", "b"])

    return (
        <div>
            {
                data.list.map((el) => {
                    return <p>{el}</p>
                })
            }

        </div>
    )
}
export default AllList
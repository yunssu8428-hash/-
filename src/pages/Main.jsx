import { useSelector } from "react-redux"
import { Card } from "../component/Card"

export default function Main(){
      const poketmonData = useSelector(state => state.poketmon.data)
      

    return (
    <>
      {poketmonData.map(el => <Card key={el.id} poketmon={el}/>)}
    </>
    )
}


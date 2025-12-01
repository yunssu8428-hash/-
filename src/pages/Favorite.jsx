import { useSelector } from "react-redux"
import { selectFavoritePoketmons } from "../RTK/selector"
import { Card } from "../component/Card"

export default function Favorite(){
    const poketmon = useSelector(selectFavoritePoketmons)
    return (
        <>
          {poketmon.map(el => <Card key={el.id} poketmon={el}/>)}
        </>
     )  
    }
    
    

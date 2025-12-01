import { getRegExp  } from "korean-regexp"
import { useSelector } from "react-redux"
import { useSearchParams } from "react-router-dom"
import { selectPoketmonByRegExp } from "../RTK/selector"
import { Card } from "../component/Card"

export default function Search(){
    const [searchParams] = useSearchParams()
    const param = searchParams.get('poketmon')
    const reg = getRegExp(param)

    const poketmon = useSelector(selectPoketmonByRegExp(reg))
    console.log(poketmon)
    return (   
        <>
          {poketmon.map(el => <Card key={el.id} poketmon={el}/>)}
        </>)
}
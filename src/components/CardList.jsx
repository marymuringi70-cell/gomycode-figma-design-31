import { details } from "../cardlist"
import { Card } from "./Card"

export default function CardList() {
  return (
    <div className="w-2/3 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      {/* Looping through the Card */}
        {details.map((detail, index) => (
            <Card key={index} {...detail}/>
        ))}
    </div>
  )
}

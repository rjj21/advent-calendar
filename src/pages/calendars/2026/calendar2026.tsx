import clues from "../../../assets/clues"
import { DayClue } from "../../../components"

const Calendar2026 = () => {
    const currentClues = clues[2026]
    return(
        <div className="h-full pt-14 flex flex-wrap justify-evenly bg-green-700">
            {currentClues.map(clue => 
                <DayClue day={currentClues.indexOf(clue)} clue={clue} year={2026} colour={{background: "bg-green-700", text: "text-fuchsia-200", highlight: "bg-fuchsia-200"}} ></DayClue>
            )}
        </div>
    )
}

export default Calendar2026
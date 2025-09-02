import Countries from "../Countries/Countries"
import { RickAndMorty } from "../RickAndMorty/RickAndMorty"

function App() {

  return (
    <>
      <div className=" bg-gray-800 pb-[100px]">
        <Countries />
        <hr />
        <RickAndMorty />
      </div>
    </>
  )
}

export default App

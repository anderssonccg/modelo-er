import modelo from "../img/erd.jpg"

export const ModeloErd = () => {
  return (
    <div className="w-full flex items-center justify-center rounded-xl bg-white shadow-[0_0_15px_rgba(0,0,0,0.10)] p-4">
    <img className="object-cover" src={modelo} alt="" />
    </div>
  )
}

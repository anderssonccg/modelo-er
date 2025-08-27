export const Integrantes = () => {
  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-60px)] px-6 w-full">
      <div className="bg-white shadow-[0_0_15px_rgba(0,0,0,0.10)] rounded-xl p-8 max-w-3xl w-full">
        <h1 className="text-3xl font-bold mb-6 text-center">Integrantes</h1>
        <p className="text-lg font-semibold mb-4">Grupo:</p>
        <ul className="space-y-3 text-lg">
          <li>Andersson Camilo Cardenas Guarin</li>
          <li>Luisa Fernanda Leal Rodriguez</li>
          <li>Evelin Bermudez</li>
          <li>Josue Perez</li>
        </ul>
      </div>
    </div>
  );
};

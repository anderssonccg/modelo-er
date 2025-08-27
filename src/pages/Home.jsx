export const Home = () => {
    return (
        <div>
            <div className="flex flex-row items-center bg-white rounded-lg p-6 shadow-[0_0_10px_rgba(0,0,0,0.15)]">
                <div className="px-6 py-10">
                    <h1 className="text-3xl font-bold mb-4">Información del Proyecto</h1>
                    <div className="space-y-4 text-lg">
                        <p>
                            <span className="font-semibold">Nombre:</span> Notes
                        </p>
                        <p>
                            <span className="font-semibold">Sector:</span> TI
                        </p>
                        <div>
                            <span className="font-semibold">Descripción:</span>
                            <p className="mt-2 leading-relaxed">
                                El aplicativo <span className="font-semibold">“Notes”</span> permite la creación y organización de notas.
                                Los usuarios pueden personalizar sus notas eligiendo <span className="font-medium">colores, fondos y tipografías</span>, así como destacar aquellas que consideren importantes.
                                Además, el sistema ofrece <span className="font-medium">filtros por categorías</span>, lo que facilita la búsqueda y organización eficiente de la información.
                            </p>
                        </div>
                    </div>
                </div>

                <img
                    src="https://png.pngtree.com/png-vector/20221128/ourmid/pngtree-cream-sticky-notes-paper-illustration-with-clip-white-transparent-background-png-image_6484210.png"
                    alt="notes"
                    className="w-80"
                />
            </div>
        </div>

    );
};

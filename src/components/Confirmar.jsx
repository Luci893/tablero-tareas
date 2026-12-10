import Modal from "./Modal"

const Confirmar = ({titulo, texto, textoConfirmar = "Confirmar", onConfirmar, onCancelar}) => (
    <Modal titulo={titulo} onCerrar={onCancelar} className="modal-confirmar">
        <p>{texto}</p>
        <div className="acciones" style={{ marginTop: 16 }}>
            <button type="button" className="btn btn-secundario" onClick={onCancelar}>
                Cancelar
            </button>
            <button type="button" className="btn btn-primario" onClick={onConfirmar}>
                {textoConfirmar}
            </button>
        </div>
    </Modal>
)

export default Confirmar
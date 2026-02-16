import Button from "../UiComponents/button/button";

const Modal = ({ children ,onClose}) => {
    return (
        <div className="overlay">
            <div className="modal">
                <Button className="overlay-button" onClick={onClose} label="x" variant="danger"/>
                {children}
            </div>
        </div>
    );
};

export default Modal;

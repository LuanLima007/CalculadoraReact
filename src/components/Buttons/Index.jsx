import react from "react";
import "./Buttons.css";

function Index({ action, type, label}) {
    return (
        <p onClick={action} className={`buttons ${type ? type : ''}`}>{label}
        </p>
    );
}


export default Index;
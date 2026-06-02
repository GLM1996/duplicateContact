import React, { useEffect, useState } from "react";
import { useFubContext } from "../store/useFubContext";
import { verifyEmailPhone } from "../utils/functions";
import CardNoDuplicated from "./CardNoDuplicated";
import CardDuplicated from "./CardDuplicated";

const StatusPerson = ({ onDuplicated }) => {

    const persona_selected = useFubContext((s) => s.person);

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!persona_selected) return;

        const fetch = async () => {
            try {
                setLoading(true);
                setError(null);

                const result = await verifyEmailPhone(persona_selected);
                setStatus(result);
                if (result.length > 0) {
                    onDuplicated(true)
                } else {
                    onDuplicated(false)
                }
               
            } catch (err) {
                setError(err.message || "Error verificando contacto");
            } finally {
                setLoading(false);
            }
        };

        fetch();
    }, [persona_selected]);

    if (!persona_selected) return <p>No hay persona seleccionada</p>;
    if (loading) return <p>Verificando contacto...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;


    return (
        <div className="flex justify-center items-center">
            {status.length === 0 ? (
                <CardNoDuplicated />
            ) : (
                <CardDuplicated items={status}/>
            )}
        </div>
    );
};

export default StatusPerson;

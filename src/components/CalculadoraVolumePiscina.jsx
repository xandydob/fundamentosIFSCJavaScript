import React, { useState } from 'react'

function CalculadoraVolumePiscina() {
    const [comprimento, setComprimento] = useState('');
    const [largura, setLargura] = useState('');
    const [profundidade, setProfundidade] = useState('');
    const [volume, setVolume] = useState(null);


    const calcularVolume = () => {
        const c = parseFloat(comprimento);
        const l = parseFloat(largura);
        const p = parseFloat(profundidade);

        if (isNaN(c) || isNaN(l) || isNaN(p)) {
            setVolume(null);
            return;
        }

        const resultado = (c * l * p).toFixed(2);
        setVolume(resultado);
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
            <h2>Calculadora de Volume de Piscina</h2>
            <div style={{ marginBottom: '10px' }}>
                <label>Comprimento(metros): </label>
                <input type="number"
                    value={comprimento}
                    onChange={(e) => setComprimento(e.target.value)} />

            </div>

            <div style={{ marginBottom: '10px' }}>
                <label>Largura(metros): </label>
                <input type="number"
                    value={largura}
                    onChange={(e) => setLargura(e.target.value)} />

            </div>

            <div style={{ marginBottom: '10px' }}>
                <label>Profundidade(metros): </label>
                <input type="number"
                    value={profundidade}
                    onChange={(e) => setProfundidade(e.target.value)} />

            </div>

            <button onClick={calcularVolume}>Calcular Volume</button>
            {volume !== null && (
                <h3 style={{ marginTop: '20px' }}>
                    Volume da piscina: {volume} m³
                </h3>
            )}

        </div>
    )
}

export default CalculadoraVolumePiscina


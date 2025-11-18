import { useLocation } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "./index.scss";

import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";


delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

export default function DenunciaEnviada() {
  const location = useLocation();


  const idDenuncia = location.state?.protocolo || "—";
  const bairro = location.state?.bairro || "";

  function sairRapido() {
    window.location.href = "https://www.google.com";
  }

  const instituicoes = [
    { nome: "ONG Luz", lat: -23.5505, lon: -46.6333, bairro: "São Paulo" },
    { nome: "Centro Acolher", lat: -23.5595, lon: -46.6350, bairro: "São Paulo" },
    { nome: "Abrigo Rio", lat: -22.9068, lon: -43.1729, bairro: "Rio de Janeiro" },
    { nome: "Casa da Mulher", lat: -22.9100, lon: -43.1750, bairro: "Rio de Janeiro" },
  ];


  const proximas = bairro
    ? instituicoes.filter((i) => i.bairro === bairro)
    : [];

  const coords = proximas.length
    ? [proximas[0].lat, proximas[0].lon]
    : [-14.2350, -51.9253]; 

  return (
    <div className="container11">
      <button className="saida-rapida" onClick={sairRapido}>
        saída rápida
      </button>

      <div className="logo">
        <img src="image/elas.png" alt="Logo Luz por Elas" />
      </div>

      <div className="titulo">DENÚNCIA ENVIADA</div>

      <div className="protocolo">
        ID DA DENÚNCIA: <span className="destaque">{idDenuncia}</span>
      </div>

      <div className="texto">
        Sua denúncia foi recebida com sucesso.
        <br />
        Caso precise de ajuda imediata, ligue <strong>180</strong>.
        <br />
        Lembre-se: você não está sozinha.
      </div>

      <div className="subtitulo">ONGs, Centros de Apoio e Abrigos próximos</div>

      <MapContainer
        center={coords}
        zoom={13}
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {proximas.map((i, idx) => (
          <Marker key={idx} position={[i.lat, i.lon]}>
            <Popup>{i.nome}</Popup>
          </Marker>
        ))}
      </MapContainer>

      {proximas.length === 0 && (
        <p style={{ color: "red", marginTop: "10px" }}>
          Nenhuma instituição encontrada para este bairro.
        </p>
      )}
    </div>
  );
}

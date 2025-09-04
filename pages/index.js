
export default function Home() {
  return (
    <main style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh"}}>
      <h1 style={{fontSize: "2rem", fontWeight: "bold"}}>GPBOX Emulator Store</h1>
      <p style={{marginTop: "1rem"}}>Escolha seu pacote: Standard, Pack Adicional ou Ultra Pack.</p>
      <p style={{marginTop: "1rem"}}>Configure sua chave Pix e WhatsApp no código para ativar o checkout.</p>
    </main>
  );
}
